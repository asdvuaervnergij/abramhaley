# abramhaley.com — static site for GitHub Pages

Plain HTML/CSS/JS rebuild of the Squarespace site. No build step; every image is stored in `images/`.

```
index.html            Home
mentor/index.html     Mentor (old URL /mentor still works — Pages redirects to /mentor/)
contact/index.html    Contact (mentoring + speaking forms)
404.html              Not-found page
css/style.css         All styling
js/site.js            Mobile menu + contact forms
images/               Photos, favicon, og-image.jpg (link-preview image)
CNAME                 www.abramhaley.com
.nojekyll             Tells GitHub to serve files as-is
```

## Contact forms — read this
Squarespace's form inbox doesn't come along. Both forms ("Contact Abram for Mentoring" and "Contact Abram To Speak") now open the visitor's email app with every answer filled in, addressed to the email in the first lines of `js/site.js`:

```js
var CONTACT_EMAIL = "REPLACE_WITH_ABRAM_EMAIL";
```

Set that before going live. (If you want submissions without the visitor's email app, a free Formspree/Web3Forms account can be swapped in later.)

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
Text lives directly in each page's HTML. After any CSS change, bump `style.css?v=N` in all four HTML files so browsers fetch the new version.
