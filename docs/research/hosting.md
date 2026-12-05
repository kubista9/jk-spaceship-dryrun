# Research: free hosting for a static page from a private repo

- **Question:** Which of GitHub Pages, Cloudflare Pages and Netlify can host Tip Split's static page from a private GitHub repo at zero cost, and with what limits? Feeds the Hosting and Deployment choices in `docs/architecture.md`.
- **Date:** 2026-12-05. Facts as of this date. Check again before relying on it later.

## Findings

- GitHub Pages on GitHub Free needs a public repo; private repos need Pro, Team or Enterprise. [creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) (checked by hand)
- GitHub Pages limits: 100 GB/month soft bandwidth, 1 GB site, 10-minute deploy timeout; not meant for commercial hosting (online business, e-commerce, SaaS). [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- GitHub Pages serves github.io over HTTPS automatically. [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- GitHub Pages deploys from Actions with `actions/upload-pages-artifact` and `actions/deploy-pages`. [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- Cloudflare Pages Free: 1 build at a time, 500 builds/month, 20-minute timeout. [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) (checked by hand)
- Cloudflare static asset requests are free and unlimited. [static assets billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) (checked by hand)
- Cloudflare deploys from Actions with `cloudflare/wrangler-action` (direct upload, so repo visibility does not matter); needs an API token and account id as secrets. [direct upload with CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/), [GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)
- Netlify Free: 300 credits/month, hard limit, never charged; a production deploy costs 15 credits, bandwidth 20 credits/GB; previews cost nothing. [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [pricing](https://www.netlify.com/pricing/)
- Netlify HTTPS on netlify.app by default. [HTTPS](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)

## Options

1. **Make the repo public, GitHub Pages.** Pros: no new account or secrets, built-in Actions, HTTPS. Cons: the code is public. Cost: 0.
2. **Keep it private, Cloudflare Pages.** Pros: repo stays private, unlimited static requests, preview addresses. Cons: a Cloudflare account and two secrets to set up by hand. Cost: 0.
3. **Keep it private, Netlify.** Pros: private, previews free. Cons: about 20 production deploys a month before the hard limit; an account and two secrets. Cost: 0.

## Recommendation

Option 1: the code of a tip calculator holds nothing private, and it needs no extra account.

## Decision

Option 1, decided 2026-12-05: the repo is public and the page is hosted on GitHub Pages. Recorded in `docs/adr/0001-public-repo-github-pages.md` and `docs/architecture.md`.

## Not found

- HTTPS on pages.dev stated explicitly; Cloudflare and Netlify commercial-use terms on free; what Netlify does when credits run out.
