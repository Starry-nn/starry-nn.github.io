import os
import re
import sys
import unittest
from datetime import datetime, timedelta
from pathlib import Path
from unittest.mock import Mock, patch
from urllib.parse import parse_qs, urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from x_public import collect_x


NOW = datetime.fromisoformat("2026-12-22T02:15:00Z")  # Dec 21 ET
SINCE = NOW - timedelta(hours=13)
CORE = {"id": "core-x", "handles": ["@YLecun"]}
EXT = {"id": "extended-x", "handles": ["sama"]}
DISCOVER = {"id": "x-discovery", "type": "agent"}
ID = "2135018874408239401"
TIME = "2026-12-21T14:25:41.048Z"
PAGE = f"""
<h2><a href="https://x.com/ylecun/status/2135107275480277207?s=12">
  LeCun Discusses the Hugging Face Deal<span> (opens the post on X)</span></a></h2>
<a href="https://x.com/ylecun/status/2135107275480277207">3.1K replies, open on X</a>
<ul><li><a href="https://x.com/SaMa/status/{ID}">Sam Altman on GPT Ada and Voyager</a></li></ul>
<h2><a href="https://x.com.evil.test/sama/status/2135018874408239400">Misleading URL</a></h2>
<h2><a href="https://x.com/sama/status/2135018874408239402">Replying to @test</a></h2>
<h2><a href="https://x.com/other/status/2135018874408239403">Other author in story</a></h2>
<h2><a href="https://x.com/sama/status/2136240031555858900">Outside the window</a></h2>
"""


