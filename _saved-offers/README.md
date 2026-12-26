# Saved offer pages

Finished offers, kept so they can be used again. GitHub Pages does not publish folders whose
name starts with `_`, so visitors cannot open anything in here. The offer's old address on the
site is a small page that forwards to `prices.html`.

To use one again:

1. Copy it over the forwarding page: `cp _saved-offers/black-friday.html black-friday.html`
2. Add `"black-friday.html": {},` to `tools/chrome/pages.json` and run `node tools/build-chrome.js`
   (this brings in the current menu and footer).
3. Change the dates (in the text, in the script at the bottom, and in the structured data at the
   top), the prices, the savings, the number of places and the small print.
4. Robert makes new Stripe payment links. Replace every old `buy.stripe.com` link.
5. Update its test in `tools/test-tools.js`, run the checks in `CLAUDE.md`, and preview it.

The pages use `.gifts`, `.was` and `.bf-closed` from `assets/css/site.css`. Keep those styles.
