"""Standalone public-source collector for SIGNAL. Python 3.11+, no local candidate DB."""
import argparse
import json
import os
import re
import tempfile
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from zoneinfo import ZoneInfo

from x_public import collect_x, _posted

ROOT = Path(__file__).resolve().parents[1]
EAST = ZoneInfo("America/New_York")
WATCH = {"core-x", "extended-x", "field-x", "x-discovery"}
REPO = re.compile(r"[A-Za-z0-9-]{1,39}/[A-Za-z0-9_.-]{1,100}")
FEATURE = re.compile(r"^(?:feat(?:ure)?|perf|add|support|introduc|implement|enable|新增|支持|发布)", re.I)
HOUSEKEEPING = re.compile(r"\b(?:docs?|readme|documentation|changelog|typo|badges?|ci|tests?|licen[cs]e|translations?)\b|文档|错别字", re.I)
AI = re.compile(r"\b(?:AI|agents?|LLMs?|VLM|VLA|ASR|TTS|RAG|inference|multimodal|transformers?|models?|robotics|training|deep learning|OCR)\b|模型|推理|智能体|多模态|语音", re.I)
TOPICS = {"robotics": r"robot|具身|机器人|\bVLA\b", "chips": r"GPU|CUDA|芯片|加速器|NPU", "bci": r"脑机|brain.computer"}
GH = "https://api.github.com"
FIELDS = ("channel", "mode", "repo", "company", "region", "url", "published_at", "title_zh",
          "summary_zh", "handle", "person", "org", "evidence_url", "cross_url", "topics")


def instant(value):
    stamp = datetime.fromisoformat(value)
    if not stamp.tzinfo:
        raise ValueError("missing timezone")
    return stamp.astimezone(timezone.utc)


def stamp(value):
    return value.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None  # do not forward credentials to a new host


def fetch_text(url, headers=None):
    host = urlsplit(url).hostname
    request = urllib.request.Request(url, headers={"User-Agent": "SignalWeekly/2.0"})
    if host == "api.github.com":
        request.add_header("Accept", "application/vnd.github+json")
        if os.getenv("GITHUB_TOKEN"):
            request.add_header("Authorization", "Bearer " + os.environ["GITHUB_TOKEN"])
    if headers:
        if host != "api.x.com":
            raise ValueError("unexpected API origin")
        for key, value in headers.items():
            request.add_header(key, value)
    with urllib.request.build_opener(NoRedirect).open(request, timeout=12) as response:
        data = response.read(5000001)
        if len(data) > 5000000:
            raise ValueError("response too large")
        return data.decode("utf-8")


def fetch_json(url, headers=None):
    return json.loads(fetch_text(url, headers))


def search_repos(orgs, since, get, discover=True):
    # Batch organization qualifiers to stay inside the Search API budget.
    date = since.date().isoformat()
    searches = []
    for i in range(0, len(orgs), 4):
        group = " ".join("org:" + name for name in orgs[i:i + 4])
        searches.append((f"{group} pushed:>={date} stars:>=10", "updated"))
    if discover:
        searches.extend((f"topic:{topic} created:>={date} stars:>=15", "stars")
                        for topic in ("ai-agents", "llm"))
    results, failures = {}, 0
    for query, order in searches:
        params = urlencode({"q": query + " archived:false fork:false is:public",
                            "sort": order, "order": "desc", "per_page": 60})
        try:
            response = get(GH + "/search/repositories?" + params)
            if response.get("incomplete_results"):
                failures += 1
            for repo in response["items"]:
                name = repo.get("full_name", "")
                if not REPO.fullmatch(name) or any(repo.get(k) for k in ("private","archived","fork")):
                    continue
                results[name.lower()] = repo
        except (ValueError, OSError, KeyError, TypeError, TimeoutError):
            failures += 1
    return list(results.values()), failures, len(searches)


