import cursologyMain from '../assets/img/cursology/main.webp'
import cursologySecond from '../assets/img/cursology/2.webp'
import cursologyThird from '../assets/img/cursology/3.webp'
import cursologyFourth from '../assets/img/cursology/4.webp'
import pcArchitectMain from '../assets/img/pc_architect/main.png'
import pcArchitectSecond from '../assets/img/pc_architect/1.png'
import pcArchitectThird from '../assets/img/pc_architect/2.png'
import movieImage from '../assets/img/movie.png'
import walletImage from '../assets/img/wallet.png'
import weatherImage from '../assets/img/weather.webp'
import type { Project } from '../types/project'

export const projects: readonly Project[] = [
  {
    id: 'cursology',
    slug: 'cursology',
    title: 'Cursology',
    category: 'Full Stack Educational Platform',
    description: 'A full-stack educational application with a React frontend, REST API and MongoDB database.',
    featured: true,
    liveUrl: 'https://ihorkozloff.github.io/cursology-front/',
    frontendUrl: 'https://github.com/IhorKozloff/cursology-front',
    backendUrl: 'https://github.com/IhorKozloff/cursology_back',
    gallery: [
      { src: cursologyMain, alt: 'Cursology homepage header and hero with the Get Started button' },
      { src: cursologySecond, alt: 'Cursology course library with search, category navigation, and four recommended courses' },
      { src: cursologyThird, alt: 'React Classes course page with a video preview, four course sections, and learning objectives' },
      { src: cursologyFourth, alt: 'JavaScript development environment lesson with its video player, description, and next lesson card' },
    ],
    highlights: [
      'Type-safe React frontend and modular REST API architecture',
      'Centralized state management with Redux Toolkit',
      'API integration and caching with RTK Query',
      'Reusable UI components with Storybook',
      'JWT-based authentication',
      'Server-side request validation with Joi',
      'MongoDB data modeling with Mongoose',
    ],
    technologies: [
      'React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS',
      'Storybook', 'React Router', 'Redux Persist', 'Styled Components', 'Formik', 'React Player',
      'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Joi', 'CORS', 'dotenv',
    ],
  },
  {
    id: 'pc-architect',
    slug: 'pc-architect',
    title: 'PC Architect',
    category: 'Full Stack PC Building Platform',
    description: 'A full-stack application for creating and managing custom PC builds.',
    featured: true,
    liveUrl: null,
    githubUrl: 'https://github.com/IhorKozloff/PC_Architect',
    gallery: [
      { src: pcArchitectMain, alt: 'PC Architect interface for building a custom PC' },
      { src: pcArchitectSecond, alt: 'PC Architect interface, screenshot 2' },
      { src: pcArchitectThird, alt: 'PC Architect interface, screenshot 3' },
    ],
    highlights: [
      'Hardware selection and personal build management',
      'Authentication and protected user accounts',
      'Next.js App Router and PostgreSQL integration',
      'Unit, integration and E2E testing',
      'Docker containerization and GitHub Actions CI/CD',
    ],
    technologies: [
      'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Prisma',
      'PostgreSQL', 'Jest', 'React Testing Library', 'Playwright', 'Docker', 'GitHub Actions',
    ],
  },
  {
    id: 'wallet',
    slug: 'wallet',
    title: 'Wallet',
    category: 'Personal Finance Application',
    description: 'A full-stack application for managing personal finances.',
    featured: false,
    liveUrl: 'https://ihorkozloff.github.io/wallet-web/#/wallet-web/',
    frontendUrl: 'https://github.com/IhorKozloff/wallet-web',
    backendUrl: 'https://github.com/IhorKozloff/wallet-back',
    image: {
      src: walletImage,
      alt: 'Wallet personal finance application interface',
    },
    technologies: [
      'React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Styled Components',
      'Node.js', 'Express.js', 'MongoDB', 'Jest',
    ],
  },
  {
    id: 'movie-library',
    slug: 'movie-library',
    title: 'Movie Library',
    category: 'Movie Discovery Application',
    description: 'A web application for discovering movies and exploring movie information.',
    featured: false,
    liveUrl: 'https://ihorkozloff.github.io/movie-library/#/movie-library/',
    githubUrl: 'https://github.com/IhorKozloff/movie-library',
    image: {
      src: movieImage,
      alt: 'Movie Library project preview',
    },
    technologies: ['React', 'React Router', 'Redux', 'Redux Persist', 'Axios', 'Formik', 'Tailwind CSS'],
  },
  {
    id: 'w-clear',
    slug: 'w-clear',
    title: 'W-Clear',
    category: 'Weather Application',
    description: 'A multilingual weather application with a season-based user interface.',
    featured: false,
    liveUrl: 'https://ihorkozloff.github.io/weather-java-project/',
    githubUrl: 'https://github.com/IhorKozloff/weather-java-project',
    image: {
      src: weatherImage,
      alt: 'W-Clear winter homepage with current weather for Kharkiv against a snowy landscape',
    },
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'SASS'],
  },
]
