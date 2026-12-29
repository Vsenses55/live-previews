/* PXL Brand Book — animated logo + interactive brand guidelines. Opened by #live-pxllogo
   (link kept from when this was the animated logo alone, so existing Webflow buttons keep working).
   Responsive page: opens on the logo animation, with a Brand Book button into the guidelines.
   Not the same as the PXL 3D viewer (#live-pxl); the two never interact.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('pxllogo', {
  name: 'PXL Brand Book',
  url: 'https://vsenses55.github.io/pxl-logo/',
  openLabel: 'Open brand book',

  accent: '#222222',      /* PXL black, used for the focus ring */
  stage: '#faf5eb',       /* page background, shows behind the canvas while it loads */

  eyebrow: 'Brand guidelines',
  heading: 'PXL Brand Book',
  intro: [
    'An interactive brand book for PXL, the full-service, technology-driven agency. It opens on the animated PXL mark, built in code so it stays sharp at any size, with the red, green and blue strokes of the X coming together into the logo.',
    'From there, the Brand Book button opens the guidelines: a web version of the brand manual that turns the printed spreads into live pages, with real type, color values and contrast checks.'
  ],
  body:
    '<h4>Inside the book</h4>' +
    '<ul>' +
      '<li><strong>Brand values</strong>: the agency\u2019s approach (research, strategy, creative, tech, story) and the inspiration behind its clean, forward-thinking look.</li>' +
      '<li><strong>Brand mark</strong>: the story behind the mark, scalability and minimum sizes, clear space, the X symbol and practices to avoid.</li>' +
      '<li><strong>Colors</strong>: the black, red, green and blue palette with HEX, RGB and HSB values, color proportions, and WCAG AA contrast guidance for headers and copy.</li>' +
      '<li><strong>Typography</strong>: the Montserrat family, its weights and the type-setting scale.</li>' +
      '<li><strong>Presentation</strong>: compositing work onto devices and in-situation, with type and imagery.</li>' +
    '</ul>' +
    '<p>Hover the logo to replay the animation. In the book, use the contents to jump between sections, or move through the pages with scroll, swipe or the arrow keys.</p>',
  meta: [
    ['Client', 'PXL Agency'],
    ['Role', 'Brand design, logo animation, front-end'],
    ['Type', 'Animated logo and interactive brand book']
  ],
  tags: ['SVG', 'JavaScript', 'Montserrat', 'GitHub Pages']
});
