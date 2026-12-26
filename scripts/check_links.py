#!/usr/bin/env python3
"""Check HTTP links found in Markdown files of this repository."""

import argparse
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

URL_RE = re.compile(r"https?://[^\s<>()\[\]\"']+")


def extract_urls(root: Path) -> list[str]:
    urls = set()
    for md in root.rglob("*.md"):
        text = md.read_text(encoding="utf-8", errors="ignore")
        for u in URL_RE.findall(text):
            u = u.rstrip(".,;]")
            if "example.com" in u or "creativecommons.org/licenses/" in u:
                continue
            urls.add(u)
    return sorted(urls)


def check_url(url: str, timeout: int) -> tuple[str, int]:
    try:
        p = subprocess.run(
            [
                "curl", "-sL", "-o", "/dev/null", "--max-time", str(timeout),
                "--connect-timeout", str(min(8, timeout)),
                "-A", "Mozilla/5.0 (compatible; LinkChecker/1.0)",
                "-w", "%{http_code}", url,
            ],
            capture_output=True,
            text=True,
            timeout=timeout + 5,
        )
        code = int(p.stdout.strip() or "0")
        return url, code
    except Exception:
        return url, 0


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=200, help="0 checks all links")
    parser.add_argument("--workers", type=int, default=12)
    parser.add_argument("--timeout", type=int, default=20)
    parser.add_argument("--strict", action="store_true", help="Exit 1 on hard failures (404/410)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    urls = extract_urls(root)
    if args.limit > 0:
        urls = urls[: args.limit]
    print(f"Checking {len(urls)} links...")

    hard_failures = []
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(check_url, u, args.timeout): u for u in urls}
        for fut in as_completed(futs):
            url, code = fut.result()
            if code in (404, 410):
                hard_failures.append((url, code))
                print(f"[{code}] {url}")

    print(f"Hard failures (404/410): {len(hard_failures)}")
    if args.strict and hard_failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
