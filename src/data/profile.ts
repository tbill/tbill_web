// Everything about you that appears on the Home and About pages lives here,
// so updating the site's details means editing this one file.
// Values in [square brackets] are placeholders waiting for real details.

export const profile = {
  name: '[Your name]',
  tagline: 'Network engineer building and running carrier-scale IP/MPLS networks.',
  intro:
    'I design, build and troubleshoot service provider networks: routing, MPLS, segment routing and the automation that keeps them healthy. This site collects my projects, tools and notes from the field.',

  background: [
    '[Number] years in network engineering, focused on ISP and carrier backbones.',
    '[Kinds of networks: e.g. core, edge, peering, data center interconnect.]',
    '[Notable roles or employers, if you want them listed.]',
  ],

  platforms: [
    'Nokia 7750 SR (SR OS, classic CLI and MD-CLI)',
    'Cisco 8800 (IOS XR7)',
    'BGP, IS-IS, OSPF, MPLS, segment routing, QoS',
    'Python and containerlab for lab and automation work',
  ],

  certifications: ['[Certification 1]', '[Certification 2]'],

  links: [
    { label: 'GitHub', href: 'https://github.com/tbill' },
    { label: 'LinkedIn', href: '' }, // add your profile URL, or delete this line
  ],

  // How visitors can reach you. Leave href empty to hide the Contact section.
  contact: { label: '[Contact method]', href: '' },
};
