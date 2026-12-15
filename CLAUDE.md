# Notes for anyone (human or AI) changing this website

- The maintainer guide lives at `docs/MAINTAINER-GUIDE.md`. **Every change to the site must update the matching section of that guide and add a line to its Change log (section 15) in the same commit.** Also update its "Last updated" date.
- After updating the guide, regenerate the Word copy for the owner's Google Drive folder `minimakers website`:
  `pandoc docs/MAINTAINER-GUIDE.md -o "MiniMakers Website Maintainer Guide.docx"`
- New Play & Learn features go on `learn/test.html` first and are tracked in its `BUILDS` list; copy to `learn/index.html` only when asked. Keep the two files identical apart from test-only features.
- Never edit `products.js` by hand (written daily by `scraper/scrape.py`). Never rename `localStorage` keys.
- Feature ideas live in `docs/ideas/FEATURE-IDEAS.md`. When an idea is chosen, built or goes live, update its status label there and add a line to its Idea log; regenerate its Word copy for Drive `minimakers website\ideas` (`pandoc docs/ideas/FEATURE-IDEAS.md -o "MiniMakers Future Feature Ideas.docx"`).
- Drive copies (Google Drive account minimakersug@gmail.com, synced to the owner's PC as G:\My Drive\minimakers website):
  - folder "minimakers website" id `11Wewck_wWsoUwP8gyZAhE3YkDDXOpJlc` → "MiniMakers Website Maintainer Guide.docx"
  - folder "minimakers website/ideas" id `1bn1tcc0z3Q5YyLtPE-4bOaK4iY1YUXi8` → "MiniMakers Future Feature Ideas.docx"
  - To update a copy with the Google Drive connector: upload the regenerated .docx to that folder (keep it a .docx, no conversion), then trash the previous copy that the connector created. Older copies the owner uploaded by hand can't be trashed by the connector — tell the owner instead.
