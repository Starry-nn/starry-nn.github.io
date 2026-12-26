import json
import sys
import unittest
from datetime import timedelta
from pathlib import Path
from unittest.mock import Mock
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import public_channels as pc

GH = next(s for s in json.loads((ROOT / "config/sources.json").read_text())["sources"]
          if s["id"] == "github-cn-top")
NOW = pc.instant("2026-12-25T12:00:00Z")
SINCE = NOW - timedelta(days=7)
WHEN = "2026-12-24T06:00:00Z"
NAME = GH["organizations"][-1] + "/models"
LINK = "https://github.com/" + NAME
REPO = dict(full_name=NAME, description="VLA models", pushed_at=WHEN, stargazers_count=21)
CARD = dict(repo=NAME, url=LINK, published_at=WHEN, title_zh="机器人模型更新")
POST = dict(handle="sama", url="https://x.com/SaMa/status/2135018874408239401",
            published_at="2026-12-21T09:25:41.048-05:00", title_zh="模型动态")


def commit(line, sha="a" * 40, when=WHEN):
    return dict(sha=sha, commit=dict(message=line, committer=dict(date=when)))


class PublicChannelsTest(unittest.TestCase):
    def test_org_queries_cover_every_group_and_sort_by_update(self):
        calls = []

        def get(url):
            params = parse_qs(urlsplit(url).query)
            calls.append(params)
            return {"items": [REPO, dict(REPO, private=True)] if len(calls) == 4 else []}

        rows, failed, _ = pc.search_repos(GH["organizations"], SINCE, get, discover=False)
        self.assertEqual((rows, failed), ([REPO], 0))
        self.assertEqual(len(GH["organizations"]), 13)
        orgs = []
        for params in calls:
            query = params["q"][0].split()
            orgs.extend(term[4:] for term in query if term.startswith("org:"))
            self.assertIn("pushed:>=2026-12-18", query)
            self.assertEqual(params["sort"], ["updated"])
            self.assertEqual(params["order"], ["desc"])
        self.assertCountEqual(orgs, GH["organizations"])

    def test_latest_push_wins_despite_lower_stars_and_partial_search(self):
        repos = [dict(REPO, full_name=NAME + str(i), pushed_at=f"2026-12-2{i}T00:00:00Z",
                      stargazers_count=10000 // i) for i in (1, 2, 3)]

        def get(url):
            if "/search/" in url:
                return {"items": repos, "incomplete_results": True}
            repo = url.split("/repos/")[1].split("/releases/")[0]
            return dict(html_url=f"https://github.com/{repo}/releases/tag/v1", tag_name="v1", published_at=WHEN)

        items, report = pc.github(GH, SINCE, NOW, get)
        self.assertEqual([i["repo"] for i in items], [NAME + "3", NAME + "2"])
        self.assertEqual(report["status"], "partial")

    def test_recent_release_preempts_commit_and_deduplicates(self):
        def get(url):
            if "/search/" in url:
                return {"items": [REPO, dict(REPO, full_name=NAME.lower(), fork=True)]}
            self.assertTrue(url.endswith("/releases/latest"))
            return dict(html_url=LINK + "/releases/tag/v2", tag_name="v2", published_at=WHEN)

        items, report = pc.github(GH, SINCE, NOW, get)
        self.assertEqual(report["status"], "ok")
        self.assertEqual([(i["mode"], i["url"]) for i in items], [("release", LINK + "/releases/tag/v2")])

    def test_skip_noise_stale_or_invalid_commits_then_find_feature(self):
        def get(url):
            if "/search/" in url:
                return {"items": [REPO]}
            if "/releases/" in url:
                raise HTTPError(url, 404, "no release", {}, None)
            return [commit("Add README"), commit("feat(docs): update tutorial"),
                    commit("chore: automate CI"), commit("feat: invalid SHA", "../bad"),
                    commit("feat: old model", when="2025-12-24T00:00:00Z"),
                    commit("feat: support VLA inference", "b" * 40)]

        items, report = pc.github(GH, SINCE, NOW, get)
        self.assertEqual(report["failed"], 0)
        self.assertEqual([i["url"] for i in items], [LINK + "/commit/" + "b" * 40])

    def test_stale_release_and_maintenance_only_produce_no_card(self):
        def get(url):
            if "/search/" in url:
                return {"items": [dict(REPO, stargazers_count=999999)]}
            if "/releases/" in url:
                return dict(html_url=LINK + "/releases/tag/v1", published_at="2025-01-01T00:00:00Z")
            return [commit("ci: rebuild"), commit("docs: API reference")]

        self.assertEqual(pc.github(GH, SINCE, NOW, get)[0], [])

    def test_failure_keeps_reviewed_card_and_reports_error(self):
        previous = {"items": [dict(CARD, reviewed=True)]}
        result = pc.refresh([GH], previous, NOW, get=Mock(side_effect=TimeoutError()))
        self.assertEqual(result["reports"][0]["status"], "error")
        self.assertEqual(result["items"][0]["url"], LINK)
        merged = pc.merge(result, [dict(CARD, title_zh="自动标题")], [], [GH], NOW)
        self.assertEqual([r["title_zh"] for r in merged["items"]], [CARD["title_zh"]])

    def test_non_watchlist_post_reaches_public_output_and_cannot_spoof_name(self):
        sources = [{"id": "core-x", "handles": ["gdb"]}, {"id": "x-discovery"}]
        record = dict(POST, discovery=True, mode="index", evidence_url="https://news21.cz/en/archive/")
        result = pc.merge({}, [record, dict(record, handle="unrelated")], [], sources, NOW)
        self.assertEqual(len(result["items"]), 1)
        self.assertTrue(result["items"][0]["discovery"])
        self.assertEqual(result["items"][0]["url"], POST["url"])

    def test_only_valid_public_urls_authors_and_times_survive(self):
        for row in [dict(CARD, url=LINK.replace("github.com", "githubXcom")),
                    dict(CARD, url=LINK + "/commit/abc"), dict(CARD, published_at="2024-01-01T00:00:00Z"),
                    dict(CARD, published_at="2026-12-26T00:00:00Z"), dict(POST, handle="gdb"),
                    dict(POST, published_at=WHEN), dict(POST, url=POST["url"] + "?tracking=true")]:
            with self.subTest(row=row):
                self.assertIsNone(pc.normalized(row, {"sama", "gdb"}, NOW))
        self.assertIsNone(pc.normalized(POST, {"gdb"}, NOW))
        _, clean = pc.normalized(dict(POST, private_note="no", cross_url="javascript:bad"), {"sama"}, NOW)
        self.assertNotIn("private_note", clean)
        self.assertNotIn("cross_url", clean)
        self.assertEqual(clean["published_at"], "2026-12-21T14:25:41.048Z")
        with self.assertRaises(ValueError):
            pc.instant("2026-12-21T14:25:41")
