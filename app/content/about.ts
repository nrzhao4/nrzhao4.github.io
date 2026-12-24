/** Plain text, or text that links to another page. */
type Inline = string | { text: string; to: string };

export const about: readonly (readonly Inline[])[] = [
  [
    'Hi! I’m Nina, a software engineer passionate about web and mobile development. I’ve spent the past years working mainly with React and Typescript.',
  ],
  [
    'I grew up in Canada and studied Mechanical Engineering at the University of Waterloo, where I used my six co-op terms to explore working as a QA and developer at different companies, spanning from health research to banking. My last co-op brought me to Porto, Portugal where I worked at Smartex— an AI-powered textile manufacturing startup. Having fallen in love with the city, upon finishing university I returned to Porto to continue my work at the same company.',
  ],
  [
    'At Smartex I led the development of a mobile factory-floor application from proof-of-concept to commercial release. I will always fondly remember those hours spent in textile factories, debugging our thermal printer SDK with the constant hum of knitting machines in the background. After that project, I focussed on building the web application for management of the entire factory’s production. The most interesting challenge was finding an intuitive, performative way to display the defect analysis and production history of entire rolls of fabric (sometimes spanning hundreds of meters).',
  ],
  [
    'Now I work at Teya, a company creating fast payments and financial solutions for small businesses. You can read more about my work experience ',
    { text: 'here', to: '/work' },
    '.',
  ],
  [
    'Lately I’m also trying to get in touch with my creative side, especially exploring how I can use writing and photography as an avenue for sharing my ideas. Most of which will be published here, on ',
    { text: 'my blog page', to: '/blog' },
    '.',
  ],
];
