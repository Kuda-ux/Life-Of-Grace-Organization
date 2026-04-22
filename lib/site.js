// Centralized site config — used across components & SEO
export const site = {
  name: 'Life Of Grace Organization',
  shortName: 'Life Of Grace',
  url: 'https://www.lifeofgraceorg.org',
  description:
    'Life Of Grace Organization is a Zimbabwean humanitarian NGO providing safe water, food, shelter and healthcare to vulnerable communities in Harare.',
  email: 'lifeofgraceorganisation22@gmail.com',
  phones: ['+263 773 004 945', '+263 710 436 438'],
  whatsapp: '263773004945',
  chairman: 'Mr John Uranda',
  mainOffice: {
    label: 'Main Office',
    lines: [
      'Fidelity Life Tower, 7th Floor, North Wing',
      '5 Raleigh Street, Cnr R. Mugabe Rd / Kaguwi Street',
      'Harare, Zimbabwe',
    ],
  },
  subOffice: {
    label: 'Sub Office',
    lines: [
      'Electra House, 3rd Floor, Room 306',
      '49 S. Machel Avenue, Cnr S. Machel Ave / J. Nyerere Way',
      'Harare, Zimbabwe',
    ],
  },
  areas: ['Warren Park', 'Dzivarasekwa', 'Mabelreign', 'Kuwadzana'],
  socials: {
    facebook: '#',
    twitter: '#',
    instagram: '#',
    linkedin: '#',
  },
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/impact', label: 'Impact' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/contact', label: 'Contact' },
];
