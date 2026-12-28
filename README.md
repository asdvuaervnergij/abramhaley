# abramhaley.com — static site for GitHub Pages

Plain HTML/CSS/JS redesign of the old Squarespace site (same copy and photos, new layout). No build step; every image is stored in `images/`.

```
index.html            Home
mentor/index.html     "My Story" (old URL /mentor still works — Pages redirects to /mentor/)
contact/index.html    Contact (one form: mentoring / speaking / pastor coaching)
404.html              Not-found page
css/site.css          All styling
js/site.js            Mobile menu + contact forms
images/               Photos, favicon, og-image.jpg (link-preview image)
CNAME                 www.abramhaley.com
.nojekyll             Tells GitHub to serve files as-is
```

## Contact form — read this
Squarespace's form inbox doesn't come along. The new form sends through **Web3Forms** (free, no account login needed for visitors):

1. Go to web3forms.com, enter Abram's email, and it emails him an access key.
2. Paste the key into the top of the form section in `js/site.js`:
   ```js
   var WEB3FORMS_KEY = "";
   ```
3. Until a key is set, the form runs in preview mode: it shows "Thank you" but sends nothing.

Home-page cards link to `/contact/?topic=Speaking` etc., which pre-selects the topic.

## Publish
1. On the new GitHub account, create a public repo (e.g. `abramhaley.com`) and push this folder's contents to `main`.
2. Repo → Settings → Pages → Source: *Deploy from a branch*, `main`, `/ (root)`.
3. Custom domain: `www.abramhaley.com` (the CNAME file sets this when pushed with git; set it by hand if uploaded through the browser, since Finder hides `CNAME` and `.nojekyll`).
4. After DNS works, tick *Enforce HTTPS* (the certificate can take a few hours).

## DNS (domain is registered at Squarespace Domains)
Change **only** the website records. Do not touch MX (Mailgun) or the SPF TXT record.

| Host | Type  | Value |
|------|-------|-------|
| @    | A     | 185.199.108.153 |
| @    | A     | 185.199.109.153 |
| @    | A     | 185.199.110.153 |
| @    | A     | 185.199.111.153 |
| www  | CNAME | `<github-username>.github.io` |

Remove the Squarespace A records (198.49.23.144/145, 198.185.159.144/145) and the `www → ext-sq.squarespace.com` CNAME.

`abehaley.com` (registered separately at Tucows, Google Workspace email) currently redirects to this site through Squarespace. Once Squarespace is gone, point it at the new site with a forwarding rule at its registrar — and leave its Google MX records alone.

## Cancelling Squarespace
Cancel the **website plan only**. The domain abramhaley.com is registered at Squarespace, so keep the domain subscription (it renews 2027-12-28) or transfer it out first.

## Editing
Text lives directly in each page's HTML. After any CSS change, bump `site.css?v=N` / `site.js?v=N` in all four HTML files so browsers fetch the new version.
