"use client";

import { useState } from "react";
import { Check } from "lucide-react";

type FormData = {
  program: string;
  founderFirstName: string;
  founderLastName: string;
  founderEmail: string;
  founderPhone: string;
  founderLinkedIn: string;

  startupName: string;
  startupWebsite: string;
  startupDescription: string;
  hqCity: string;
  incorporated: string;
  pitchDeck: string;

  productName: string;
  productDescription: string;
  coreTechnology: string;
  technology: string[];
  trl: number;
  testReport: string;
  hasIp: string;

  firstTimeFounder: string;
  accomplishments: string;
  numFounders: string;
  teamSize: string;

  sector: string;
  idealCustomer: string;
  useCases: string;
  businessModel: string[];
  numCustomers: string;
  marqueeCustomers: string;
  mrr: string;
  annualRevenue: string;

  raisedFunding: string;
};

const initialData: FormData = {
  program: "T-Hub Space",
  founderFirstName: "",
  founderLastName: "",
  founderEmail: "",
  founderPhone: "",
  founderLinkedIn: "",

  startupName: "",
  startupWebsite: "",
  startupDescription: "",
  hqCity: "",
  incorporated: "",
  pitchDeck: "",

  productName: "",
  productDescription: "",
  coreTechnology: "",
  technology: [],
  trl: 1,
  testReport: "",
  hasIp: "",

  firstTimeFounder: "",
  accomplishments: "",
  numFounders: "",
  teamSize: "",

  sector: "",
  idealCustomer: "",
  useCases: "",
  businessModel: [],
  numCustomers: "",
  marqueeCustomers: "",
  mrr: "",
  annualRevenue: "",

  raisedFunding: "",
};

const steps = [
  "Founder Details",
  "Startup Details",
  "Product Details",
  "Team Details",
  "Market Details",
  "Funding Details",
];

const technologyOptions = [
  "AI/ML",
  "Blockchain",
  "Biotechnology",
  "Cloud Computing",
  "Computer Vision",
  "IoT",
  "Quantum Computing",
  "Robotics",
  "Nanotechnology",
  "Semiconductors",
  "Other",
];

const sectors = [
  "Healthcare",
  "Fintech",
  "Agritech",
  "EdTech",
  "Mobility & Logistics",
  "Enterprise SaaS",
  "Climate & Energy",
  "Consumer",
  "Other",
];

const businessModels = ["B2B", "B2C", "D2C", "B2B2C", "B2G"];

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <label className="block text-sm font-medium mb-3">
        {label}
        {required && <span className="text-foreground/40"> *</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full border border-foreground/15 bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground/40 transition-colors";

function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputClass}
    />
  );
}

function TextArea({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={4}
      className={`${inputClass} resize-none`}
    />
  );
}

function RadioGroup({
  value,
  onChange,
  options = ["Yes", "No"],
}: {
  value: string;
  onChange: (v: string) => void;
  options?: string[];
}) {
  return (
    <div className="flex flex-wrap gap-8">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt.toLowerCase())}
          className="flex items-center gap-2 text-sm"
        >
          <span
            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              value === opt.toLowerCase() ? "border-foreground" : "border-foreground/30"
            }`}
          >
            {value === opt.toLowerCase() && <span className="w-2 h-2 rounded-full bg-foreground" />}
          </span>
          {opt}
        </button>
      ))}
    </div>
  );
}

function CheckboxGroup({
  values,
  onChange,
  options,
}: {
  values: string[];
  onChange: (v: string[]) => void;
  options: string[];
}) {
  const toggle = (opt: string) => {
    onChange(values.includes(opt) ? values.filter((v) => v !== opt) : [...values, opt]);
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => toggle(opt)}
          className="flex items-center gap-2 text-sm text-left"
        >
          <span
            className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
              values.includes(opt) ? "bg-foreground border-foreground" : "border-foreground/30"
            }`}
          >
            {values.includes(opt) && <Check className="w-3 h-3 text-background" />}
          </span>
          {opt}
        </button>
      ))}
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
      <option value="">Select...</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

function FileInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex items-center justify-between border border-dashed border-foreground/20 px-4 py-4 text-sm text-muted-foreground cursor-pointer hover:border-foreground/40 transition-colors">
      <span>{value || "Choose file(s)"}</span>
      <span className="text-xs font-mono uppercase">Upload</span>
      <input
        type="file"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0]?.name ?? "")}
      />
    </label>
  );
}

