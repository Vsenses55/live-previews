/* Interactive Light Explorations — a series of Three.js light pieces. Opened by #live-fountaincourt
   (link kept from when this was Fountain Court alone, so existing Webflow buttons keep working).
   Opens on the Fountains scene; the series nav inside the page moves between all four.
   Full-window scenes that resize with the window, so they simply fill the canvas.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('fountaincourt', {
  name: 'Interactive Light Explorations',
  url: 'https://vsenses55.github.io/fountain-court/',
  openLabel: 'Open series',

  accent: '#b98cff',      /* the series' accent purple, used for the focus ring */
  stage: '#1a1820',       /* the series' night background, shows behind the canvas while it loads */

  eyebrow: 'Interactive 3D series',
  heading: 'Interactive Light Explorations',
  intro: [
    'A series of interactive light pieces built in Three.js, each exploring a different way light can be shaped, choreographed and played with in the browser: water, LED arches, projection mapping and drifting lanterns.',
    'The preview opens on Fountains. Use the series menu at the top of the preview to move between the four pieces, and the full-screen button for the best view.'
  ],
  body:
    '<h4>The series</h4>' +
    '<ul>' +
      '<li><strong>Fountains</strong>: a splash-pad light show with choreographed jets, color-changing LEDs, mist and sound. Drag to look around 360° and tap the plaza to trigger jets.</li>' +
      '<li><strong>Tunnel</strong>: glide through an endless, winding tunnel of LED arches running light shows. Hover the lights, change speed with scroll or W/S, and sync it to music.</li>' +
      '<li><strong>Projections</strong>: projection mapping on a night grove of trees, with six generative looks. Switch looks with the arrow keys and sync them to music.</li>' +
      '<li><strong>Lanterns</strong>: glowing cut-pattern lanterns that drift, collide and throw moving light across the floor. Move to push them, or grab one and throw it.</li>' +
    '</ul>',
  meta: [
    ['Project', 'Personal exploration'],
    ['Role', 'Concept, 3D, motion, sound, front-end'],
    ['Type', 'Interactive 3D series'],
    ['Pieces', 'Fountains, Tunnel, Projections, Lanterns']
  ],
  tags: ['Three.js', 'WebGL', 'GLSL', 'Web Audio', 'GitHub Pages']
});
