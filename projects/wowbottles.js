/* WOW Skin Science — bottle break product-reveal concept. Opened by #live-wowbottles.
   Responsive page, so it simply fills the canvas (no `fixed` or `phone` needed).
   Colors come from the page's own CSS (--choc, --cream). Fonts follow the site.
   Unofficial concept: keep the page's own disclaimer and don't present it as client work.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('wowbottles', {
  name: 'WOW Bottle Reveal',
  url: 'https://vsenses55.github.io/wow-bottles/',
  openLabel: 'Open concept',

  accent: '#2a1810',      /* the page's chocolate, used for the focus ring */
  stage: '#f5efe6',       /* the page's cream, shows behind the canvas while it loads */

  eyebrow: 'Interactive product reveal',
  heading: 'What’s inside the bottle',
  intro: [
    'A product-reveal concept for WOW Skin Science’s Hair Conditioner: the bottle jumps, pops open and spills the avocado oil inside, with a liquid or classic oil reveal to choose from.',
    'Hover the bottle to lift it and open it up. This is an unofficial concept piece, not affiliated with or endorsed by WOW Skin Science.'
  ],
  meta: [
    ['Project', 'Unofficial concept'],
    ['Role', 'Concept, motion, front-end'],
    ['Type', 'Interactive product reveal']
  ],
  tags: ['GSAP', 'WebGL', 'HTML/CSS/JS', 'GitHub Pages']
});
