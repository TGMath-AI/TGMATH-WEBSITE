"""Extract clean blog article bodies from the scraped mathub_dump text files
into content/blog-posts.json for the Next.js app to import."""
import json, re
from pathlib import Path

SRC = Path("mathub_dump/pages")
OUT = Path("content/blog-posts.json")
OUT.parent.mkdir(exist_ok=True)

# slug -> teaser (from the blog index page, verified copy)
POSTS = [
    ("role-of-gpu-cpu-and-data-access-in-ai",
     "Did you know that AI training powered by Graphics Processing Units (GPUs) can be up to 100 times faster than traditional computing methods?"),
    ("5-global-problems-ai-can-solve-for-a-better-future",
     "A common fear as AI technology advances is that it will take over human jobs."),
    ("how-startups-can-solve-ais-biggest-challenges",
     "This statement by Andrew Ng, co-founder of Google Brain and Coursera, is indeed true."),
    ("how-can-india-become-a-global-leader-in-artificial-intelligence",
     "The artificial intelligence ecosystem is thriving with all the latest developments worldwide."),
    ("how-ai-based-startup-ecosystem-is-flourishing-in-india-know-more",
     "Startups in India are rapidly evolving, and artificial intelligence has become their core."),
    ("a-glimpse-into-indias-connected-future-with-v2x-and-smart-infrastructure",
     "In the hustle and bustle of modern city life, where daily commutes are often synonymous with gridlocked roads."),
]

# lines that are nav/footer/social noise to drop from the body
JUNK = {
    "share", "facebook", "linkedin", "pinterest", "x(twitter)", "related posts",
    "view now", "blog details:", "blogs", "home", "about us", "about", "team",
    "offerings", "offering", "programs", "events", "marketplace", "contact us",
    "contact", "faq's", "we support some of the.", "math nuage", "data lake",
    "ai career finder", "naim", "projects", "courses", "math lab", "math co-working",
    "quick links", "support@gmail.com", "+91 00000-00000", "get in touch with us",
}


def extract(slug: str):
    f = SRC / f"www.mat-hub.ai_blogs_{slug}.txt"
    lines = [l.rstrip() for l in f.read_text(encoding="utf-8").splitlines()]
    title = lines[1].strip()

    # body ends at the first social "Share" (before the Related Posts footer)
    try:
        end = next(i for i in range(len(lines)) if l_is(lines[i], "share"))
    except StopIteration:
        end = len(lines)
    # body starts after the article H1: the last title occurrence BEFORE the end
    last_title = max(i for i, l in enumerate(lines[:end]) if l.strip() == title)

    body = []
    for l in lines[last_title + 1:end]:
        s = l.strip()
        if not s or s.lower() in JUNK:
            continue
        body.append(s)

    return {"slug": slug, "title": title, "paragraphs": body}


def l_is(line: str, word: str) -> bool:
    return line.strip().lower() == word


def main():
    data = []
    for slug, teaser in POSTS:
        post = extract(slug)
        post["teaser"] = teaser
        data.append(post)
        print(f"[ok] {slug}: {len(post['paragraphs'])} paragraphs")
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nWrote {len(data)} posts -> {OUT}")


if __name__ == "__main__":
    main()
