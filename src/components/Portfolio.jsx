import React, { useState } from 'react';

const projects = [
  {
    title: 'RweezyOS',
    tech: 'Linux, C, BusyBox, Bash, QEMU',
    role: 'Systems Developer',
    summary:
      'Developed a minimal Linux distribution with a custom kernel interface, an initramfs boot flow, and DHCP networking for QEMU.',
    image: 'img/rweezyos.png',
    github: 'https://github.com/RihanMujawar/rweezyos',
    description:
      'Automated the kernel and root filesystem build pipeline, then documented image creation, boot configuration, and the /proc/rweezy interface.'
  },
  {
    title: 'Transformer Training Study',
    image: 'img/llm-from-scrach.png',
    tech: 'Python, PyTorch, Tokenization',
    role: 'Machine Learning Study',
    summary:
      'Studied a reference implementation of a decoder-only Transformer, covering tokenization, pretraining, text generation, and evaluation.',
    github: 'https://github.com/RihanMujawar/train-llm-from-scratch',
    description:
      'A working fork used to examine the training pipeline and the practical details of building and evaluating a small language model.'
  },
  {
    title: 'Rweezy',
    image: 'img/rweezy.png',
    tech: 'React 19, TypeScript, Kotlin, Node.js, PostgreSQL, Prisma, Socket.io',
    role: 'Full-Stack Developer',
    summary:
      'Built a multi-service delivery platform with role-based access, real-time order updates, location search, and separate customer and rider workflows.',
    github: 'https://github.com/RihanMujawar/rweezy',
    description:
      'Coordinated the React web client, native Android app, and Node.js backend around a shared PostgreSQL schema with containerised deployment.'
  },
  {
    title: 'Encrypted Messaging App',
    image: 'img/e2ee.png',
    tech: 'React, Node.js, Express, MongoDB, Socket.io',
    role: 'Full-Stack Developer',
    summary:
      'Implemented end-to-end encrypted messaging using X3DH key exchange, the Double Ratchet protocol, AES-256-GCM, and HMAC-SHA256.',
    github: 'https://github.com/RihanMujawar/e2ee',
    description:
      'Includes client-side key storage in IndexedDB, real-time message delivery, and MongoDB records for users, sessions, and encrypted messages.'
  },
  {
    title: 'Gemini Chat Interface',
    image: 'img/port3.png',
    tech: 'React, Gemini API',
    role: 'Front-End Developer',
    summary:
      'Built a responsive chat interface that sends user messages to the Gemini API and presents responses in a conversation view.',
    github: 'https://github.com/RihanMujawar/AI007/',
    description:
      'A focused API integration exercise covering request handling, loading states, and conversation state management.'
  },
  {
    title: 'Linux Voice Assistant',
    image: 'img/port4.png',
    tech: 'Python, Gemini API, Linux',
    role: 'Developer',
    summary:
      'Built a Linux-compatible voice assistant for application control, web search, system commands, and Gemini-based question answering.',
    github: 'https://github.com/RihanMujawar/personal-AI-assistant',
    description:
      'Supports wake-word activation, text-to-speech responses, command history, and PDF export of responses.'
  },
  {
    title: 'Portfolio Website',
    image: 'img/portfolio.png',
    tech: 'React, CSS, Netlify',
    role: 'Developer',
    summary:
      'Designed and deployed a responsive portfolio site presenting project work, certifications, education, and contact details.',
    github: 'https://github.com/RihanMujawar/my-portfolio/tree/main',
    live: 'https://rehan07.netlify.app/',
    description:
      'Includes section navigation, theme switching, and accessible project card interactions across desktop and mobile layouts.'
  }
];

const Portfolio = () => {
  const [activeProject, setActiveProject] = useState(null);

  const handleProjectToggle = (index) => {
    setActiveProject((current) => (current === index ? null : index));
  };

  return (
    <section className="container" id="portfolio">
      <div className="main-title">
        <h2>
          Selected <span>Projects</span>
          <span className="bg-text">Work</span>
        </h2>
      </div>
      <p className="port-text">
        A selection of work in full-stack development, systems engineering, applied security, and machine
        learning. Each entry links to its source repository.
      </p>
      <div className="portfolios">
        {projects.map((project, index) => (
          <article className={`portfolio-item ${activeProject === index ? 'active' : ''}`} key={index}>
            <div
              className="image"
              onClick={() => handleProjectToggle(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleProjectToggle(index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={activeProject === index}
              aria-label={`Show details for ${project.title}`}
            >
              <img src={project.image} alt={project.title} />
              <div className="hover-items">
                <h3>{project.title}</h3>
                <div className="project-details">
                  <p className="tech-stack"><i className="fas fa-code"></i> {project.tech}</p>
                  <p className="role"><i className="fas fa-user-tie"></i> {project.role}</p>
                  <p className="summary"><i className="fas fa-info-circle"></i> {project.summary}</p>
                </div>
                <div className="icons">
                  {project.github && (
                    <a
                      href={project.github}
                      className="icon"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source on GitHub`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <i className="fab fa-github"></i>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      className="icon"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} live site`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <p className="project-description">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