function Slider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <input
        type="range"
        min={1}
        max={9}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-foreground"
      />
      <div className="flex justify-between text-xs text-muted-foreground font-mono mt-1">
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
          <span key={n} className={n === value ? "text-foreground font-medium" : ""}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ApplicationForm({
  defaultProgram = "T-Hub Space",
  programOptions = ["T-Hub Space", "Virtual Incubation"],
}: {
  defaultProgram?: string;
  programOptions?: string[];
}) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({ ...initialData, program: defaultProgram });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: false }));
  };

  const requiredByStep: (keyof FormData)[][] = [
    ["founderFirstName", "founderEmail", "founderPhone", "founderLinkedIn"],
    ["startupName", "startupWebsite", "startupDescription", "hqCity", "incorporated", "pitchDeck"],
    ["productName", "productDescription", "coreTechnology", "trl", "hasIp"],
    ["firstTimeFounder", "accomplishments", "numFounders", "teamSize"],
    ["sector", "idealCustomer", "useCases", "mrr", "annualRevenue"],
    ["raisedFunding"],
  ];

  const validateStep = () => {
    const required = requiredByStep[step];
    const nextErrors: Record<string, boolean> = {};
    for (const key of required) {
      const val = data[key];
      if (val === "" || val === undefined || (Array.isArray(val) && val.length === 0)) {
        nextErrors[key] = true;
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validateStep()) return;
    if (step === steps.length - 1) {
      setSubmitting(true);
      setSubmitError("");
      try {
        const res = await fetch("/api/apply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || "Failed to submit application.");
        }
        setSubmitted(true);
      } catch (err) {
        setSubmitError(err instanceof Error ? err.message : "Failed to submit application.");
      } finally {
        setSubmitting(false);
      }
    } else {
      setStep((s) => Math.min(s + 1, steps.length - 1));
    }
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 0));

  if (submitted) {
    return (
      <div className="border border-foreground/10 p-12 lg:p-20 text-center">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-foreground text-background mb-8">
          <Check className="w-7 h-7" />
        </span>
        <h3 className="font-display text-3xl lg:text-4xl mb-4">Application received.</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Thanks, {data.founderFirstName || "founder"}. The MATH team will review your application
          for {data.startupName || "your startup"} and get back to you at {data.founderEmail || "your email"}.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-foreground/10">
      {/* Stepper */}
      <div className="flex items-center overflow-x-auto px-6 lg:px-10 py-8 border-b border-foreground/10 gap-2">
        {steps.map((label, idx) => (
          <div key={label} className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => idx < step && setStep(idx)}
              className="flex items-center gap-2"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono shrink-0 ${
                  idx === step
                    ? "bg-foreground text-background"
                    : idx < step
                      ? "bg-foreground/80 text-background"
                      : "border border-foreground/20 text-muted-foreground"
                }`}
              >
                {idx < step ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </span>
              <span
                className={`hidden sm:inline text-sm whitespace-nowrap ${
                  idx === step ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </button>
            {idx < steps.length - 1 && <span className="w-6 lg:w-10 h-px bg-foreground/10 mx-2" />}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="p-6 lg:p-10">
        {step === 0 && (
          <>
            <Field label="Program" required>
              <Select value={data.program} onChange={(v) => set("program", v)} options={programOptions} />
            </Field>
            <Field label="Founder Name" required>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <TextInput value={data.founderFirstName} onChange={(v) => set("founderFirstName", v)} placeholder="First Name" />
                  {errors.founderFirstName && <p className="text-xs text-red-500 mt-1">Required</p>}
                </div>
                <TextInput value={data.founderLastName} onChange={(v) => set("founderLastName", v)} placeholder="Last Name" />
              </div>
            </Field>
            <Field label="Founder Email" required>
              <TextInput type="email" value={data.founderEmail} onChange={(v) => set("founderEmail", v)} />
              {errors.founderEmail && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Founder Phone" required>
              <TextInput type="tel" value={data.founderPhone} onChange={(v) => set("founderPhone", v)} />
              {errors.founderPhone && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Founder LinkedIn" required>
              <TextInput value={data.founderLinkedIn} onChange={(v) => set("founderLinkedIn", v)} placeholder="https://linkedin.com/in/..." />
              {errors.founderLinkedIn && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <Field label="Startup Name" required>
              <TextInput value={data.startupName} onChange={(v) => set("startupName", v)} />
              {errors.startupName && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Startup Website" required>
              <TextInput value={data.startupWebsite} onChange={(v) => set("startupWebsite", v)} placeholder="https://" />
              {errors.startupWebsite && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Description of Startup" required>
              <TextArea value={data.startupDescription} onChange={(v) => set("startupDescription", v)} />
              {errors.startupDescription && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Headquarters / Operational City" required>
              <TextInput value={data.hqCity} onChange={(v) => set("hqCity", v)} placeholder="Mention the city" />
              {errors.hqCity && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Is your company incorporated?" required>
              <RadioGroup value={data.incorporated} onChange={(v) => set("incorporated", v)} />
              {errors.incorporated && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Pitch Deck" required>
              <FileInput value={data.pitchDeck} onChange={(v) => set("pitchDeck", v)} />
              {errors.pitchDeck && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <Field label="Product Name" required>
              <TextInput value={data.productName} onChange={(v) => set("productName", v)} />
              {errors.productName && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Describe the Product" required>
              <TextArea value={data.productDescription} onChange={(v) => set("productDescription", v)} />
              {errors.productDescription && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Core Technology" required>
              <RadioGroup
                value={data.coreTechnology}
                onChange={(v) => set("coreTechnology", v)}
                options={["Deep-Tech", "Non Deep-Tech"]}
              />
              {errors.coreTechnology && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Technology">
              <CheckboxGroup values={data.technology} onChange={(v) => set("technology", v)} options={technologyOptions} />
            </Field>
            <Field label="Technology Readiness Level (TRL; 1-9)" required>
              <Slider value={data.trl} onChange={(v) => set("trl", v)} />
            </Field>
            <Field label="Please Upload: Lab/Field/Environment Test Report OR Demo Images/Video">
              <FileInput value={data.testReport} onChange={(v) => set("testReport", v)} />
            </Field>
            <Field label="Do you have any IP/Patents?" required>
              <RadioGroup value={data.hasIp} onChange={(v) => set("hasIp", v)} />
              {errors.hasIp && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
          </>
        )}

        {step === 3 && (
          <>
            <Field label="Are you a first-time Founder?" required>
              <RadioGroup value={data.firstTimeFounder} onChange={(v) => set("firstTimeFounder", v)} />
              {errors.firstTimeFounder && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Share significant accomplishments related to company building / relevant domain expertise" required>
              <TextArea value={data.accomplishments} onChange={(v) => set("accomplishments", v)} />
              {errors.accomplishments && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="No of Founders" required>
              <TextInput type="number" value={data.numFounders} onChange={(v) => set("numFounders", v)} />
              {errors.numFounders && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Team Size" required>
              <TextInput type="number" value={data.teamSize} onChange={(v) => set("teamSize", v)} />
              {errors.teamSize && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
          </>
        )}

        {step === 4 && (
          <>
            <Field label="Sector" required>
              <Select value={data.sector} onChange={(v) => set("sector", v)} options={sectors} />
              {errors.sector && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Who is your ideal customer? What is his/her persona?" required>
              <TextArea value={data.idealCustomer} onChange={(v) => set("idealCustomer", v)} />
              {errors.idealCustomer && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Use Case/s" required>
              <TextArea value={data.useCases} onChange={(v) => set("useCases", v)} />
              {errors.useCases && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Business Model">
              <CheckboxGroup values={data.businessModel} onChange={(v) => set("businessModel", v)} options={businessModels} />
            </Field>
            <Field label="Number of Customers">
              <TextInput type="number" value={data.numCustomers} onChange={(v) => set("numCustomers", v)} />
            </Field>
            <Field label="Marquee Customer Details">
              <TextArea value={data.marqueeCustomers} onChange={(v) => set("marqueeCustomers", v)} />
            </Field>
            <Field label="Monthly Recurring Revenue (MRR)" required>
              <div className="flex items-center gap-3">
                <TextInput type="number" value={data.mrr} onChange={(v) => set("mrr", v)} />
                <span className="text-sm text-muted-foreground font-mono shrink-0">INR</span>
              </div>
              {errors.mrr && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
            <Field label="Annual Revenue of Last Year" required>
              <div className="flex items-center gap-3">
                <TextInput type="number" value={data.annualRevenue} onChange={(v) => set("annualRevenue", v)} />
                <span className="text-sm text-muted-foreground font-mono shrink-0">INR</span>
              </div>
              {errors.annualRevenue && <p className="text-xs text-red-500 mt-1">Required</p>}
            </Field>
          </>
        )}

        {step === 5 && (
          <Field label="Have you raised any Funding?" required>
            <RadioGroup value={data.raisedFunding} onChange={(v) => set("raisedFunding", v)} />
            {errors.raisedFunding && <p className="text-xs text-red-500 mt-1">Required</p>}
          </Field>
        )}
      </div>

      {/* Footer actions */}
      <div className="px-6 lg:px-10 py-8 border-t border-foreground/10">
        {submitError && <p className="text-sm text-red-500 mb-4">{submitError}</p>}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={handleBack}
                disabled={submitting}
                className="px-6 py-3 text-sm font-medium border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-colors disabled:opacity-50"
              >
                Back
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={handleNext}
            disabled={submitting}
            className="px-8 py-3 text-sm font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors disabled:opacity-50"
          >
            {submitting ? "Submitting…" : step === steps.length - 1 ? "Submit" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
