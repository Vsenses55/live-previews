/* City of Lynwood Newsletter — 8-page InDesign newsletter shown in an interactive carousel.
   Opened by #live-lynwood. Responsive page, so it simply fills the canvas.
   The carousel only takes sideways scrolling, so vertical scroll still reaches the notes.
   Colors come from the page's own CSS (--navy, --bg). Fonts follow the site.
   Copy below is a DRAFT: edit intro/meta to match the case study. */
LivePopup.register('lynwood', {
  name: 'City of Lynwood Newsletter',
  url: 'https://vsenses55.github.io/city-of-lynwood/',
  openLabel: 'Open newsletter',

  accent: '#203a72',      /* Lynwood navy, used for the focus ring */
  stage: '#f9f2e6',       /* page background, shows behind the canvas while it loads */

  eyebrow: 'Print newsletter',
  heading: 'An 8-page newsletter template for the City of Lynwood',
  intro: [
    'An 8-page newsletter template for the City of Lynwood, designed in InDesign to share city news, achievements and community updates with residents in a consistent, easy-to-read format.',
    'The pages play in an interactive carousel that pauses when you hover. Drag, swipe, scroll sideways or use the arrow keys to flip through them. Click a side page to bring it forward, and click the front page to enlarge it.'
  ],
  meta: [
    ['Client', 'City of Lynwood'],
    ['Role', 'Editorial design, layout'],
    ['Type', '8-page newsletter template']
  ],
  tags: ['InDesign', 'Print', 'HTML/CSS/JS', 'GitHub Pages']
});
