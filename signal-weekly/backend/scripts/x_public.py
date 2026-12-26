"""X watchlists and optional topic discovery. Only the API verifies originals.

Without API credentials, collect explicitly attributed leads from public
editorial links. Never treat an index miss as evidence that an author was quiet.
"""
import os
import re
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from urllib.parse import urlencode
from zoneinfo import ZoneInfo


API = "https://api.x.com/2/tweets/search/recent"
INDEX = "https://www.advanceintelligence.ai/{}/all"
ARCHIVE = "https://news21.cz/en/archive/"
NEWS_STORY = re.compile(
    r"(?:https://news21\.cz)?(/en/article/\d{4}-\d{2}-\d{2}-[a-z0-9-]{1,40}-\d+/?)"
)
HANDLE = re.compile(r"[A-Za-z0-9_]{1,15}")
STATUS = re.compile(
    r"https://(?:www\.)?(?:x|twitter)\.com/([A-Za-z0-9_]{1,15})/"
    r"status/([0-9]{17,19})/?(?:[?#].*)?", re.I
)
NOISE = re.compile(
    r"\b(?:views?|likes?|reposts?|replies|reply|replying|retweets?|bookmarks?|"
    r"open on x|view on x|AM|PM)\b|^RT\b|^@", re.I
)
DISCOVERY = "x-discovery"
TOPIC_QUERY = (
    '(AI OR LLM OR model OR agent OR robotics OR robot OR GPU OR chip OR hardware OR '
    '模型 OR 智能体 OR 具身 OR 机器人 OR 芯片 OR 硬件) '
    '(launch OR launches OR released OR introducing OR "open source" OR "open weights" OR '
    'raises OR funding OR joins OR hires OR 发布 OR 上线 OR 开源 OR 融资 OR 加入) '
    '(lang:en OR lang:zh)'
)
TECH = re.compile(
    r"\b(?:AI|GenAI|OpenAI|xAI|Anthropic|DeepMind|Claude|GPT|Gemini|Qwen|LLMs?|VLA|"
    r"models?|agents?|inference|coding|SDK|API|Codex|Kimi|DeepSeek|3D|open[- ]weights?|benchmark|robot(?:s|ic|ics)?|humanoids?|embodied|"
    r"hardware|chips?|GPUs?|TPUs?|NPUs?|semiconductors?|accelerators?)\b|"
    r"人工智能|大模型|模型|智能体|推理|编程|多模态|机器人|具身|硬件|芯片|半导体|算力", re.I
)
EVENT = re.compile(
    r"\b(?:launch(?:es|ed|ing)?|releas(?:e[sd]?|ing)|introduc(?:e[sd]?|ing)|debuts?|debuted|"
    r"unveils?|unveiled|ships?|shipped|rolls? out|now available|open[- ]sourc(?:e[sd]?|ing)|"
    r"open weights?|rais(?:e[sd]?|ing)|funding|series [a-f]|acquir(?:e[sd]?|ing)|"
    r"demonstrates?|demos?|benchmarks?|tested|cuts?|reduced?|reduces|launches|releases|shows?|ships|joins?|joined|joining|appoints?|hires?|hired|leaves|steps down)\b|"
    r"评测|测试|实测|演示|降低|提速|发布|首发|推出|上线|开源|开放权重|量产|交付|融资|领投|收购|入职|加入|任命|离职|创立", re.I
)
SKIP = re.compile(
    r"\b(?:rumou?rs?|reportedly|speculat\w*|debate|criticiz\w*|controvers\w*|backlash|"
    r"lawsuits?|scandal|slams?|plans? to|might|could|giveaway|airdrop|crypto|presale|"
    r"discount|sponsored|affiliate|webinar|hiring|apply now|waitlist|coming soon)\b|"
    r"传闻|爆料|据传|争议|吐槽|质疑|抨击|疑似|有望|或将|即将|招聘|抽奖|促销|优惠|空投|[?？]", re.I
)


def _quality(text):
    """Require both a technology and an event. Prefer concrete details."""
    if SKIP.search(text) or not TECH.search(text) or not EVENT.search(text):
        return 0
    return 1 + bool(re.search(r"\d|open[- ](?:source|weights)|开源|量产|融资", text, re.I))


def _rank_discovery(hits, scores, known, limit):
    chosen, titles, counts = {}, set(), {}
    # Newest day first, then specificity and timestamp within that day.
    def rank(key):
        stamp = hits[key]["published_at"]
        return stamp[:10], scores[key], stamp

    for post_id in sorted(hits, key=rank, reverse=True):
        item = hits[post_id]
        key = item["handle"].lower()
        title = re.sub(r"\W+", "", item["title_zh"].split(" · ", 1)[-1].casefold())
        if (post_id in known or counts.get(key, 0) >= 2 or title in titles
                or len(chosen) >= limit):
            continue
        chosen[post_id] = dict(item, discovery=True)
        counts[key] = counts.get(key, 0) + 1
        titles.add(title)
    return chosen


def _utc(dt, timespec="milliseconds"):
    return dt.astimezone(timezone.utc).isoformat(timespec=timespec).replace("+00:00", "Z")


