"""
Crawl every internal page of mat-hub.ai (+ caselab subdomain) and save
clean text, raw HTML and a combined JSON.

Setup:
    pip install requests beautifulsoup4 playwright
    playwright install chromium

Run:
    python scrape_mathub.py
Output: ./mathub_dump/{pages/*.txt, html/*.html, all_pages.json}
"""
import json, re, time
from pathlib import Path
from urllib.parse import urljoin, urldefrag, urlparse

import requests
from bs4 import BeautifulSoup

START = ["https://www.mat-hub.ai/", "https://caselab.mat-hub.ai/"]
EXTRA = [  # linked from blog posts / not in nav
    "https://www.mat-hub.ai/ai-scaleup-program/",
    "https://www.mat-hub.ai/math-lab/",
    "https://www.mat-hub.ai/old-home",
    "https://www.mat-hub.ai/startup-marketplace",
]
ALLOWED = {"www.mat-hub.ai", "mat-hub.ai", "caselab.mat-hub.ai"}
OUT = Path("mathub_dump")
(OUT / "pages").mkdir(parents=True, exist_ok=True)
(OUT / "html").mkdir(exist_ok=True)

UA = {"User-Agent": "Mozilla/5.0 (compatible; personal-scraper)"}


def slug(url):
    p = urlparse(url)
    s = (p.netloc + p.path).strip("/").replace("/", "_")
    return re.sub(r"[^\w.-]", "-", s) or "home"


def fetch_static(url):
    r = requests.get(url, headers=UA, timeout=30)
    r.raise_for_status()
    return r.text


def fetch_js(url):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.goto(url, wait_until="networkidle", timeout=60000)
        html = pg.content()
        b.close()
    return html


def to_text(soup):
    for t in soup(["script", "style", "noscript", "svg"]):
        t.decompose()
    text = soup.get_text("\n", strip=True)
    return re.sub(r"\n{3,}", "\n\n", text)


def crawl():
    queue, seen, results = START + EXTRA, set(), {}
    while queue:
        url = urldefrag(queue.pop(0))[0]
        if url in seen:
            continue
        seen.add(url)
        try:
            html = fetch_static(url)
            soup = BeautifulSoup(html, "html.parser")
            # JS-rendered shell (e.g. CaseLab): body has almost no text
            if len(to_text(BeautifulSoup(html, "html.parser"))) < 200:
                html = fetch_js(url)
                soup = BeautifulSoup(html, "html.parser")
        except Exception as e:
            print(f"[skip] {url}: {e}")
            continue

        for a in soup.find_all("a", href=True):
            link = urldefrag(urljoin(url, a["href"]))[0]
            if urlparse(link).netloc in ALLOWED and link not in seen:
                queue.append(link)

        title = soup.title.string.strip() if soup.title and soup.title.string else ""
        text = to_text(soup)
        name = slug(url)
        (OUT / "html" / f"{name}.html").write_text(html, encoding="utf-8")
        (OUT / "pages" / f"{name}.txt").write_text(f"{url}\n{title}\n\n{text}", encoding="utf-8")
        results[url] = {"title": title, "text": text}
        print(f"[ok] {url} ({len(text)} chars)")
        time.sleep(0.5)

    (OUT / "all_pages.json").write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nDone: {len(results)} pages -> {OUT}/")


if __name__ == "__main__":
    crawl()
