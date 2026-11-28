# Portfolio site

A fast, responsive, zero-dependency personal portfolio built with plain HTML, CSS and JavaScript.

**Live site:** https://deem-bang.github.io/ — hosted on GitHub Pages with HTTPS, deployed from the `main` branch of `Deem-bang/Deem-bang.github.io`.

---

## What's included

| Feature | Notes |
| --- | --- |
| Responsive layout | Mobile, tablet and desktop |
| Dark / light theme | Remembers your choice in `localStorage` |
| Animated hero | Typed role text, floating cards, scroll reveal |
| About + info card | Location, experience, availability, CV link |
| Skills | Three categories, animated proficiency bars, scrolling toolkit strip |
| Projects | Filterable grid with detail modals (keyboard accessible) |
| Experience timeline | Four entries, easy to extend |
| Contact form | Client-side validation; opens your email app with the message pre-filled (no backend needed) |
| Copy-to-clipboard email | Works in modern browsers with a fallback |
| SEO + social meta | Title, description, Open Graph, Twitter card |
| Custom 404 page | Styled to match the site |
| Accessibility | Skip link, semantic landmarks, ARIA labels, focus styles, reduced-motion support |

No build step, no npm install, no framework. Just files.

---

## 1. Customise the content

**Everything lives in `index.html`.** Search for `Your Name`, `your-username` and `hello@example.com` and replace them with your own details.

Checklist of things to replace:

- [ ] `<title>` and all `<meta>` description / OG / Twitter tags
- [ ] Logo initials `YN` (appears in the header, hero card, about card, footer and favicon)
- [ ] Hero name, tagline, description and availability status
- [ ] Social URLs (GitHub, LinkedIn, X, email)
- [ ] About text and the info-list values
- [ ] "Download résumé" button — point `href="#"` at your PDF, e.g. `assets/files/resume.pdf`
- [ ] Skills and tags
- [ ] Projects — titles, descriptions, tags, detail text and "Live"/"GitHub" URLs
- [ ] Experience entries
- [ ] Contact email (`hello@example.com` appears in **both** `index.html` and `assets/js/main.js` — update both)
- [ ] Social preview — add an `og:image` meta tag pointing at a 1200×630 image if you want rich link previews
- [ ] Footer copyright name

Optional: change the accent colours at the top of `assets/css/style.css` under `:root` and `html[data-theme="light"]`.

Open the site locally by double-clicking `index.html` — it works straight from disk.

---

## 2. Deploy to GitHub Pages

### Option A — simplest, no Git installed (web upload)

1. Go to <https://github.com/new> and sign in (create a free account if needed).
2. Name the repository **`your-username.github.io`** (replace with your actual GitHub username). This makes your site live at `https://your-username.github.io/`.
3. Keep it **Public**, leave "Add a README" unchecked, and click **Create repository**.
4. On the repo page click **Add file → Upload files**.
5. Drag in **the contents of this folder** — `index.html`, `404.html`, `README.md`, `robots.txt`, `.nojekyll`, `CNAME.example`, and the `assets` folder (drag the folder itself so its structure is preserved).
6. Click **Commit changes**.
7. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, choose **main** and **/(root)**, then **Save**.
8. Wait 1–2 minutes and visit `https://your-username.github.io/`.

> Every future edit: just upload the changed file again and commit.

### Option B — proper workflow with Git (recommended)

This machine doesn't have Git yet. Install it first:

```powershell
winget install --id Git.Git -e --source winget
```

Close and reopen your terminal, then:

```powershell
cd "C:\Users\sadia\OneDrive\Documents\Default Project"
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/your-username/your-username.github.io.git
git push -u origin main
```

GitHub will ask for authentication. The easiest method is a **Personal Access Token**:
GitHub → *Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token*, tick **repo**, then paste the token as your password when pushing.

Then enable Pages as in step 7 above. Future updates:

```powershell
git add .
git commit -m "Update portfolio"
git push
```

> **If you use a project repo instead** (e.g. named `portfolio`), the URL becomes `https://your-username.github.io/portfolio/`. This site uses relative asset paths and `#` anchors, so it works in either case — but update the `og:url` meta tag accordingly.

---

## 3. Add a custom domain

### Buy one

Popular registrars: [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/), [Namecheap](https://www.namecheap.com/), [Porkbun](https://porkbun.com/). A `.com` typically costs **$9–15/year**. I'd suggest `firstname.lastname.com` or a short personal brand name, with `www` as the preferred address.

I can't purchase it for you because that needs your payment details — but once you own it, the setup below takes about 10 minutes.

### Connect it to GitHub Pages

1. In the repo, go to **Settings → Pages → Custom domain** and enter `www.yourdomain.com`. Click **Save**. GitHub creates a `CNAME` file in the repo root containing that address. *(A template is included here as `CNAME.example` for reference — do not leave a file literally named `CNAME` with placeholder content.)*
2. At your registrar, open the DNS settings and add:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `your-username.github.io` |

3. Wait for DNS to propagate (usually minutes, sometimes up to 24 hours). You can check with `nslookup www.yourdomain.com`.
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once GitHub reports the certificate is ready.
5. Visit `https://www.yourdomain.com`. GitHub automatically redirects the bare domain (`yourdomain.com`) to `www`.

### If you don't want to buy a domain yet

Just use the free `https://your-username.github.io` address — it looks perfectly professional and already has HTTPS. You can add a custom domain later without changing any code.

---

## 4. Troubleshooting

| Problem | Fix |
| --- | --- |
| Site shows 404 | Pages source must be **main / (root)**; make sure `index.html` is at the repo root, not inside a subfolder. |
| Styles missing | Confirm the `assets` folder was uploaded with its structure intact. |
| Changes not showing | Hard-refresh (`Ctrl+F5`); GitHub Pages can cache for a few minutes. |
| Styles missing after a web upload | GitHub's uploader flattens folders. Keep `style.css` and `main.js` at the repository root and reference them as `href="style.css"` / `src="main.js"`. |
| Custom domain shows 404 | DNS not propagated yet, or the `CNAME` file content doesn't exactly match the domain entered in Pages settings. |
| HTTPS unavailable | Wait for DNS to fully propagate, then retry "Enforce HTTPS". |
| Contact form does nothing | It opens your mail app. Set a default mail client, or replace the form action with a service like Formspree if you want server-side email. |

---

## Files

```
.
├── index.html              # All page content — edit this
├── 404.html                # Custom not-found page
├── README.md               # This guide
├── robots.txt              # Search engine instructions
├── CNAME.example           # Template for custom domain setup
├── style.css               # All styling and theme colours
└── main.js                 # Interactions + contact email address
```

The local working copy keeps the same flat structure so it matches what is deployed — open `index.html` directly in a browser to preview changes.
