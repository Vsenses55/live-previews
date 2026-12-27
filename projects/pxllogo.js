/* PXL — animated logo. Opened by #live-pxllogo.
   Responsive page that centers the logo, so it simply fills the canvas.
   Not the same as the PXL 3D viewer (#live-pxl); the two never interact.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('pxllogo', {
  name: 'PXL Animated Logo',
  url: 'https://vsenses55.github.io/pxl-logo/',
  openLabel: 'Open animation',

  accent: '#222222',      /* the logo's charcoal, used for the focus ring */
  stage: '#faf5eb',       /* page background, shows behind the canvas while it loads */

  eyebrow: 'Logo animation',
  heading: 'The PXL mark in motion',
  intro: [
    'An animated version of the PXL logo, built in code so it stays sharp at any size. The red, green and blue strokes of the X come together into the mark.',
    'Hover the logo to play the animation again.'
  ],
  meta: [
    ['Client', 'PXL Agency'],
    ['Role', 'Logo animation, front-end'],
    ['Type', 'Animated logo']
  ],
  tags: ['SVG', 'JavaScript', 'GitHub Pages']
});
