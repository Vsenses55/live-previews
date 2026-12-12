/* Finadyne — logo animation built in code (SVG + JavaScript). Opened by #live-finadyne.
   Responsive page that centers the logo, so it simply fills the canvas.
   The popup loads the page after its slide-in, so the animation plays in view.
   Colors come from the page's own CSS (--bg, --ink). Fonts follow the site.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('finadyne', {
  name: 'Finadyne Logo Animation',
  url: 'https://vsenses55.github.io/finadyne-logos/',
  openLabel: 'Open animation',

  accent: '#2a438c',      /* Finadyne navy, used for the focus ring */
  stage: '#fbf7ef',       /* page background, shows behind the canvas while it loads */

  eyebrow: 'Logo animation',
  heading: 'The Finadyne mark, animated in code',
  intro: [
    'An animated reveal of the Finadyne logo, built entirely in code with SVG and JavaScript (GSAP) rather than exported from a video tool, so it stays sharp at any size and loads instantly.',
    'Press Replay to watch it again.'
  ],
  meta: [
    ['Client', 'Finadyne'],
    ['Role', 'Logo animation, front-end'],
    ['Type', 'Animated logo']
  ],
  tags: ['SVG', 'GSAP', 'JavaScript', 'GitHub Pages']
});
