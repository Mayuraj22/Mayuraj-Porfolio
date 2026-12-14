# Mayuraj Ranawat — Portfolio

Personal portfolio of a full stack engineer (Angular & Ruby on Rails), frontend at heart.
Plain HTML, CSS and JavaScript: no framework, no build step. Deployed on Vercel.

## Structure

```
.
├── index.html        # Main page: hero, journey, work, lessons, toolbox, contact (CSS + JS inline)
├── interests.html    # Interests page, linked from the menu
├── 404.html          # Not-found page (served automatically by Vercel)
└── assets/
    ├── photos/       # Portraits and desk photo (WebP)
    ├── projects/     # Project screenshots (WebP)
    ├── og-card.jpg   # 1200x630 link preview image
    └── Mayuraj_Ranawat_Resume2k27.pdf
```

## Running locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Notes

- Light and dark themes; pull the bulb in the header to switch (choice saved in localStorage).
- Contact form posts to Formspree.
- Live demo buttons are disabled until the demo links are ready.
