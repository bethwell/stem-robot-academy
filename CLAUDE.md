# Notes for anyone (human or AI) changing this website

- The maintainer guide lives at `docs/MAINTAINER-GUIDE.md`. **Every change to the site must update the matching section of that guide and add a line to its Change log (section 15) in the same commit.** Also update its "Last updated" date.
- After updating the guide, regenerate the Word copy for the owner's Google Drive folder `minimakers website`:
  `pandoc docs/MAINTAINER-GUIDE.md -o "MiniMakers Website Maintainer Guide.docx"`
- New Play & Learn features go on `learn/test.html` first and are tracked in its `BUILDS` list; copy to `learn/index.html` only when asked. Keep the two files identical apart from test-only features.
- Never edit `products.js` by hand (written daily by `scraper/scrape.py`). Never rename `localStorage` keys.