@patch.dict(os.environ, X_BEARER_TOKEN="")
class CollectXTest(unittest.TestCase):
    def test_discovery_is_opt_in_and_shares_pages_with_watchlists(self):
        page = f"""<h2><a href="https://x.com/sama/status/{ID}">Acme releases AI model 1.1</a></h2>
        <h2><a href="https://x.com/Builder/status/{int(ID)+1}">新公司发布自研机器人芯片</a></h2>
        <h2><a href="https://x.com/noise/status/{int(ID)+2}">Rumor: AI company launches giveaway</a></h2>
        <h2><a href="https://x.com/talk/status/{int(ID)+3}">A long discussion about models</a></h2>
        <h2><a href="https://x.com/fashion/status/{int(ID)+4}">A new clothing brand launches today</a></h2>"""
        news = f"""<h3><a href="/en/article/2026-12-21-top-2/">Robotics startup raises $40M</a></h3>
        Source: <a href="https://x.com/robofund/status/{int(ID)+5}">X – fund</a>"""
        fetch = Mock(side_effect=lambda url: news if "news21.cz" in url else page)
        items, reports = collect_x([DISCOVER, EXT], SINCE, NOW, Mock(), fetch)
        self.assertEqual(fetch.call_count, 2)
        self.assertEqual({i["handle"] for i in items if i.get("discovery")}, {"builder", "robofund"})
        self.assertEqual([i["handle"] for i in items if "discovery" not in i], ["sama"])
        self.assertEqual([(r["id"], r["count"]) for r in reports], [("extended-x", 1), ("x-discovery", 2)])
        fetch.reset_mock()
        self.assertEqual(collect_x([dict(DISCOVER, enabled=False)], SINCE, NOW, Mock(), fetch), ([], []))
        fetch.assert_not_called()

    def test_discovery_diversity_and_ranking(self):
        authors = ["lab", "LAB", "lab", "second", "third", "other"]
        titles = ["Lab introduces robot", "Lab releases model 2", "Lab releases model 3",
                  "AI researcher joins new startup", "Lab releases model 2", "芯片团队完成新一轮融资"]
        html = "".join(f'<h2><a href="https://x.com/{h}/status/{int(ID)+n}">{t}</a></h2>'
                       for n, (h, t) in enumerate(zip(authors, titles)))
        items, _ = collect_x([DISCOVER], SINCE, NOW, Mock(), Mock(return_value=html))
        self.assertEqual([i["handle"] for i in items].count("lab"), 2)
        self.assertEqual({i["title_zh"] for i in items}, {titles[i] for i in (1, 2, 3, 5)})
        items, _ = collect_x([dict(DISCOVER, max_items=1)], SINCE, NOW, Mock(), Mock(return_value=html))
        self.assertEqual([i["title_zh"] for i in items], [titles[1]])

    def test_discovery_api_uses_topics_without_watchlist_and_deduplicates_index(self):
        os.environ["X_BEARER_TOKEN"] = "dummy-test-secret"
        post = {"id": ID, "author_id": "2", "created_at": TIME, "text": "We launched a new AI model today"}
        records = [post, {**post, "id": str(int(ID)+1), "text": "AI model coming soon, join our waitlist"}]
        api = Mock(return_value={
            "data": records, "meta": {"result_count": 2},
            "includes": {"users": [{"id": "2", "username": "NewLab", "name": "New Lab"}]},
        })
        html = f'<h2><a href="https://x.com/NewLab/status/{ID}">Lab launches AI model</a></h2>'
        items, reports = collect_x([DISCOVER], SINCE, NOW, api, Mock(return_value=html))
        query = parse_qs(urlsplit(api.call_args.args[0]).query)["query"][0]
        self.assertNotIn("from:", query)
        self.assertIn("lang:zh", query)
        self.assertIn("lang:en", query)
        self.assertLessEqual(len(query.encode()), 512)
        self.assertEqual([(i["mode"], i["discovery"], i["handle"]) for i in items],
                         [("official", True, "NewLab")])
        self.assertEqual(reports[0]["mode"], "mixed")

    def test_no_token_shared_index_and_snowflake_times(self):
        api, index = Mock(), Mock(return_value=PAGE)
        items, reports = collect_x([CORE, EXT], SINCE, NOW, api, index)
        api.assert_not_called()
        self.assertEqual(index.call_count, 2)
        index.assert_any_call("https://www.advanceintelligence.ai/2026-12-21/all")
        index.assert_any_call("https://news21.cz/en/archive/")
        self.assertEqual([i["handle"] for i in items], ["YLecun", "sama"])
        self.assertEqual(items[0]["title_zh"], "LeCun Discusses the Hugging Face Deal")
        self.assertEqual(items[1]["published_at"], TIME)
        self.assertEqual(items[1]["url"], f"https://x.com/sama/status/{ID}")
        self.assertIn("索引", items[1]["summary_zh"])
        self.assertEqual([r["count"] for r in reports], [1, 1])
        self.assertTrue(all(r["status"] == "partial" for r in reports))

    def test_stale_and_duplicate_articles_do_not_fill_feed(self):
        index = Mock(return_value=PAGE)
        items, _ = collect_x([EXT], NOW - timedelta(days=30), NOW, Mock(), index)
        self.assertEqual(index.call_count, 8)  # Seven dates and one shared archive.
        self.assertEqual(len(items), 1)
        items, reports = collect_x([EXT], NOW - timedelta(minutes=5), NOW, Mock(), index)
        self.assertEqual(items, [])
        self.assertEqual(reports[0]["status"], "partial")

    def test_failed_index_cannot_claim_success(self):
        index = Mock(return_value="<html>Sign in to continue</html>")
        items, reports = collect_x([CORE, EXT], SINCE, NOW, Mock(), index)
        self.assertEqual(items, [])
        self.assertTrue(all(r["status"] == "error" and r["error"] for r in reports))

    def test_news21_sources_do_not_leak_across_stories(self):
        archive = """
        <article><h3><a href="/en/article/2026-12-25-people-4/">
        François Chollet on agent capabilities</a></h3>
        Source: <a href="https://x.com/fchollet/status/2136153852248485997">X</a></article>
        <article>Photo: <a href="https://x.com/fchollet/status/2136153852248485998">X</a></article>
        <h3><a href="/en/article/2026-12-25-people-5/">Jeremy Howard on instruction-following</a></h3>
        Source: <a href="https://x.com/jeremyphoward/status/2135975197568319502">X</a>
        """
        now = datetime.fromisoformat("2026-12-25T20:00:00Z")
        fetch = Mock(side_effect=lambda url: archive if "news21.cz/" in url else "")
        sources = [{"id": "core-x", "handles": ["jeremyphoward", "fchollet"]}]
        items, reports = collect_x(sources, now - timedelta(days=2), now, Mock(), fetch)
        self.assertEqual([i["handle"] for i in items], ["fchollet", "jeremyphoward"])
        self.assertEqual(items[0]["published_at"], "2026-12-24T17:35:40.852Z")
        self.assertEqual(items[0]["evidence_url"], "https://news21.cz/en/article/2026-12-25-people-4/")
        self.assertIn("NEWS21", items[0]["summary_zh"])
        self.assertEqual(reports[0]["status"], "partial")

    def test_api_failure_uses_index_without_forwarding_or_logging_token(self):
        os.environ["X_BEARER_TOKEN"] = "dummy-test-secret"
        api = Mock(side_effect=RuntimeError("dummy-test-secret"))
        index = Mock(return_value=PAGE)
        items, reports = collect_x([EXT], SINCE, NOW, api, index)
        self.assertEqual(items[0]["mode"], "index")
        self.assertNotIn("dummy-test-secret", str((items, reports, index.call_args)))
        self.assertIn("RuntimeError", reports[0]["error"])

    def test_api_filters_replies_reposts_and_checks_author(self):
        os.environ["X_BEARER_TOKEN"] = "dummy-test-secret"
        post = {"id": ID, "author_id": "2", "created_at": TIME, "text": "A new release this week"}
        records = [post] + [
            {**post, "id": str(int(ID) + n), "referenced_tweets": [{"type": kind}]}
            for n, kind in enumerate(("replied_to", "retweeted"), 1)
        ]
        api = Mock(return_value={
            "data": records, "meta": {"result_count": 3},
            "includes": {"users": [{"id": "2", "username": "SAMA", "name": "Sam Altman"}]},
        })
        index = Mock()
        items, reports = collect_x([EXT], SINCE, NOW, api, index)
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]["mode"], "official")
        self.assertEqual(items[0]["person"], "Sam Altman")
        self.assertNotIn(post["text"], items[0]["title_zh"])
        self.assertEqual(reports[0]["status"], "ok")
        index.assert_not_called()
        api.return_value["includes"]["users"][0]["username"] = "other"
        items, reports = collect_x([EXT], SINCE, NOW, api, Mock(return_value=PAGE))
        self.assertEqual(items[0]["mode"], "index")
        self.assertEqual(reports[0]["status"], "partial")


    def test_directory_matches_enabled_registry_and_all_batches(self):
        import json
        root = Path(__file__).resolve().parents[1]
        sources = json.loads((root / "config/sources.json").read_text())["sources"]
        watch = [s for s in sources if s["id"] in {"core-x", "extended-x", "field-x"}]
        handles = [h.lower() for s in watch for h in s["handles"]]
        self.assertEqual(len(handles), len(set(handles)))
        self.assertIn("songhan_mit", handles)
        self.assertNotIn("songhanmit", handles)
        directory = root.parent / "data/x-authors.json"
        if directory.is_file():
            people = json.loads(directory.read_text())["people"]
            tracked = next(s for s in watch if s["id"] == "field-x")
            self.assertCountEqual(tracked["handles"], [item["handle"] for item in people])
            for person in people:
                self.assertTrue(person["post_url"].lower().startswith(
                    "https://x.com/" + person["handle"].lower() + "/status/"))
        os.environ["X_BEARER_TOKEN"] = "dummy-test-secret"
        api = Mock(return_value={"meta": {"result_count": 0}})
        collect_x(watch, SINCE, NOW, api, Mock())
        terms = []
        for call in api.call_args_list:
            query = parse_qs(urlsplit(call.args[0]).query)["query"][0]
            self.assertLessEqual(len(query), 512)
            terms.extend(re.findall(r"from:(\w+)", query))
        self.assertCountEqual(terms, handles)

    def test_field_author_and_discovery_coexist_without_duplicates(self):
        new = {"id": "field-x", "handles": ["yukangchen_"]}
        page = '''<h2><a href="https://x.com/yukangchen_/status/2136144236978610311">
          Team releases open source AI video agent</a></h2>
          <h2><a href="https://x.com/Outside/status/2136144985380864079">
          New company ships robot model</a></h2>'''
        now = datetime.fromisoformat("2026-12-25T01:00:00Z")
        items, results = collect_x([DISCOVER, new], now-timedelta(days=1), now, Mock(), Mock(return_value=page))
        self.assertCountEqual([i["handle"].lower() for i in items], ["yukangchen_", "outside"])
        self.assertEqual([r["count"] for r in results], [1,1])

    def test_one_bad_batch_does_not_mask_other_researchers(self):
        os.environ["X_BEARER_TOKEN"] = "dummy-test-secret"
        source = {"id": "field-x", "handles": [f"user{i}" for i in range(20)] + ["sama"]}
        api = Mock(side_effect=[TimeoutError(), {
            "data": [{"id": ID, "author_id": "2", "created_at": TIME, "text": "New AI release today"}],
            "meta": {"result_count": 1},
            "includes": {"users": [{"id": "2", "username": "sama", "name": "Sam Altman"}]},
        }])
        items, reports = collect_x([source], SINCE, NOW, api, Mock(return_value=""))
        self.assertEqual(api.call_count, 2)
        self.assertEqual([x["handle"] for x in items], ["sama"])
        self.assertEqual(reports[0]["status"], "partial")

    def test_official_batches_pagination_and_query_safety(self):
        os.environ["X_BEARER_TOKEN"] = "dummy-test-secret"
        watch = {"id": "extended-x", "handles": [f"user_{i:010}" for i in range(21)] + ["a OR x"]}
        empty = {"meta": {"result_count": 0}}
        api = Mock(side_effect=[{"meta": {"result_count": 0, "next_token": "page2"}}, empty, empty])
        items, reports = collect_x([watch], SINCE, NOW, api, Mock())
        self.assertEqual(api.call_count, 3)
        for call in api.call_args_list:
            params = parse_qs(urlsplit(call.args[0]).query)
            self.assertLessEqual(len(params["query"][0]), 512)
            self.assertNotIn("a OR x", params["query"][0])
            self.assertIn("-is:reply -is:retweet", params["query"][0])
        self.assertIn("next_token=page2", api.call_args_list[1].args[0])
        self.assertEqual(items, [])
        self.assertEqual(reports[0]["status"], "ok")
