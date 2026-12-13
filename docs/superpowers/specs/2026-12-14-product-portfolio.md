# Product portfolio

Shivam approved the product portfolio proposal on 14 December 2026. This spec supersedes the visual direction in `docs/REDESIGN.md`. The earlier audit remains in the repository for context.

## The first minute

Lead with Shivam Pandiya, Product Manager. Describe the work in plain language before naming a single product. Show availability, email and LinkedIn. On a phone give the résumé shortcut the second spot. A recruiter can reach the PDF with two taps.

Pair actual product previews with short accounts of the work. Make the picture and title open a short case. Keep a separate link to the public product. Give each case a stable URL, a clear route to the next project and a return link. Put additional decisions in disclosures below the previews. Keep the full project index in the résumé.

Use the original five activities and eleven photos in Life. Keep the photographs in their natural proportions. The first view contains no portrait or cycling illustration. Keep email, social links and a copy action in the footer.

## Type, colour and movement

Use white paper, #161C22 ink, #495461 secondary text and #154D80 links. At a 1200px viewport, use a 992px column with a 36px gutter between project previews. Keep the desktop name at 32px, headings around 22px and body copy at 16 to 17px. Use locally served Instrument Sans. Mobile uses a single column, a compact menu and a swipeable photo strip.

Keep native scrolling, anchors and history. Frame the selected product on the way into its case. Adjust the image inside the frame as the reader scrolls. Keep the header in place through route changes. Shift the selected photograph forward on demand. Make the sound control visible and opt in. Respect reduced motion throughout.

## What informed the design

I reviewed these sites in Chrome at desktop and phone sizes. The implementation notes below describe what could produce each effect.

- [Lorenzo Dossi](https://www.lorenzodossi.com/#reschio-visual-effects) used a playing video and Lenis. The URL changed and the next example settled into a stable frame. This site uses a CSS view timeline for the image within each frame. The browser handles the scroll.
- [Andreas Kruszakin](https://andreas.vision/) moved prints along an oval, varying scale, depth and opacity. A white page appeared over the blue background and grew to fill the screen. I kept blue links on white, a stable header, a shared product image and a selected photo that changes size.
- [Helin Kıl](https://helin.design/) paired samples under a compact menu. The About layout changed at phone width. I used a two-column grid and brought supporting text under the item on narrow screens.
- [Sourabh Mane](https://www.sourabhmane.com/) paired a system monospace stack, rendered as Menlo here, with Inter. Titles measured 16/24px at 500. Navigation measured 12/16px on desktop and 14/20px on mobile. Inter descriptions measured 14/20px, prose 16/24px and subheads 18/28px. I borrowed the close spacing and quiet hierarchy with one variable family.
- [Daryl Patigas](https://imdaryl.com/) paired personal prints with a list and tilted a ticket in the footer. After interaction I observed Web Audio nodes on link hover. I kept a personal photo strip, a short synthetic tick and a useful footer action.

## Screenshot provenance

The previews show what a visitor can see on the public sites. They do not establish authorship of the current UI. The accompanying text describes Shivam’s role.

- [Instanodes](https://instanodes.io/) shows a simulated request in the public demo.
- [Blockmaze](https://blockmaze.com/build/launch-a-token) shows the issuer preview.
- [Tomi](https://tomi.com/storage) shows the advertised storage dashboard.
- [AI Slop Detector](https://www.skills.sh/defitanjiro/ai-slop-detector/ai-slop-detector) shows the installation listing. The main link goes to [the repository](https://github.com/DefiTanjiro/ai-slop-detector).
- [BlockDAG](https://blockdag.network/product/blockdagx1) shows the X1 product image.

Clinical, invoicing and competition entries stay text only until suitable public or redacted images are available.
