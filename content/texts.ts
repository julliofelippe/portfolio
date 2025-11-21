import { title } from 'process';

export const texts = {
  hero: {
    title: `Hi, I'm Jullio Sousa`,
    subtitle: 'Full-stack Developer',
    description:
      'Full-Stack Developer with 3+ years of experience in React.js, Next.js, React Native, Tailwind CSS, Node.js and Python',
    getInTouchButton: 'Get in Touch',
    downloadResumeButton: 'Download Resume',
    followMe: 'Follow me on:'
  },
  about: {
    title: 'About Me',
    description1: `I'm a Full Stack Developer with over 3 years of experience in building scalable, maintainable, and high-performance web applications. Proficient in JavaScript and TypeScript, with deep expertise in React.js, Next.js, and Node.js, as well as professional experience in React Native and Python.`,
    description2: `Skilled in collaborating within agile, cross-functional environments, delivering robust software solutions through clean architecture, component-driven design, and automated testing. Familiar with databases such as RealmDB and MongoDB, developing both web and mobile applications. Seeking to deliver high-quality solutions and continue growing professionally within software development.`,
    skillsTitle: 'What I bring to the table:',
    skills: [
      'Full-stack development with React.js and Next.js',
      'Progressive Web App expertise',
      'Database design and optimization',
      'UI/UX design collaboration',
      'API development and integration'
    ],
    experience: `With 3+ years of experience in web development, I've helped
                businesses of all sizes establish their online presence and
                streamline their operations.`,
    experiences: [
      { number: '3+', label: 'Years Experience' },
      { number: '12+', label: 'Projects Completed' },
      { number: '5+', label: 'Happy Clients' },
      { number: '8+', label: 'Technologies' }
    ]
  },
  skills: {
    title1: 'Technical',
    title2: 'Skills',
    tag: 'My Expertise',
    description: `My technology stack is carefully chosen to deliver
                high-performance, scalable, and maintainable applications.`
  },
  projects: {
    title1: 'Featured',
    title2: 'Projects',
    tag: 'My Work',
    description: `A showcase of my recent work, demonstrating my skills and
                expertise in web development.`,
    projects: [
      {
        title: 'IKONE Global Platform',
        description: `Assisted in the redevelopment and refactoring of a Progressive Web App (PWA) built with Vue.js, focusing on improving component modularity, state management efficiency, and build performance. Implemented modern Vue patterns, optimized API integrations, and enhanced the overall maintainability of the codebase.`,
        tags: ['Vue.js', 'Typescript', 'AWS', 'Postman'],
        image:
          'https://i.ibb.co/gFRrQ082/Captura-de-tela-2025-11-12-114613.png',
        link: 'https://ikone.global/'
      },
      {
        title: 'CSA Dashboard',
        description:
          'Contributed to the development of a React.js dashboard for monitoring strategic KPIs using data from government APIs.',
        tags: ['React.js', 'Axios', 'MaterialUI', 'MongoDB'],
        image:
          'https://i.ibb.co/wN0x75X4/Captura-de-tela-2025-11-12-115528.png',
        link: 'https://youtu.be/P1R_4I7JtnY'
      },
      {
        title: 'Portfolio PWA',
        description:
          'Progressive Web App built with Next.js for optimal performance, featuring offline capabilities and home screen installation.',
        tags: ['Next.js', 'PWA', 'React'],
        image: 'https://i.ibb.co/whg1xGnx/Captura-de-tela-2025-11-12-120308.png'
      }
    ],
    viewAllButton: 'View All Projects'
  },
  testimonials: {
    title1: 'What People',
    title2: 'Say',
    tag: 'Client Feedback',
    description: `Don't just take my word for it. Here's what people have to say about working with me.`,
    testimonials: [
      {
        name: 'Anderson Lima',
        role: 'CEO, Embarcação Digital',
        content: `Jullio developed an internal system for classifying, managing, and automatically routing documents, files, and industrial blueprints. His work significantly improved data accessibility and organization across multiple departments.`,
        image: 'https://i.ibb.co/DHch2GbR/Anderson-Ferreira.jpg'
      },
      {
        name: 'Miguel Angelo',
        role: 'Senior Full-Stack Developer',
        content: `Jullio is a highly reliable and skilled developer. He consistently delivers quality work, communicates clearly, and brings strong problem-solving skills to every project. A great teammate and someone I’d gladly work with again.`,
        image: 'https://i.ibb.co/yBWBh755/Miguel-Angelo.jpg'
      },
      {
        name: 'Tullio Ponzi',
        role: 'CEO, IKONE Global',
        content: `Jullio's technical expertise combined with his understanding of design principles resulted in a website that not only looks great but performs exceptionally well.`,
        image: 'https://i.ibb.co/Kjn6vGMc/img-8723.jpg'
      }
    ]
  },
  contact: {
    title1: `Let's Build Something`,
    title2: 'Amazing',
    title3: 'Together',
    tag: 'Get in Touch',
    description: `Have a project in mind? Let's discuss how I can help bring
                  your ideas to life. I'm currently available for freelance
                  work.`,
    email: 'julliofelippe.contato@gmail.com'
  },
  resume: {
    downloadButton: 'Download/Print Resume',
    backButton: 'Back to Portfolio',
    professionalSumary: {
      title: 'Professional Summary',
      content: `Mid-level Full Stack Developer with over 3 years of experience in building scalable, maintainable, and high-performance web applications. Proficient in JavaScript and TypeScript, with deep knowledge of React.js, Next.js, and Node.js, as well as professional experience with React Native and Python. Skilled in collaborating within agile and cross-functional environments, delivering robust software solutions through clean architecture, component-driven design, and automated testing. Familiar with databases such as RealmDB and MongoDB, developing both web and mobile applications. Focused on delivering high-quality solutions and continuously growing professionally within software development.`
    },
    technicalSkills: {
      title: 'Technical Skills',
      skills: {
        frontend: `React.js, Vue.js, Next.js, TypeScript, Tailwind CSS, Styled Components, Material UI, Redux, GraphQL, Vite`,
        backend: `FastAPI, Node.js, NestJS, Express, Python, Swagger`,
        databases: `PostgreSQL, MongoDB, RealmDB`,
        testing: `Jest, React Testing Library`,
        tools: `Github Actions, Gitlab, Jira, Bitbucket, Docker`
      }
    },
    professionalExperience: {
      title: 'Professional Experience',
      experiences: {
        experience1: {
          company: 'Embarcação Digital',
          role: 'Full Stack Developer',
          period: 'Aug 2024 – Jul 2025',
          responsibilities: [
            'Developed an internal system focused on classifying, managing, and automatically routing documents, files, and industrial blueprints, improving data access across sectors.',
            'Contributed to the creation of a corporate social network with posts, comments and real-time notifications to enhance internal communication and team engagement.',
            'Implemented responsive and accessible interfaces using Next.js, TypeScript and Material UI, ensuring a scalable and consistent front-end architecture.',
            'Used MongoDB for data persistence and Postman for API testing, ensuring a stable and efficient development workflow.',
            'Managed CI/CD pipelines using GitHub Actions, GitLab and Jenkins with automated build, lint and deploy flows for production and staging environments.'
          ]
        },

        experience2: {
          company: 'Freelancer',
          role: 'Full Stack Developer',
          period: 'Nov 2023 – Jul 2024',
          responsibilities: [
            'Developed on-demand full-stack projects for companies in different sectors using React.js and TypeScript to build modern and scalable web interfaces.',
            'Built a logistics mobile app using React Native, automating the generation of forms, reports and field-use documents, improving operational efficiency.',
            'Implemented dynamic forms and native device integrations such as camera and geolocation, leveraging React Hooks for optimized state management.',
            'Structured the local database using RealmDB, ensuring reliable offline storage and synchronized data updates.',
            'Collaborated on defining data structures and workflows focused on usability and productivity using React.js, TypeScript and RealmDB.'
          ]
        },

        experience3: {
          company: 'Ikone Global',
          role: 'Front End Developer',
          period: 'Mar 2022 – Oct 2023',
          responsibilities: [
            'Participated in the development of a React.js dashboard for monitoring strategic KPIs based on government API data.',
            'Implemented new features and proposed usability and visual improvements using JavaScript, TypeScript and React Hooks.',
            'Collaborated on the redesign of the company’s visual identity, contributing to a modern and consistent design language.',
            'Developed a complete Design System focused on component reuse, visual consistency and scalability.',
            'Integrated React Query for optimized data management and used Jest to build automated tests ensuring code quality and stability.'
          ]
        }
      }
    },
    projects: {
      title: 'Projects & Achievements',
      projects: [
        {
          title: 'Company Website',
          tecnologies:
            'Developed using Vue.js, Tailwind, HTML, CSS & JavaScript.',
          projectName: 'IKONE.global',
          link: 'https://ikone.global/'
        }
      ]
    },
    education: {
      title: `Education`,
      education: [
        {
          local: 'Universidade Federal Rural de Pernambuco',
          course: `Bachelor's degree in information systems`,
          period: 'Aug 2024 - Aug 2028'
        },
        {
          local: 'ETEC',
          course: 'Systems Development Technician',
          period: 'Jan 2019 - Jan 2022'
        }
      ]
    },
    softSkills: {
      title: 'Soft Skills',
      skillsList: [
        '• Self-Motivated',
        '• Effective Communication',
        '• Time Management',
        '• Critical Thinking',
        '• Teamwork & Adaptability'
      ]
    },
    languages: {
      title: 'Languages',
      languagesList: ['• Portuguese (Native)', '• English (Advanced)']
    },
    references: {
      title: 'References',
      content: 'Available upon request'
    }
  }
};
