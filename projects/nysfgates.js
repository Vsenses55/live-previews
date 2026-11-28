/* NYSF Gates — storybook 3D model of the New York State Fair front gates. Opened by #live-nysfgates.
   Full-window Three.js scene that resizes with its window, so it simply fills the canvas.
   Colors come from the page's own CSS (--stage, --chip-fg). Fonts follow the site.
   Not the same as the NYSF app preview (#live-nysf) or the NYSF design system (#ds-nysf).
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('nysfgates', {
  name: 'NYSF Gates 3D',
  url: 'https://vsenses55.github.io/nysf-gates-3d/',
  openLabel: 'Open model',

  accent: '#1f2d5e',      /* the page's chip navy, used for the focus ring */
  stage: '#b8f5d2',       /* the page's mint backdrop, shows behind the canvas while it loads */

  eyebrow: '3D model',
  heading: 'The Fair’s front gates, in storybook 3D',
  intro: [
    'An interactive storybook 3D model of the New York State Fair front gates, built in Three.js. Switch between overview, front, back and ground views, change the backdrop, light it for night, or let it spin on its own.',
    'Drag to orbit the gates and scroll to zoom. Use the full-screen button for the best view.'
  ],
  meta: [
    ['Client', 'New York State Fair'],
    ['Role', '3D, illustration, front-end'],
    ['Type', 'Interactive 3D model']
  ],
  tags: ['Blender', 'Three.js', 'glTF', 'GitHub Pages']
});
