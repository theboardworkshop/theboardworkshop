export const site = {
  name: 'The Board Experience',
  legalName: 'Coffelt Woods LLC dba Graze Craze Okemos',
  url: 'https://www.theboardworkshop.com',
  email: 'info@theboardworkshop.com',
  phone: '(517) 709-2828',
  phoneHref: 'tel:+15177092828',
  street: '2315 Jolly Road',
  city: 'Okemos',
  region: 'MI',
  postalCode: '48864',
  grazeCrazeUrl: 'https://www.grazecraze.com/okemos-mi',
  youtubeId: 'i89X0R_e1D8',
  grantToolkitForm:
    'https://docs.google.com/forms/d/e/1FAIpQLScU4KZsIIpruxmVeR_Ws-2fvHQfltYpsjc8KevNdEnw6zVyPw/viewform?embedded=true',
  social: {
    facebook: 'https://www.facebook.com/GrazeCrazeOkemosMI',
    instagram: 'https://www.instagram.com/grazecraze_okemos_mi',
    linkedin: 'https://www.linkedin.com/company/the-board-experience/',
  },
  areaServed: [
    'Lansing', 'Okemos', 'East Lansing', 'Holt', 'Haslett', 'Grand Ledge',
    'DeWitt', 'Mason', 'Charlotte', 'Jackson', 'Meridian Township',
  ],
  priceRange: '$1,750 to $2,500',
};

export const nav = [
  { href: '/', label: 'Team Building Workshop' },
  { href: '/facilitators', label: 'Facilitators' },
  { href: '/blog', label: 'Blog' },
];

export const faqs = [
  {
    q: 'What is The Board Experience?',
    a: 'A 2-hour, professionally facilitated team building workshop created by Graze Craze Charcuterie in Okemos. Small teams complete three hands-on charcuterie challenges that build communication, collaboration and leadership skills.',
  },
  {
    q: 'How long is the workshop?',
    a: 'The standard workshop lasts two hours, with flexible timing options available.',
  },
  {
    q: 'What size groups can you accommodate?',
    a: 'Most events work best for 12 to 20 participants. Larger groups can be arranged.',
  },
  {
    q: 'Where is the workshop held?',
    a: 'We come to you: your workplace, conference room, office or a private event space. We serve Lansing, Okemos, East Lansing and all of Mid-Michigan. The workshop is also available outside Mid-Michigan, and a travel fee may apply.',
  },
  {
    q: 'What is included?',
    a: 'All ingredients, materials, setup, cleanup, boards, knives, bowls, linens, charcuterie, facilitation and guided reflection. Your team keeps every board it builds.',
  },
  {
    q: 'How much does it cost?',
    a: 'Most workshops fall between $1,750 and $2,500 for groups of 12 to 20 participants. Pricing includes your certified professional facilitator, all charcuterie ingredients, hands-on board building, the boards your team keeps, and setup and cleanup. Pricing is customized to your group size, and larger groups are welcome.',
  },
  {
    q: 'Do you accommodate dietary needs?',
    a: 'Yes. Vegetarian, vegan, nut-free and gluten-free accommodations are available.',
  },
  {
    q: 'What skills does the workshop build?',
    a: 'Communication, collaboration, trust, leadership, adaptability and creative problem solving. Facilitators guide reflection after each challenge so teams can apply what they learn at work.',
  },
  {
    q: 'Can nonprofits use grant funding?',
    a: 'Yes. We offer a free Grant Funding Toolkit to help nonprofits secure funding for The Board Experience. Request it at the bottom of the home page.',
  },
];

export const facilitators = [
  {
    name: 'Lisa Fisher',
    credentials: '',
    slug: 'lisa-fisher',
    image: '/images/facilitators/lisa-fisher.png',
    jobTitle: 'Lead Facilitator, HR Consultant',
    bio: [
      "Lisa earned her bachelor's degree in social sciences with minors in psychology and sociology and a concentration in human resources. She has worked extensively as a recruiter and HR consultant, helping organizations build stronger teams and improve workplace communication.",
      'Lisa brings energy, warmth and real-world insight to her workshops, helping teams strengthen trust, reduce burnout and collaborate more effectively. Her clients include educators, small businesses, healthcare teams and nonprofits.',
      'Her facilitation style blends humor, empathy and clear guidance, helping each group set shared expectations and leave with practical strategies for the workplace.',
    ],
  },
  {
    name: 'Alissa Parks',
    credentials: 'MPA, SHRM-SCP',
    slug: 'alissa-parks',
    image: '/images/facilitators/alissa-parks.jpg',
    jobTitle: 'Leadership and Team Development Facilitator',
    bio: [
      'With more than 15 years of leadership experience in the nonprofit and private sectors, Alissa specializes in team development, communication training and strategic facilitation.',
      'Her approach blends hands-on collaboration with research-based learning models to create memorable experiences that strengthen team culture. Alissa has led workshops for corporate groups, universities, medical teams and youth organizations across Michigan.',
      'She believes in experiential learning as a tool for growth, helping teams uncover insights they can apply right away. Alissa also consults with small businesses to improve workplace culture and build healthier teams.',
    ],
  },
  {
    name: 'Tom Hamp',
    credentials: '',
    slug: 'tom-hamp',
    image: '/images/facilitators/tom-hamp.png',
    jobTitle: 'Business and Strategy Coach',
    bio: [
      'Tom is a business and strategy coach in Lansing, Michigan, with 37 years of experience in business coaching, growth strategy, sales training and vision.',
      'He helps organizations unlock their full potential with tailored coaching that drives growth, improves productivity and gets results.',
    ],
  },
];

// From Lindsey's post-event survey and "Don't Take Our Word For It" sheet.
// Unattributed on purpose: participants' names were not collected for publication.
// No Review schema: Google ignores self-serving reviews on a business's own site.
export const stats = [
  { value: '97.6%', label: 'rated the experience Excellent or Good' },
  { value: '100%', label: 'would recommend The Board Experience to other teams' },
];

export const testimonials = [
  { quote: 'This was just a unique way to talk about team building and helped us think about teamwork from a variety of different angles. We were able to play into the strengths of the people on our teams.', who: 'Nonprofit staff participant', featured: true },
  { quote: 'Totally different way of incorporating team building and communication about trust.', who: 'Workshop participant' },
  { quote: 'Tapping into our creativity muscles and building a plan together. And of course being able to eat charcuterie!', who: 'Workshop participant' },
  { quote: "Working with those I don't normally get to work with every day.", who: 'Nonprofit staff participant' },
  { quote: 'The blindfold activity showed our differences in communication very well.', who: 'Nonprofit staff participant' },
  { quote: 'Unique way for people to work with others they wouldn’t normally work with. Learning the learning styles of others.', who: 'Nonprofit staff participant' },
  { quote: 'Team building + food = win.', who: 'Workshop participant' },
];
