# SIGNAL backend source

This directory is the version-controlled source for the protected maintenance backend. GitHub Pages does not execute Python; use the included Dockerfile to run it on Railway or another container host while keeping the source in GitHub.

Run locally from this directory:

```bash
python3 scripts/admin_credentials.py
python3 scripts/server.py --host 127.0.0.1 --port 8765
```

Open `http://127.0.0.1:8765/admin.html`. Store the generated `infra/admin.env` and `infra/admin-credentials.txt` locally; they are intentionally excluded from GitHub. Runtime data under `data/` is also local-only.

The backend includes:

- password login with PBKDF2-SHA256 and signed HttpOnly sessions;
- RSS/source CRUD, enable/disable, JSON/CSV import, JSON export and single-source test runs;
- fixed maintenance jobs, source backups and audit logs;
- public-bundle validation and GitHub Pages publishing.

Never commit `admin.env`, plaintext credentials, access keys, cookies, candidate data or WeRSS secrets. Configure WeRSS credentials through environment variables documented in `docs/WECHAT_RSS.md`.

## Railway deployment

Create a Railway service from this GitHub repository and set its root directory to `/signal-weekly/backend`. Railway will build the included `Dockerfile`; the server reads Railway's `PORT` automatically and binds to `0.0.0.0` only when password authentication is configured.

Configure these Railway variables in the service settings. Values are secrets and must not be committed:

- `SIGNAL_ADMIN_USERNAME`
- `SIGNAL_ADMIN_PASSWORD_SALT`
- `SIGNAL_ADMIN_PASSWORD_HASH`
- `SIGNAL_SESSION_SECRET`
- `SIGNAL_STATE_DIR=/data`

Add a persistent Railway volume mounted at `/data`. On first boot, the bundled source registry is copied to the volume; subsequent source edits, backups, audit records and job state remain on that volume across deployments. Generate a public Railway domain only after the variables and volume are configured.

The HTTP server exposes only the reading/admin assets and authenticated API. Paths under `infra/`, `config/`, `scripts/`, `tests/` and `docs/` are not served as static files. `/api/health` remains public for Railway health checks; all maintenance data APIs require login, and write actions also require the console's action header.

## Public GitHub and X channels

The reader under `signal-weekly/` loads `data/channels.json` separately from
`data/feed.js`. Keep that public snapshot separate from local candidates,
session state, private documents and the admin publisher. A public-source
editor can refresh it using the GitHub connector and indexed web search.
Only send short public summaries, canonical links and coverage metadata.
The feed publisher must keep the current reader bundle when updating feed.js.

For a standalone network run from the backend directory using Python 3.11+,
run `python3 scripts/public_channels.py --output /tmp/channels.json` after
copying the existing snapshot to that temporary file. Review new leads before
publication, including translation, attribution and discovery scope. The
collector preserves reviewed text, merges by status ID or GitHub link and
retains 75 days. It writes the snapshot atomically, including partial or
failed checks. Running the script does not commit anything. Run
`python3 -m unittest discover -s tests` for offline regression tests.

GitHub queries the configured organizations and new public AI repositories.
A repository push alone does not count as a feature release. The historical
Top 5 table is separate. X combines curated authors with independent topic
discovery and filters by original post time in UTC. Public indexes provide
partial coverage and cannot certify a post is original. The optional
`X_BEARER_TOKEN` enables the official API only on a configured runner.
`GITHUB_TOKEN` is optional. Do not put either value in the reader, JSON,
source registry or commit. The site itself needs no credentials.

Snapshot version 1 has a UTC `checked_at`, per-source `reports` (id, status,
mode, count) and `items`. For a reviewed item use `reviewed: true`, UTC
`published_at`, `title_zh`, `summary_zh`, `url`, `region`, `topics` and
`evidence_url`. GitHub records include `channel: "github"`, repo, company
and mode (release, commit or new). X records include `channel: "x"`, handle,
person, org, mode (index or official), an optional cross_url and a boolean
`discovery` for authors outside both watchlists. When indexing fails report
the failure and preserve previous records. Never imply that silence in a
partial index means no one posted.
