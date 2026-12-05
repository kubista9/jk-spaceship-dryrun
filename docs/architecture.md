# Architecture: Tip Split

2026-12-05

## Context

One phone-first static page. Load: one person per visit, a handful of visits. Team: one. Budget: free only. Picks: correctness, ease of use, speed (`docs/quality.md`).

## Choices

- **Shape**: one static page, plain HTML, CSS and JavaScript, no build step; the maths in its own module for unit tests. Dropped: a framework (more to download, hurts NFR-3).
- **Packaging**: none. Dropped: Docker (a static host serves files directly).
- **Hosting**: GitHub Pages, repo public. Dropped: Cloudflare Pages and Netlify (an extra account and secrets for no gain). [ADR 0001](adr/0001-public-repo-github-pages.md). Research: [hosting](research/hosting.md).
- **Container orchestration, data, access, scaling, bought services**: not needed (no server, no stored data, no sign-in).
- **Environments**: production only. Pages gives no preview addresses.
- **Tests and tools**: Node's built-in test runner for the maths; CI-only tools for accessibility and Lighthouse.
- **Deployment**: GitHub Actions on `main`, after the checks pass, with `actions/upload-pages-artifact` and `actions/deploy-pages`.

## Diagram

```mermaid
flowchart LR
  P[Phone browser] -->|1 HTTPS GET| G[GitHub Pages]
  D[main branch] -->|2 checks pass| A[GitHub Actions] -->|3 deploy| G
```

1. The browser loads the page over HTTPS; all maths runs in the browser.
2. A push to `main` runs the checks.
3. If they pass, Actions publishes the files to Pages.

## Costs (looked up 2026-12-05)

- GitHub Pages: 0 (public repo, 100 GB/month soft bandwidth).
- GitHub Actions: 0 for a public repo (from memory, not looked up).

## Risks and open questions

- Pages is not meant for commercial hosting; fine for this page.
