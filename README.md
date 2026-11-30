# Kahathuduwa Home website

A simple static website for Kahathuduwa Home, a rental home in Kahathuduwa, Sri Lanka.
No build step: it's plain HTML, CSS and JavaScript, hosted on GitHub Pages.

## Files

- `index.html`: all the page content (overview, photos, amenities, rules, location, contact)
- `styles.css`: the look and layout
- `script.js`: mobile menu and photo lightbox
- `images/`: put your photos here

## Editing content

Search `index.html` for `PLACEHOLDER` and `[` to find text that still needs real details.

## Adding photos

1. Put photos in `images/` (JPG, ideally under 500 KB each and about 1600px wide).
2. Name your best exterior shot `hero.jpg` and it will appear as the big top image.
3. In the gallery section of `index.html`, set each `<img src="">` to the file, for example
   `src="images/living-room.jpg"`, and remove the word `placeholder` from that `<figure>`'s class.

## Publishing on GitHub Pages

In the repository on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
choose branch `main` and folder `/ (root)`, then Save. The site appears at
`https://<username>.github.io/<repository-name>/` within a minute or two.
