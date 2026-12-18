// Sab text aur links yahin se badlo. Components ko chhune ki zarurat nahi.
export const email = 'vijaykumar777viraj@gmail.com'

export const socials = [
  { id: 'email', label: 'Email', value: email, href: `mailto:${email}` },
  { id: 'github', label: 'GitHub', value: 'vijay-rajput-777', href: 'https://github.com/vijay-rajput-777' },
  { id: 'linkedin', label: 'LinkedIn', value: 'vijayrajput07', href: 'https://www.linkedin.com/in/vijayrajput07/' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const heroStatus = 'Available for work · Full Stack Developer'

export const marqueeItems = [
  'Frontend', 'Backend', 'Full Stack', 'React', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs',
]

// Har project ka description yahan badal sakte ho. Screenshot chahiye to public/ me image daalo
// aur image: '/lms.webp' likh do.
export const projects = [
  {
    title: 'Surya Sports Academy',
    category: 'Sports · Academy',
    text: 'A website for a sports academy, built to be clear and easy to use.',
    url: 'https://surya-sports-academy.netlify.app/',
    tags: ['Website', 'Sports', 'Live on Netlify'],
  },
  {
    title: 'LMS Platform',
    category: 'Education · Learning Management System',
    text: 'A learning management system for online courses, live on the web.',
    url: 'https://my-lms-platform-2026.netlify.app/',
    tags: ['Web App', 'Education', 'Live on Netlify'],
  },
  {
    title: 'Party Gorilla',
    category: 'Events · Entertainment',
    text: 'A bold, modern website for a party and events brand, live on the web.',
    url: 'https://partygorilla.in/',
    tags: ['Website', 'Events', 'Live on Netlify'],
  },

]

export const about = {
  title: 'About Me',
  lead: 'Building Ideas Into Real-World Web Applications.',
  paragraphs: [
    'I’m a developer passionate about building modern, responsive, and user-friendly web applications. I enjoy turning ideas into functional digital experiences through clean code and thoughtful design.',
    'My focus is on frontend development with React and building backend systems using Node.js, Express.js, and databases. I enjoy working across the stack, from designing intuitive user interfaces to developing APIs and connecting data.',
    'I’m continuously improving my skills through hands-on projects and looking for opportunities to learn, collaborate, and grow as a developer.',
  ],
}
