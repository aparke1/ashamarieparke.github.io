// nav items, stats, skills, experience, and projects data for easy updates and
//  mapping in the UI
const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
];

const stats = [
  { value: '1', label: 'featured internship' },
  { value: '5', label: 'portfolio projects' },
  { value: '6+', label: 'core toolsets' },
];

const skills = [
  { name: 'React', icon: 'fa-brands fa-react', color: '#61dafb' },
  { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#e34c26' },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#2965f1' },
  { name: 'JavaScript', icon: 'fa-brands fa-js-square', color: '#f7df1e' },
  { name: 'Python', icon: 'fa-brands fa-python', color: '#3776ab' },
  { name: 'C++', icon: 'fa-solid fa-code', color: '#00599c' },
  { name: 'Java', icon: 'fa-brands fa-java', color: '#007396' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f05032' },
  { name: 'GitHub', icon: 'fa-brands fa-github', color: '#181717' },
  { name: 'NumPy', icon: 'fa-solid fa-calculator', color: '#013243' },
  { name: 'Firebase', icon: 'fa-solid fa-database', color: '#2965f1' },
  { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#563d7c' },
  { name: 'Node.js', icon: 'fa-brands fa-node-js', color: '#339933' },
  { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', color: '#38b2ac' },
  { name: 'Supabase', icon: 'fa-solid fa-cloud', color: '#3ecf8e' },
  {name: 'Pandas', icon: 'fa-solid fa-table', color: '#150458' },
  {name: "LLM Integration", icon: 'fa-solid fa-robot', color: '#ff9900' },
  {name: "CrewAI", icon: 'fa-solid fa-people-group', color: '#0077b6' },
  {name: 'Tensorflow', icon: 'fa-solid fa-brain', color: '#ff6f00' },
  {name: 'PyTorch', icon: 'fa-solid fa-fire', color: '#ee4c2c' },
  {name: 'Product Design', icon: 'fa-solid fa-pencil-ruler', color: '#0d3b66' },
  {name: 'Agile Methodologies', icon: 'fa-solid fa-rotate', color: '#f4a261' },
  {name: 'UI/UX Principles', icon: 'fa-solid fa-object-group', color: '#2a9d8f' },
  {name: 'Figma', icon: 'fa-brands fa-figma', color: '#f24e1e' },
  {name: 'Product Management', icon: 'fa-solid fa-clipboard-list', color: '#264653' },
  {name: 'Data Analysis', icon: 'fa-brands fa-chart-bar', color: '#f05138' },
  {name: 'SQL', icon: 'fa-solid fa-database', color: '#f29111' }
];

const experience = [
  {
    type: 'Internship',
    badge: '⚙️',
    company: 'Xai Robotics',
    title: 'Technical and Educational Innovation / Software Engineering Intern',
    date: 'May 2025 - June 2025',
    location: 'Coral Springs, FL',
    bullets: [
      'Installed and configured an open-source tool across internal systems, improving setup consistency and onboarding clarity.',
      'Assisted with debugging embedded C++ for microcontroller-based systems and supported prototype development.',
      'Helped senior engineers and supported 5+ students during engineering summer camps by troubleshooting code and explaining concepts.',
    ],
  },
  {
    type: 'Leadership & Academic',
    badge: '👩‍🏫',
    company: 'FAU Engineering and Computer Science',
    title: 'Project Manager, Frontend Lead',
    date: 'September 2025 - May 2026',
    location: 'Boca Raton, FL',
    bullets: [
      'Co-led a 5 person cross-functional team through the full product lifecycle, from requirements gathering to a live demo, delivering an automated data cleaning tool designed for business use cases.',
      'Built a responsive frontend in React and Tailwind CSS, enabling users to upload, preview, and configure data cleaning workflows, including automated missing value detection and handling.',
      'Managed task tracking and sprint coordination via Microsoft Teams, ensuring all milestones were met and the project was delivered on time to showcase to industry judges.',
    ],
  },
   {
    type: 'Externship',
    badge: '💻',
    company: 'Extern',
    title: 'PwC Nonprofit AI Consulting Extern',
    date: 'June 2026 - August 2026',
    location: 'Remote',
    bullets: [
      'Applied Python, exploratory data analysis, and AI-assisted review to support analysis of multi-source youth justice facility data.',
      'Used AI tools to strengthen data interpretation by identifying gaps, checking assumptions, and refining research questions.',
      'Received mentorship from PwC professionals and learned about the consulting process, including client communication and deliverable preparation.',
    ],
  }
];

const projects = [
  {
    icon: 'fa-credit-card',
    title: 'Budget Tracker',
    description:
      'A simple, fully functional budget tracking website built with vanilla HTML, CSS, and JavaScript.',
    stack: 'HTML5, CSS3, JavaScript',
    links: [
      { label: 'GitHub', href: 'https://github.com/aparke1/budget-tracker' },
      { label: 'Web App Link', href: 'https://budget-tracker-new.netlify.app/' },
    ],
  },
  {
    icon: 'fa-leaf',
    title: 'EcoAgent',
    description:
      'A GenAI-powered sustainability advisor that gives personalized, actionable recommendations for individuals and organizations.',
    stack: 'Python, CrewAI, GPT-4, React, Tailwind CSS, Supabase, LLM Integration, Product Design',
    links: [
      { label: 'GitHub', href: 'https://github.com/aparke1/EcoAgent' },
      {
        label: 'Github for Version 2.0',
        href: 'https://github.com/aparke1/ecoagent-v2',
      },
      {
        label: 'Link',
        href: 'https://ecoagent.netlify.app',
      },
    ],
  },
  {
    icon: 'fa-utensils',
    title: 'RecipePal App',
    description:
      'An iOS app that helps users search recipes from ingredients at home and save favorites with a heart icon.',
    stack: 'Swift, SwiftUI, Spoonacular API',
    links: [
      { label: 'GitHub', href: 'https://github.com/aparke1/RecipePal' },
      { label: 'GIF Demo', href: 'https://github.com/aparke1/RecipePal/blob/main/DemoGIF.gif' },
    ],
  },
  {
    icon: 'fa-users',
    title: 'Avatar CrewBook',
    description:
      'A full-stack web application for crew members based on the tv show Avatar: The Last Airbender, built with React and Supabase.',
    stack: 'React, Supabase',
    links: [
      { label: 'GitHub', href: 'https://github.com/aparke1/avatar-crewbook' },
      { label: 'Web App Link', href: 'https://avatar-crew-book.netlify.app/create' },
    ]

  },

  
  {
    icon: 'fa-file-alt',
    title: 'Readme Generator for GitHub',
    description:
      'A CLI tool that helps developers create README templates for showcasing project details quickly.',
    stack: 'JavaScript, Node.js, CLI',
    links: [{ label: 'GitHub', href: 'https://github.com/aparke1/readme-generator' }],
  },
  {
    icon: 'fa-gamepad',
    title: 'Word Guessing Game',
    description:
      'A simple guessing game where the user has seven attempts to find the word hidden in the word file.',
    stack: 'Python',
    links: [{ label: 'GitHub', href: 'https://github.com/aparke1/word-guessing-game' }],
  },
  {
    icon: 'fa-hand-rock',
    title: 'Rock Paper Scissors',
    description:
      'A classic rock-paper-scissors game played against a computer opponent that makes random choices.',
    stack: 'Python',
    links: [{ label: 'GitHub', href: 'https://github.com/aparke1/RPSgame' }],
  },
  {
    icon: 'fa-laptop-code',
    title: 'Portfolio Website',
    description: 'The site you are looking at now, rebuilt as a React experience with a more polished presentation layer.',
    stack: 'React, HTML5, CSS3, JavaScript',
    links: [{ label: 'GitHub', href: 'https://github.com/aparke1/ashamarieparke.github.io' }],
  },
];

// reusable section title component for consistency and easy updates across sections
function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-copy">{description}</p> : null}
    </div>
  );
}

function App() {
  const [isDark, setIsDark] = React.useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);
  return (
    <div className="page-shell">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <header className="topbar">
        <div className="brand-mark">AP</div>
        <nav className="nav-chips" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark/light mode">
            <i className={isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill'} />
          </button>
        </nav>
      </header>
{/* Main content area with hero section, stats, about, education, experience, skills,
 projects, and contact CTA sections. Each section uses the SectionTitle component 
 for consistent styling and structure. The hero section includes a portrait 
 and contact links, while the projects section maps over the projects array to 
 display project cards with links. */}
      <main className="layout">
        <section className="hero">
          <div className="hero-copy reveal">
            <p className="eyebrow">Recent CS graduate and AI Grad student at Florida Atlantic University</p>
            <h1>Building polished products with software, AI, and a sharp eye for detail.</h1>
            <p className="hero-text">
              I like turning ideas into clean, useful interfaces and practical systems. I have experience with React, HTML,
              CSS, JavaScript, Python, Java, and C++, and I am looking for summer internship opportunities where I can
              contribute and keep learning.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View projects
              </a>
              <a className="button button-secondary" href="mailto:ashamarie.parke@gmail.com">
                Contact me
              </a>
            </div>

            <div className="contact-row" aria-label="Contact links">
              <a href="mailto:ashamarie.parke@gmail.com" target="_blank" rel="noreferrer" aria-label="Email">
                <i className="bi bi-envelope" />
              </a>
              <a href="https://www.linkedin.com/in/ashamarieparke/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="bi bi-linkedin" />
              </a>
              <a href="https://github.com/aparke1" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="bi bi-github" />
              </a>
            </div>
          </div>

          <aside className="hero-panel reveal">
            <div className="portrait-card">
              <img
                src="profile.jpeg"
                alt="Professional portrait of Ashamarie Parke"
                className="bio-pic"
              />
              <div className="portrait-meta">
                <p className="portrait-name">Ashamarie Parke</p>
                <p className="portrait-role">User-Centered Product-minded Builder</p>
              </div>
            </div>

            <div className="highlight-card">
              <p className="highlight-label">Current focus</p>
              <p>
                Deepening my AI skills and building projects that feel polished, useful, and easy to understand.
              </p>
            </div>
          </aside>
        </section>
      {/* Stats section that maps over the stats array to display key highlights 
      in a grid layout. Each stat card has a reveal animation with a staggered delay
       for a dynamic entrance effect. */}
        <section className="stats-grid">
          {stats.map((stat, index) => (
            <article key={stat.label} className="stat-card reveal" style={{ animationDelay: `${index * 90}ms` }}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </section>

        {/* About section with a brief introduction and overview of interests and experience.*/}
        <section id="about" className="info-card reveal">
          <SectionTitle eyebrow="About" title="A quick snapshot" />
          <p>
            I'm a recent Computer Science graduate and an AI graduate student at Florida Atlantic University. I enjoy exploring software engineering, product management, and AI/ML. I have built a recipe-finding app
            in Swift, multiple web applications, and several projects that
            helped me grow my fundamentals across different languages and workflows.
          </p>
        </section>
        {/* Education section that highlights the current degree program and expected graduation date.
         It features a timeline item with an icon and uses the SectionTitle component for styling. */}
        <section id="education" className="info-card reveal">
          <SectionTitle eyebrow="Education" title="Florida Atlantic University" />
          <div className="timeline-item">
            <div className="timeline-badge">
              <i className="fa-solid fa-graduation-cap" />
            </div>
            <div>
              <h3>Master of Science in Artificial Intelligence </h3>
              <p>Expected December 2027</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-badge">
              <i className="fa-solid fa-graduation-cap" />
            </div>
            <div>
              <h3>Bachelor of Science in Computer Science</h3>
              <p> December 2026</p>
            </div>
          </div>
        </section>
        {/* Experience section with a visual timeline component. Maps over experience array 
        to display chronological progression with badges, alternating cards, and a vertical connector. */}
        <section id="experience" className="info-card reveal">
          <SectionTitle eyebrow="Experience" title="Growth & progression" />
          <div className="timeline-container">
            {experience.slice().reverse().map((job, index) => (
              <article key={`${job.company}-${job.title}`} className={`timeline-entry ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-badge-wrapper">
                  <div className="timeline-badge">{job.badge}</div>
                </div>
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-type">{job.type}</span>
                    <span className="timeline-date">{job.date}</span>
                  </div>
                  <p className="experience-company">{job.company}</p>
                  <h3>{job.title}</h3>
                  {job.location && <p className="timeline-location">📍 {job.location}</p>}
                  <ul className="timeline-bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        {/* Skills section that maps over the skills array to display a 
        grid of skill pills. Each pill includes an icon and the skill name, 
        with the icon colored according to the specified color in the data.  */}
        <section id="skills" className="info-card reveal">
          <SectionTitle eyebrow="Skills" title="Tools I use" />
          <div className="skill-grid">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-pill">
                <i className={skill.icon} style={{ color: skill.color }} />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </section>
          {/* Projects section that maps over the projects array to display a grid of
           project cards. Each card includes an icon, title, description, tech stack,
            and links to GitHub or live demos. */}
        <section id="projects" className="info-card reveal">
          <SectionTitle
            eyebrow="Projects"
            title="Selected work"
            description="These are the pieces that best show how I combine engineering, design, and practical problem solving."
          />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article key={project.title} className="project-card" style={{ animationDelay: `${index * 80}ms` }}>
                <div className="project-icon">
                  <i className={`fas ${project.icon}`} />
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="tech-stack">{project.stack}</p>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        {/* Contact CTA section that encourages visitors to get in touch. It includes a heading, 
        a brief message, and a prominent button that opens the user's email client to send an email.*/}
        <section className="contact-cta reveal">
          <h2>Like what you see?</h2>
          <p>I'm always excited to connect with fellow builders, potential mentors, and anyone interested in chatting about software, AI, or product design!</p>
          <a className="button button-primary" href="mailto:ashamarie.parke@gmail.com">
            Get in Touch
          </a>
        </section>
        {/* Footer section with a simple copyright notice. */}
      <section className="footer">
        <p>&copy; {new Date().getFullYear()} Ashamarie Parke. All rights reserved.</p>
      </section>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

