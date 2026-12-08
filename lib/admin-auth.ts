import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getSupabaseAdmin } from "@/lib/supabase";

export const ADMIN_COOKIE_NAME = "tgmath_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours
const ROTATION_INTERVAL_SECONDS = 60 * 60 * 6; // Automatically rotate signing key every 6 hours

function getRootSecret(): string | null {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    null
  );
}

function getCurrentEpoch(nowSeconds = Math.floor(Date.now() / 1000)): number {
  return Math.floor(nowSeconds / ROTATION_INTERVAL_SECONDS);
}

/**
 * Derives a rotating HMAC signing key for the given time epoch.
 * Keys automatically rotate every 6 hours across all serverless instances.
 */
function deriveEpochSecret(epoch: number, rootSecret: string): Buffer {
  return crypto
    .createHmac("sha256", rootSecret)
    .update(`tgmath-admin-epoch:${epoch}`)
    .digest();
}

export function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyAdminPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  const expectedBuf = Buffer.from(hashHex, "hex");
  const actualBuf = crypto.scryptSync(password, salt, 64);
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<{ ok: true; username: string } | { ok: false; reason: "unconfigured" | "invalid" }> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { ok: false, reason: "unconfigured" };
  }

  const { data, error } = await supabase
    .from("admin_users")
    .select("username, password_hash, is_active")
    .eq("username", username.trim().toLowerCase())
    .eq("is_active", true)
    .single();

  if (error || !data) {
    return { ok: false, reason: "invalid" };
  }

  if (!verifyAdminPassword(password, data.password_hash)) {
    return { ok: false, reason: "invalid" };
  }

  return { ok: true, username: data.username };
}

function signPayload(payload: string, epoch: number, rootSecret: string): string {
  return crypto
    .createHmac("sha256", deriveEpochSecret(epoch, rootSecret))
    .update(payload)
    .digest("base64url");
}

export function createAdminSessionToken(username: string): string | null {
  const rootSecret = getRootSecret();
  if (!rootSecret) return null;

  const nowSeconds = Math.floor(Date.now() / 1000);
  const epoch = getCurrentEpoch(nowSeconds);
  const exp = nowSeconds + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp, epoch })).toString("base64url");
  const sig = signPayload(payload, epoch, rootSecret);
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const rootSecret = getRootSecret();
  if (!rootSecret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;

  let decoded: { u?: string; exp?: number; epoch?: number };
  try {
    decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return false;
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (!decoded.u || !decoded.exp || decoded.exp < nowSeconds || typeof decoded.epoch !== "number") {
    return false;
  }

  const currentEpoch = getCurrentEpoch(nowSeconds);
  if (decoded.epoch < currentEpoch - 1 || decoded.epoch > currentEpoch) {
    return false;
  }

  const expectedSig = signPayload(payload, decoded.epoch, rootSecret);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
