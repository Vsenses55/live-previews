/* LA Kings Insider — responsive website. Opened by #live-lakings.
   Responsive page, so it simply fills the canvas (no `fixed` or `phone` needed).
   Not the same as the LA Kings design system popup (#ds-lakings); the two never interact.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('lakings', {
  name: 'LA Kings Insider',
  url: 'https://vsenses55.github.io/lakings-insider/',
  openLabel: 'Open site',

  accent: '#111111',      /* the site's black header, used for the focus ring */
  stage: '#111111',       /* shows behind the canvas while it loads */

  eyebrow: 'Responsive website',
  heading: 'News and stories for Kings fans',
  intro: [
    'A responsive redesign of LA Kings Insider, the team\u2019s news site. Postgame notes, featured stories and editor\u2019s picks lead the page, with audio and video, and a clear path back to LAKings.com.',
    'Scroll inside the preview to move through the page.'
  ],
  meta: [
    ['Client', 'LA Kings'],
    ['Role', 'Design, front-end'],
    ['Type', 'Responsive website']
  ],
  tags: ['Figma', 'React', 'GitHub Pages']
});