def _posted(post_id):
    millis = (int(post_id) >> 22) + 1288834974657
    return datetime.fromtimestamp(millis / 1000, timezone.utc)


def _item(handle, post_id, created, title, evidence=None, person=None):
    url = f"https://x.com/{handle}/status/{post_id}"
    publisher = "NEWS21" if (evidence or "").startswith("https://news21.cz/") else "Advance Intelligence"
    return {
        "handle": handle, "person": person or f"@{handle}", "org": "",
        "url": url, "published_at": _utc(created), "title_zh": title,
        "summary_zh": (
            f"{publisher} 索引援引 @{handle}，标题来自索引。原帖及是否为回复尚未核实。"
            if evidence else f"来自 @{handle} 的 X 公开原帖，已通过 X API 核对作者并排除回复、转发。"
        ),
        "evidence_url": evidence or url, "cross_url": "", "mode": "index" if evidence else "official",
    }


class _IndexLinks(HTMLParser):
    """Parse visible status anchors, including the story's supporting sources."""

    def __init__(self):
        super().__init__()
        self.links = {}
        self.match = None
        self.heading = False

    def handle_starttag(self, tag, attrs):
        if tag == "h2":
            self.heading = True
        elif tag == "a":
            self.match = STATUS.fullmatch(dict(attrs).get("href") or "")
            self.parts = []

    def handle_data(self, data):
        if self.match:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "h2":
            self.heading = False
        if tag != "a" or not self.match:
            return
        handle, post_id = self.match.groups()
        self.match = None
        title = " ".join("".join(self.parts).split())
        title = re.sub(r"\s*\(opens the post on X\)$", "", title, flags=re.I)
        if not 8 <= len(title) <= 180 or len(title.split()) > 24 or NOISE.search(title):
            return
        if not self.heading and ((len(title.split()) < 4 and not re.search(r"[\u4e00-\u9fff]", title))
                                 or title.endswith(" on X")):
            return
        if self.heading or post_id not in self.links:
            self.links[post_id] = (handle.lower(), title)


class _NewsLinks(HTMLParser):
    """Match NEWS21 article headings to their explicit X source links."""

    def __init__(self):
        super().__init__()
        self.links = {}
        self.story = self.href = None

    def handle_starttag(self, tag, attrs):
        if tag in {"h2", "h3", "article"}:
            self.story = None
        elif tag == "a":
            self.href = dict(attrs).get("href") or ""
            self.parts = []

    def handle_data(self, data):
        if self.href:
            self.parts.append(data)
        elif self.story and re.search(r"\b(?:Photo|Graphic|Video):", data, re.I):
            self.story = None

    def handle_endtag(self, tag):
        if tag == "article":
            self.story = None
        if tag != "a" or not self.href:
            return
        label = " ".join("".join(self.parts).split())
        article = NEWS_STORY.fullmatch(self.href)
        status = STATUS.fullmatch(self.href)
        self.href = None
        if article and 8 <= len(label) <= 180 and len(label.split()) <= 24 and not NOISE.search(label):
            self.story = (label, "https://news21.cz" + article[1])
        elif self.story and status and re.fullmatch(r"X(?:\s*[-–—]\s*.+)?", label):
            self.links[status[2]] = (status[1].lower(), *self.story)
        elif article or status:
            self.story = None


def _reason(exc):
    # Neither remote error bodies nor exception messages are safe to publish.
    code = getattr(exc, "code", None)
    return f"HTTP {code}" if isinstance(code, int) else type(exc).__name__


def _index(since, now, fetch_text):
    eastern = ZoneInfo("America/New_York")
    today = now.astimezone(eastern).date()
    since = max(since, now - timedelta(days=7))
    hits, failures, pages = {}, [], 0
    for offset in range(7):
        day = today - timedelta(days=offset)
        if day < since.astimezone(eastern).date():
            break
        url = INDEX.format(day)
        try:
            parser = _IndexLinks()
            parser.feed(fetch_text(url))
            parser.close()
            if not parser.links:
                failures.append(f"{day} 无可识别帖子链接")
                continue
            pages += 1
            for post_id, (handle, title) in parser.links.items():
                posted = _posted(post_id)
                if since <= posted <= now:
                    hits.setdefault(post_id, (handle, posted, title, url))
        except Exception as exc:
            failures.append(f"{day} {_reason(exc)}")
    try:
        news = _NewsLinks()
        news.feed(fetch_text(ARCHIVE))
        news.close()
        if not news.links:
            failures.append("NEWS21 无可识别帖子链接")
        else:
            pages += 1
            for post_id, (handle, title, story) in news.links.items():
                posted = _posted(post_id)
                if since <= posted <= now:
                    hits.setdefault(post_id, (handle, posted, title, story))
    except Exception as exc:
        failures.append(f"NEWS21 {_reason(exc)}")
    return hits, pages, failures


