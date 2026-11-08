/* SocialAmp — water reflection concept. Opened by #live-socialamp.
   Full-window WebGL scene that resizes with its window, so it simply fills the canvas.
   Scrolling over the scene steps through the films (the page captures the wheel), so the
   notes below are reached by scrolling beside the canvas or from the peek under it.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('socialamp', {
  name: 'SocialAmp Water Concept',
  url: 'https://vsenses55.github.io/socialamp-water-concept/',
  openLabel: 'Open concept',

  accent: '#0a46ff',      /* the scene's blue, used for the focus ring */
  stage: '#0a46ff',       /* page background, shows behind the canvas while it loads */

  eyebrow: 'WebGL concept',
  heading: 'Film titles reflected in moving water',
  intro: [
    'A concept for SocialAmp: a real-time WebGL water scene with live reflections, an interactive sun, a liquid film transition and a snapping title wheel, featuring Black Phone, Violent Night and Nope.',
    'Move the cursor to aim the sun. Scroll, swipe or use the arrow keys to step through the films, or click a title in the wheel.'
  ],
  meta: [
    ['Client', 'SocialAmp'],
    ['Role', 'Concept, motion, front-end'],
    ['Type', 'Interactive WebGL concept']
  ],
  tags: ['Three.js', 'WebGL', 'GLSL', 'GitHub Pages']
});
