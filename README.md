# Mayuraj Ranawat — Portfolio

A personal portfolio site — Angular/TypeScript-focused Associate Software Engineer,
built with plain HTML, CSS, and JavaScript (no framework, no build step).

## Structure

```
.
├── index.html          # Page structure and content
├── style.css           # All styling (dark theme, animations, responsive layout)
├── script.js           # Scroll reveal, typing effects, contact form, back-to-top, etc.
├── assets/
│   └── Mayuraj_Ranawat_Resume.pdf
└── README.md
```

## Running locally

No build tools needed — it's static HTML/CSS/JS. Either:

- Open `index.html` directly in a browser, or
- Serve it locally so relative paths behave exactly like production:
  ```
  npx serve .
  ```

## Before deploying

The contact form (in the "Contact" section) is wired to **Formspree**. Open
`index.html`, search for `YOUR_FORM_ID`, and replace it with your real
Formspree form ID (sign up free at [formspree.io](https://formspree.io)).
Until that's done, the form will show a friendly "not connected yet" message
instead of failing silently.

## Deploying

**Vercel**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: "Other" (it's static — no build command needed).
4. Deploy. Vercel will serve `index.html` at the root automatically.

**GitHub Pages**
1. Push this folder to a GitHub repo.
2. Repo Settings → Pages → Deploy from branch → pick `main` and `/ (root)`.
3. Your site will be live at `https://<username>.github.io/<repo-name>/`.

Either way, no environment variables or build steps are required — it's
plain static files.
