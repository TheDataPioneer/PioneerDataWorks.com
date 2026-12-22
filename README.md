# Pioneer DataWorks website

**Version 1.0 · December 22, 2026**

GitHub stores this landing page. Cloudflare Pages publishes the contents of `dist/`. Both Platform links open the existing [Pioneer DataWorks login](https://www.pioneerdataworks.com/login), where visitors can also register or try the demo. The account system, dashboards and database stay on the current servers.

**Connect only `pioneerdataworks.com` to Pages. Keep `www.pioneerdataworks.com` on the application server.** Both the Pioneer DataWorks and The Data Pioneer landing pages depend on that login address.

## 1. Upload the website

| GitHub field | Selection |
| --- | --- |
| Owner | `TheDataPioneer` |
| Repository | `PioneerDataWorks.com` |
| Description | Public website for Pioneer DataWorks, with links to the self-hosted platform. |
| Visibility | Private |
| Add README | Off. Use the one in the ZIP. |
| Add .gitignore | No .gitignore |
| Add license | No license |
| Hash algorithm | SHA-1, required by Cloudflare Pages Git integration |

The repository can stay private while the published landing page is public. Cloudflare needs read access to this repository for deployments. Keep the application repositories separate.

1. Extract the ZIP. Open the folder that contains this README and the `dist` folder.
2. Use the new [GitHub repository](https://github.com/new) for the landing page. The recommended settings are in the table above.
3. With an empty repository, choose **uploading an existing file**. Otherwise choose **Add file → Upload files**. Drag `README.md` and the entire `dist` folder into the upload area together. Commit to `main`.
4. Verify that the repository root contains `README.md` and `dist/` side by side. Inside `dist/` you should see `index.html`, `styles.css`, `main.js`, `404.html`, `_redirects` and the `assets/` folder. Avoid an extra folder above `dist`. Keep GitHub Pages disabled.

This repository needs only the website files. Keep platform source, deployment archives, server addresses, backups and credentials out of it.

## 2. Deploy to a test URL

In the [Cloudflare dashboard](https://dash.cloudflare.com/), choose the account with the Pioneer DataWorks zone. Open **Workers & Pages → Create application → Pages**. If you see the Workers setup first, use **Get started** or **Continue to Pages** at the bottom. Choose **Import an existing Git repository**, authorize access to `TheDataPioneer/PioneerDataWorks.com`, then **Begin setup**.

| Setting | Value |
| --- | --- |
| Project | `pioneerdataworks-site` or another available name |
| Production branch | `main` |
| Framework | None |
| Build command | `exit 0` |
| Build output directory | `dist` |
| Root directory | Leave blank |
| Environment variables | None |

Choose **Save and Deploy**. Open the assigned `pages.dev` URL before changing DNS. Check the watermill illustration, mobile menu, project accordion, contact address and both Platform links. Test `/login`, `/register` and `/dash/system-status/` on that test hostname. Each should finish on the matching path on `www.pioneerdataworks.com`. A missing page should show the custom error page.

## 3. Keep the application reachable

**Check this before moving the bare domain.** The July setup had `www` pointing to the bare domain. If that alias still exists, moving the bare domain can also move login traffic to Pages.

1. In the `pioneerdataworks.com` zone, record the existing web DNS entries for the bare domain (`@`) and `www`, their proxy settings and any redirect rules or Workers affecting either host. Keep this record outside GitHub. Compare it with the current frontend configuration.
2. If `www` already connects independently to the application frontend, leave it alone. If it is a CNAME pointing at `@` or `pioneerdataworks.com`, give it a direct route to the same verified frontend first. For example, if the current apex has a proxied A record for the application frontend, replace that dependent `www` alias with a proxied A record using the frontend address recorded in the dashboard. Preserve any required IPv6 or load-balancer setup. For a managed origin or tunnel, preserve that service’s supported configuration. If you cannot identify the frontend, keep the site on its test URL until you can. Do not copy a public Cloudflare proxy IP or point DNS at the database.
3. Before moving the apex, test [sign-in](https://www.pioneerdataworks.com/login), [registration](https://www.pioneerdataworks.com/register) and the [dashboard demo](https://www.pioneerdataworks.com/dash/system-status/) on `www`. Check HTTPS, an authorized login, the signed-in landing page and logout.
4. Confirm any account forms, password links, provider callbacks and API clients use the application hostname. If a client posts directly to the bare domain, migrate it to the verified application endpoint before moving that domain. The temporary redirects in `dist/_redirects` are for browser bookmarks. They do not proxy account traffic, migrate cookies or handle API requests. Review any other bookmarked paths before switching.

## 4. Switch the homepage

1. In the new Pages project, choose **Custom domains → Set up a custom domain**. Enter **`pioneerdataworks.com` only**. Review the proposed DNS change for the bare domain. Preserve the independent `www` frontend, mail records, unrelated subdomains and nameservers.
2. At cutover, narrow or disable any rule that forwards the new apex homepage back to `www`. Check rules that might intercept Pages assets or certificate validation. Keep application routing on `www` intact.
3. Wait for Pages to show the custom domain as active. In a private browser window, open [the bare domain](https://pioneerdataworks.com/). Verify that the new landing page loads there without forwarding to the old homepage. Test the Platform link and an existing account before continuing.
4. If you also want visitors to `https://www.pioneerdataworks.com/` to see the new homepage, redirect **only the root page** once the previous check passes. Check that no signed-in workflow requires that exact root. In the proxied Pioneer DataWorks zone open **Rules → Redirect Rules → Single Redirect** and use a custom filter.

```text
(http.host eq "www.pioneerdataworks.com" and http.request.uri.path eq "/" and http.request.method in {"GET" "HEAD"})
```

Use a static destination of `https://pioneerdataworks.com/`, select **302** while testing, and preserve the query string if it contains only public homepage parameters. If the application handles special queries at the root, exempt them before enabling the rule. Do not use a wildcard redirect for all of `www`. It would intercept the login, registration, assets and application routes. Check for a cached or active redirect in the opposite direction.

The Data Pioneer has its own domain and Pages setup. Its package already uses the same login URL. If its old forwarding rule is still active, it will continue to follow the `www` homepage until you deploy that separate landing page.

## 5. Verify and roll back

| Check | Expected result |
| --- | --- |
| Bare domain and, if enabled, the exact `www/` homepage redirect | The new watermill landing page, without a redirect loop |
| Header Platform link and Dashboard Engine project link | Existing `www.pioneerdataworks.com/login` form |
| Registration, dashboard demo, login, session, logout | Handled by the current application on `www` |
| Bare-domain login and registration bookmarks | Temporary redirect to the matching page on `www` |
| Email link and copy button | `contact@thedatapioneer.com` |

If the root redirect loops, disable that rule first. For a failed domain switch, remove the new Pages custom-domain mapping in coordination with restoring the previous apex record. Verify that the original frontend answers before restoring any dependent `www` alias. Restore prior redirect settings and verify the original login path. For a later content regression, roll back to a known good Pages deployment and revert the corresponding GitHub change.

## Editing

Update the content and both account links in `dist/index.html`. If the platform hostname ever changes, update `dist/404.html`, `dist/_redirects` and both links on The Data Pioneer after testing the new login. The layout is in `dist/styles.css` and the menu, project panels and email copy button use `dist/main.js`. Keep the bundled Inter and Roboto Slab licenses in `dist/assets/fonts/`. The custom SVG mark and icons accompany AI-generated editorial illustrations of the mill and projects. The artwork represents concepts, including the game in development.

## Official instructions

- [Cloudflare Pages and Git compatibility](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) and [GitHub repository creation](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [GitHub uploads](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) and [Cloudflare Pages static HTML deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
- [Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) and [Cloudflare DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/)
- [Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/), [Single Redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/) and [Pages rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/)
