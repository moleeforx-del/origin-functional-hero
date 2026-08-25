# Origin Functional Hero

A coded recreation of the supplied reference hero, for a code-review tool.

## Functional interactions
- "See how it works" opens an explainer panel.
- Escape / close button dismisses the panel.
- "Download" generates a pull-request review checklist locally in the browser.
- The hero log is a WebGL particle field (`particles.js`); hovering scatters the particles under the cursor.
- Navigation links are real anchors.
- Responsive desktop/tablet/mobile layout.

## Run locally
```bash
cd spora-functional-hero
npx --yes serve -l 5173 .
```
Then open http://localhost:5173

```bash
node test-particles.js
```