def github(source, since, now, get=fetch_json):
    orgs = [o for o in source["organizations"] if re.fullmatch("[A-Za-z0-9-]{1,39}", o)]
    tracked = {o.lower() for o in orgs}
    repos, failed, checks = search_repos(orgs, since, get)
    candidates, discovered = {}, []
    for repo in repos:
        name = repo["full_name"]
        owner = name.split("/")[0].lower()
        about = " ".join([name, repo.get("description") or "", *repo.get("topics", [])])
        if not AI.search(about) or re.search(r"jailbreak|pojia|bypass|破解|awesome[- ]", about, re.I):
            continue
        if owner in tracked:
            candidates.setdefault(owner, []).append(repo)
        elif since <= instant(repo["created_at"]) <= now and repo["stargazers_count"] >= 15:
            discovered.append(repo)

    def card(repo, mode, url, when, title, summary):
        name = repo["full_name"]
        org = name.split("/")[0]
        return dict(channel="github", mode=mode, repo=name, company=org,
                    region="cn" if org.lower() in tracked else "global", url=url,
                    published_at=when, title_zh=title, summary_zh=summary,
                    evidence_url="https://github.com/" + name)

    items = []
    for repo in sorted(discovered, key=lambda r: r["stargazers_count"], reverse=True)[:5]:
        name = repo["full_name"]
        desc = " ".join((repo.get("description") or "").split())[:135]
        items.append(card(repo, "new", "https://github.com/" + name, repo["created_at"],
                          f"{name} 新建公开仓库", desc or "点击仓库查看项目说明与代码。"))
    # One candidate per organization before any second picks. Popularity never
    # substitutes for evidence of a release or a substantive default-branch commit.
    for group in candidates.values():
        group.sort(key=lambda r: r["pushed_at"], reverse=True)
    for index in (0, 1):
        for group in candidates.values():
            if len(group) <= index:
                continue
            repo = group[index]
            name = repo["full_name"]
            base = f"{GH}/repos/{name}"
            link = "https://github.com/" + name
            checks += 1
            try:
                release = get(base + "/releases/latest")
                if (not release.get("draft") and not release.get("prerelease")
                        and since <= instant(release["published_at"]) <= now
                        and release["html_url"].startswith(link + "/releases/tag/")):
                    items.append(card(repo, "release", release["html_url"], release["published_at"],
                                      f"{name} 发布 {release['tag_name'][:80]}", "查看该版本的改动清单和发布文件。"))
                    continue
            except urllib.error.HTTPError as exc:
                if exc.code != 404:
                    failed += 1
            except (OSError, ValueError, TypeError, KeyError):
                failed += 1
            checks += 1
            try:
                for entry in get(base + "/commits?per_page=6"):
                    when = entry["commit"]["committer"]["date"]
                    line = entry["commit"]["message"].split("\n")[0].strip()
                    if (since <= instant(when) <= now and FEATURE.search(line) and not HOUSEKEEPING.search(line)
                            and re.fullmatch("[0-9a-f]{40}", entry["sha"])):
                        items.append(card(repo, "commit", link + "/commit/" + entry["sha"], when,
                                          f"{name} 功能提交", line[:150]))
                        break
            except (OSError, ValueError, TypeError, KeyError):
                failed += 1
    status = "ok" if not failed else "partial" if failed < checks else "error"
    report = dict(id="github", status=status, mode="api", count=len(items),
                  checks=checks, failed=failed, organizations=len(orgs))
    return items, report


