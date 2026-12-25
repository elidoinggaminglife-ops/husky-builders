# Husky Builders homepage

Draft homepage for Husky Builders. It opens on one house cut down the middle: the framed half leads to the school, the finished half to home services. Below that come the land question and the six steps, a 3D book that opens and turns its pages, finished homes, reviews, the story and contact. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

## See it

- **On a computer:** download the repo (green **Code** button, then **Download ZIP**), unzip it and double-click `index.html`.
- **As a link:** in the repo, go to **Settings > Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**. GitHub shows the link there after a minute or two. It will be https://elidoinggaminglife-ops.github.io/husky-builders/

## Add photos

Put a photo in the `images` folder with the exact name below. It replaces the gray box by itself.

| File name | Where it shows |
|---|---|
| `jp-and-huskies.jpg` | Book, Welcome page |
| `finished-home.jpg` | Book, Build page |
| `jp-teaching.jpg` | Book, Learn page |
| `jp-with-trades.jpg` | Book, Partner page |
| `crawl-space.jpg` | Book, Services page |
| `home-front.jpg` | Finished homes, large photo |
| `kitchen.jpg`, `living-room.jpg` | Finished homes |
| `remodel-before.jpg`, `remodel-after.jpg` | Finished homes |
| `google-listing.jpg` | Top of the phone in Reviews |
| `crew.jpg` | Why the name is Husky |

## Artwork

These are drawn for this site. The house is a 3D illustration, not a home Husky Builders has built.

| File name | Where it shows |
|---|---|
| `house-framing.webp`, `house-finished.webp` | Top of the page. Both show the same house from the same spot, so replace them as a pair |
| `empty-lot.webp` | Behind the contact section |
| `contours.svg` | Map lines behind the land question |
| `ridges.svg` | Mountains behind the reviews |

## Before launch

- [ ] Replace the Pig Latin placeholder text in `index.html` with the client's real wording
- [ ] Fill in everything in `[BRACKETS]` in `index.html`: phone, email, preconstruction price, Google rating and review count
- [ ] Replace the placeholder reviews with the real Google listing, and link the "Open our Google listing" button to it
- [ ] Replace the drawn husky with the real logo
- [ ] Get the wording, build times and company story approved
- [ ] Connect the waitlist buttons to a real form (they jump to the contact section for now)
- [ ] Remove the `noindex` line near the top of `index.html` so Google can find the site

## Files

- `index.html`: the page and all its words
- `css/style.css`: the look. Change `--accent` near the top to change the main red
- `js/book.js`: page turning and the land question
