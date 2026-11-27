# Portfolio animation update

This update preserves the existing visual design, portfolio content, images, project data, hero entrance, and desktop hover treatment.

## Included
- One shared, reversible GSAP scroll animation for every large editorial heading.
- Shorter heading animation ranges and tighter overlapping line timing, so later lines do not lag behind the first.
- Lower scrub smoothing to reduce the feeling of delayed text following the scroll.
- Removed nested parent reveal animations from wrappers that also contain cinematic headings. Their child headings now control their own motion without competing transforms.
- The final contact heading has enough scroll runway to finish its reveal before the document reaches the bottom.
- Supporting copy, labels, metadata, cards, and card contents retain their independent scroll reveals.
- Desktop pointer-following burgundy highlight, subtle card tilt, and hover transitions are preserved.
- Touch devices keep scroll animations but do not run desktop hover/tilt effects.
- Reduced-motion preference is respected.

## Run locally
1. Extract the ZIP.
2. Open the `ankan-editorial-portfolio` folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

No new package dependencies were added.