def normalized(item, handles, now):
    """Copy only public fields. Derive identity from the link, never the title."""
    row = {k: item[k] for k in FIELDS if k in item and isinstance(item[k], str)}
    when = instant(row["published_at"])
    if not now - timedelta(days=75) <= when <= now or not row["title_zh"].strip():
        return None
    row["published_at"] = stamp(when)
    url = row["url"]
    if row.get("handle"):
        handle = row["handle"].lstrip("@")
        post = re.fullmatch(r"https://x\.com/([\w]{1,15})/status/(\d{17,19})", url, re.ASCII)
        discovery = item.get("discovery") is True
        if (not post or post[1].lower() != handle.lower() or (handle.lower() not in handles and not discovery)
                or abs((_posted(post[2]) - when).total_seconds()) > 2):
            return None
        key = "x:" + post[2]
        row.update(channel="x", handle=handle, discovery=discovery and handle.lower() not in handles)
        topics = ["ai", "people"]
    else:
        name = row["repo"]
        if not REPO.fullmatch(name) or not re.fullmatch(
                r"https://github\.com/" + re.escape(name) + r"(?:/commit/[a-f0-9]{40}|/releases/tag/[^?#\s]+)?", url):
            return None
        key = url
        row["channel"] = "github"
        topics = ["ai", "open-source"]
    for field in ("evidence_url", "cross_url"):
        if field in row and not re.fullmatch(r"https://[a-zA-Z0-9.-]+/[^\s]*", row[field]):
            del row[field]
    text = row["title_zh"] + " " + row.get("summary_zh", "")
    row["topics"] = topics + [k for k, pattern in TOPICS.items()
                              if k in (item.get("topics") or []) or re.search(pattern, text, re.I)]
    row["region"] = "cn" if row.get("region") == "cn" else "global"
    return key, row


def merge(previous, incoming, reports, sources, now):
    handles = {h.lstrip("@").lower() for src in sources if src["id"] in WATCH for h in src.get("handles", [])}
    directory = ROOT.parent / "data/x-authors.json"
    # The admin service may be deployed from the backend subdirectory alone.
    authors = {}
    if directory.is_file():
        authors = {p["handle"].lower(): p for p in json.loads(directory.read_text())["people"]}
    rows = {}
    for item in previous.get("items", []) + incoming:
        try:
            pair = normalized(item, handles, now)
        except (KeyError, ValueError, TypeError, AttributeError):
            continue
        if pair:
            key, row = pair
            if rows.get(key, {}).get("reviewed") is True and not item.get("reviewed"):
                continue
            if item.get("reviewed") is True:
                row["reviewed"] = True
            author = authors.get(row.get("handle", "").lower())
            if author:
                row["beat"] = author["topic"]
                if not row.get("org"):
                    row["org"] = author["org"]
                if not row.get("person") or row["person"].startswith("@"):
                    row["person"] = author["person"]
            rows[key] = row
    return dict(version=1, checked_at=stamp(now), reports=reports,
                items=sorted(rows.values(), key=lambda x: x["published_at"], reverse=True))


def refresh(sources, previous, now, get=fetch_json, text=fetch_text):
    since = now - timedelta(days=7)
    items, reports = [], []
    watch = [s for s in sources if s.get("enabled", True) and s["id"] in WATCH]
    if watch:
        try:
            found, results = collect_x(watch, since, now, get, text)
            items.extend(found)
            reports.extend(results)
        except Exception:
            reports.extend(dict(id=s["id"], status="error", count=0) for s in watch)
    for source in sources:
        if source["id"] == "github-cn-top" and source.get("enabled", True):
            try:
                found, report = github(source, since, now, get)
                items.extend(found)
                reports.append(report)
            except Exception:
                reports.append(dict(id="github", status="error", count=0))
    return merge(previous, items, reports, sources, now)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT.parent / "data/channels.json")
    parser.add_argument("--config", type=Path, default=ROOT / "config/sources.json")
    args = parser.parse_args()
    sources = json.loads(args.config.read_text())["sources"]
    dest = args.output
    previous = json.loads(dest.read_text()) if dest.exists() else {}
    result = refresh(sources, previous, datetime.now(timezone.utc))
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", dir=dest.parent, delete=False, encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write("\n")
    Path(f.name).replace(dest)
    print([(r["id"], r["status"], r["count"]) for r in result["reports"]])
    return 1 if any(r["status"] == "error" for r in result["reports"]) else 0


if __name__ == "__main__":
    raise SystemExit(main())
