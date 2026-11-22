/* Gabby's Dollhouse — responsive homepage prototype. Opened by #live-gabby.
   Responsive page, so it simply fills the canvas (no `fixed` or `phone` needed).
   Colors come from the page's own tokens (css/tokens.css) and background. Fonts follow the site.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('gabby', {
  name: 'Gabby’s Dollhouse',
  url: 'https://vsenses55.github.io/gabbys-dollhouse/',
  openLabel: 'Open site',

  accent: '#385dab',      /* --color-blue-strong, used for the focus ring */
  stage: '#5b38e0',       /* the page's purple background, shows while it loads */

  eyebrow: 'Responsive homepage',
  heading: 'A homepage full of mini-worlds',
  intro: [
    'A responsive homepage prototype for DreamWorks’ Gabby’s Dollhouse. It brings together the characters, episodes, music, games, events and a section for grown-ups, with a playful navigation built from the show’s kitty characters.',
    'Scroll inside the preview to move through the page, and try the menus.'
  ],
  meta: [
    ['Client', 'DreamWorks Animation'],
    ['Role', 'Design, front-end'],
    ['Type', 'Responsive homepage']
  ],
  tags: ['Figma', 'HTML/CSS/JS', 'GitHub Pages']
});
