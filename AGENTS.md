# Project Architecture Decisions

- Authentication email and social-login redirects use `https://wulardata.com` rather than the current browser origin, so links never point to preview or legacy hosting domains.
- Legal documents are rendered from the raw Markdown files in `src/content/legal`; keep those files as the single source of truth so legal wording is never duplicated or transformed.- New quote_requests rows alert staff through a database trigger calling the `notify-quote` function with only the row id; the function loads the row, acts only on recent rows and claims each once via `notified_at`, so the public endpoint cannot be used to send arbitrary messages.
