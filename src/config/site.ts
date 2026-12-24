// Central site configuration. Change content here, not in components.
// Anything empty ('' or null) renders as a visible [placeholder] until you supply it.
import avatarImg from '../assets/avatar.jpg';
import portraitPrimary from '../assets/portrait.jpg';
import proAndroidDevLogo from '../assets/logo-proandroiddev-pad.png';
import hackerNoonLogo from '../assets/logo-hackernoon.png';
import androidPubLogo from '../assets/logo-androidpub.png';
import heroCutout from '../assets/hero-cutout.png';

export const site = {
  name: 'Wilfried Mbouenda',
  title: 'Wilfried Mbouenda · Senior Android Engineer',
  description:
    'Senior Android Engineer with 15 years of experience. Writing and speaking about the decisions behind complex Android apps.',
  headline: 'Senior Android Engineer',
  statement:
    'Senior Android Engineer. I build complex Android apps and write about the decisions behind them.',
  facts: ['Feature Lead', '15 years of Android'],
  // Large hero portrait.
  portrait: {
    image: heroCutout, // smiling cut-out, soft fades at the sides and bottom
    alt: 'Portrait of Wilfried, smiling, with glasses and a white shirt',
    position: '50% 50%',
  },
  // Small round photo next to the name in the header, also used on the About page.
  avatar: {
    image: avatarImg, // tight face crop of the smiling photo
    alt: 'Portrait of Wilfried, smiling, with glasses and a white shirt',
    position: '50% 50%',
  },
  // Wider crop of the smiling photo, used on the About page.
  aboutPhoto: {
    image: portraitPrimary,
    alt: 'Portrait of Wilfried, smiling, with glasses and a white shirt',
    position: '50% 40%',
  },

  author: {
    name: 'Wilfried Mbouenda',
    role: 'Senior Android Engineer, Feature Lead',
    bio: 'I build complex Android apps in Kotlin and Jetpack Compose, and I write about the decisions behind them.',
  },

  // Publications that also carry some of the articles. Add `logo` (an imported image) when you have one.
  publishedIn: [
    { name: 'HackerNoon', url: 'https://hackernoon.com', logo: hackerNoonLogo },
    { name: 'AndroidPub', url: 'https://medium.com/android-news', logo: androidPubLogo },
    { name: 'ProAndroidDev', url: 'https://proandroiddev.com', logo: proAndroidDevLogo },
  ] as { name: string; url: string; logo?: ImageMetadata }[],

  email: 'wilfried.mbouenda@gmail.com',
  medium: 'https://medium.com/@be.betr.codr', // older articles
  resumeUrl: '', // [TODO] e.g. '/resume.pdf'
  social: [
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mbouenda/' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/wilfriedmbouenda' },
    { id: 'substack', label: 'Substack', url: 'https://substack.com/@wilfriedmbouenda' },
  ],

  // Main navigation. Pages beyond the homepage arrive in Phase 5.
  nav: [
    { label: 'Writing', href: '/blog/' },
    { label: 'Experience', href: '/experience/' },
    { label: 'Speaking', href: '/speaking/' },
    { label: 'About', href: '/about/' },
    { label: 'Newsletter', href: '/newsletter/' },
    { label: 'Contact', href: '/contact/' },
  ],

  // Large numbered index under the hero.
  index: [
    { title: 'Writing', href: '/blog/', desc: 'Articles on Android, Kotlin and architecture' },
    { title: 'Experience', href: '/experience/', desc: 'Roles, employers and technologies' },
    { title: 'Speaking', href: '/speaking/', desc: 'Talks, topics and how to invite me' },
    { title: 'About', href: '/about/', desc: 'How I work and what I care about' },
  ],

  // DRAFT wording for your review.
  expertise: [
    { title: 'Android architecture', description: 'How large Android apps are structured so they stay easy to change.' },
    { title: 'Kotlin and Jetpack Compose', description: 'Everyday Android code: Kotlin, Compose and the habits around them.' },
    { title: 'Kotlin Multiplatform', description: 'Sharing code across platforms, and where it does and does not pay off.' },
    { title: 'Engineering decisions', description: 'Choosing between options under real constraints, and writing down the trade-offs.' },
  ],

  community: [
    { role: 'Technical Trainer', name: 'GDG Torino', detail: '2016 – 2017' },
    { role: 'Mentor', name: 'OpenClassrooms', detail: '2019 – 2022, 8+ students' },
  ],

  contactReasons: [
    { label: 'Opportunities', subject: 'Opportunity', text: 'Engineering leadership conversations.' },
    { label: 'Speaking', subject: 'Speaking invitation', text: 'Conferences, meetups and workshops.' },
    { label: 'Collaboration', subject: 'Collaboration', text: 'Articles, projects and shared ideas.' },
    { label: 'Mentoring', subject: 'One-to-one mentoring', text: 'One-to-one mentoring on a software engineering career, interview preparation, or deep Android and Kotlin concepts.' },
  ],

  // Analytics: GoatCounter, cookieless. Set your site code (the part before .goatcounter.com) to turn it on.
  analytics: { goatcounter: 'wilfried' },

  // Provider settings stay separate from the design. Real integration comes in Phase 7.
  newsletter: {
    active: true,
    name: 'Revisit If',
    tagline: 'A decision log for Android engineers',
    heading: 'One real engineering decision a month.',
    frequency: 'About one edition a month. REF-001 arrives Tuesday, January 5, 2027.',
    provider: 'substack' as null | 'substack' | 'buttondown' | 'beehiiv' | 'kit',
    // Publication confirmed live (launched Nov 2026). Signup happens on Substack.
    subscribeUrl: 'https://revisitif.substack.com/subscribe',
  },
};

export type Site = typeof site;
