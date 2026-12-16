// Everything about you that appears on the Home and About pages lives here,
// so updating the site's details means editing this one file.
// Values in [square brackets] are placeholders waiting for real details.

export const profile = {
  name: 'Bill Parenteau',
  tagline: 'Network engineer building and running carrier-scale IP/MPLS networks.',
  intro:
    'I design, build and troubleshoot service provider networks: routing, MPLS, segment routing and the automation that keeps them healthy. This site collects my projects, tools and notes from the field.',

  background: [
    '30 years in network engineering, focused on ISP and carrier backbones.',
    'Cisco Certified Internetwork Expert (CCIE #9140).',
  ],

  platforms: [
    'Nokia 7750 SR (SR OS, classic CLI and MD-CLI)',
    'Cisco 8800 (IOS XR7)',
    'BGP, IS-IS, OSPF, MPLS, segment routing, QoS',
    'Python and containerlab for lab and automation work',
  ],

  certifications: ['Cisco Certified Internetwork Expert (CCIE) #9140'],

  links: [
    { label: 'GitHub', href: 'https://github.com/tbill' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bill-parenteau-a17b241/' },
  ],

  // How visitors can reach you. Leave href empty to hide the Contact section.
  contact: {
    label: 'Send me a message on LinkedIn',
    href: 'https://www.linkedin.com/in/bill-parenteau-a17b241/',
  },
};