def _official(handles, since, now, token, fetch_json, hits, scores=None):
    # 20 maximal handles plus operators fit in a 512-character query.
    start = max(since, now - timedelta(days=7) + timedelta(minutes=2))
    issues = []
    names = list(handles)
    discovery = scores is not None
    batches = [None] if discovery else [names[i:i + 20] for i in range(0, len(names), 20)]
    for batch in batches:
        terms = TOPIC_QUERY if discovery else " OR ".join(f"from:{name}" for name in batch)
        params = {
            "query": f"({terms}) -is:reply -is:retweet", "start_time": _utc(start, "seconds"),
            "max_results": 100, "expansions": "author_id", "user.fields": "username,name",
            "tweet.fields": "created_at,author_id,referenced_tweets",
        }
        for _ in range(3):
            try:
                result = fetch_json(f"{API}?{urlencode(params)}", headers={"Authorization": f"Bearer {token}"})
            except Exception as exc:
                issues.append(f"X API {_reason(exc)}")
                if getattr(exc, "code", None) in (401, 402, 403, 429):
                    return issues
                break  # a bad batch must not suppress later authors
            meta = result.get("meta", {})
            records = result.get("data", [])
            if result.get("errors") or meta.get("result_count") != len(records):
                issues.append("X API 返回错误或数据不完整")
            users = {u["id"]: u for u in result.get("includes", {}).get("users", [])}
            for post in records:
                if any(r.get("type") in ("replied_to", "retweeted") for r in post.get("referenced_tweets", [])):
                    continue
                author = users.get(post.get("author_id"), {})
                key = author.get("username", "").lower()
                post_id = str(post.get("id", ""))
                if (not HANDLE.fullmatch(key) or (not discovery and key not in batch)
                        or not re.fullmatch(r"[0-9]{17,19}", post_id)):
                    issues.append("X API 作者或帖子 ID 无法核实")
                    continue
                created = datetime.fromisoformat(post["created_at"])
                if abs((created - _posted(post_id)).total_seconds()) > 2:
                    issues.append("X API 时间与帖子 ID 不符")
                    continue
                if not since <= created <= now:
                    continue
                text = " ".join(re.sub(r"https?://\S+", "", post.get("text", "")).split())
                handle = author["username"] if discovery else handles[key]
                if discovery:
                    score = _quality(text)
                    if not score:
                        continue
                    scores[post_id] = score
                # A short excerpt only. Never republish a complete post.
                words = text.split()
                prefix = (" ".join(words[:min(12, len(words) - 1)])[:85]
                          if len(words) > 2 else text[:min(28, max(0, len(text) - 1))])
                title = f"@{handle} · X 动态"
                if prefix and len(prefix) < len(text):
                    title = f"@{handle} · {prefix}…"
                hits[post_id] = _item(handle, post_id, created, title, person=author.get("name"))
            if not meta.get("next_token"):
                break
            params["next_token"] = meta["next_token"]
        else:
            issues.append("X API 已达每批 3 页上限")
    return issues


def collect_x(sources, since, now, fetch_json, fetch_text):
    """Deduplicate watchlists first so topic discovery never takes credit for them."""
    token = os.getenv("X_BEARER_TOKEN", "").strip()
    index = None
    items, reports = {}, []
    active = [s for s in sources if s.get("enabled", True)]
    for source in sorted(active, key=lambda s: s["id"] == DISCOVERY):
        discovery = source["id"] == DISCOVERY
        scores = {} if discovery else None
        handles = {}
        for entry in source.get("handles") or []:
            if not isinstance(entry, str):
                continue
            handle = entry.strip().removeprefix("@")
            if HANDLE.fullmatch(handle):
                handles[handle.lower()] = handle
        hits, errors = {}, []
        status, mode = "ok", "official"
        if not handles and not discovery:
            errors.append("无有效 X 账号")
            status, mode = "error", "none"
        elif token:
            try:
                errors.extend(_official(handles, since, now, token, fetch_json, hits, scores))
            except Exception as exc:
                errors.append(f"X API {_reason(exc)}")
        if discovery or (handles and (not token or errors)):
            if index is None:
                index = _index(since, now, fetch_text)
            links, pages, failures = index
            official_ok = token and not errors
            mode = "mixed" if pages and (official_ok or hits) else "official" if official_ok or hits else "index"
            status = "partial" if pages or hits or official_ok else "error"
            if not token:
                errors.append("未启用 X API")
            errors.append(f"公开索引覆盖有限，读取 {pages} 页")
            errors.extend(failures)
            for post_id, (key, posted, title, evidence) in links.items():
                if post_id in hits:
                    continue
                if discovery:
                    score = _quality(title)
                    if not score:
                        continue
                    scores[post_id] = score
                    hits[post_id] = _item(key, post_id, posted, title, evidence)
                elif key in handles:
                    hits[post_id] = _item(handles[key], post_id, posted, title, evidence)
        if discovery:
            hits = _rank_discovery(hits, scores, items, source.get("max_items", 20))
        for post_id, item in hits.items():
            if post_id not in items or item["mode"] == "official":
                items[post_id] = item
        reports.append({
            "id": source["id"], "name": source.get("name", source["id"]), "count": len(hits),
            "status": status, "mode": mode, "error": "；".join(dict.fromkeys(errors)),
        })
    return sorted(items.values(), key=lambda it: it["published_at"], reverse=True), reports
