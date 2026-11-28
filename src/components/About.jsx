// src/components/About.jsx
import React from 'react';

const About = () => {
  return (
    <section className="container about" id="about">
      <div className="main-title">
        <h2>
          About <span>me</span>
          <span className="bg-text">my stats</span>
        </h2>
      </div>

      <div className="about-container">
        <div className="left-about">
          <h4>Information About me</h4>
          <p>
            Aspiring Full-Stack Developer and Cybersecurity Enthusiast with hands-on experience in building
            secure, scalable web applications. Skilled in backend development, modern frameworks, and security
            tools. Proven leadership experience through internship projects, strong problem-solving abilities,
            and a passion for ethical hacking and innovative technology solutions.
          </p>

          <div className="about-achievements">
            <h4>Achievements</h4>
            <ul>
              <li>Secured 1st Prize in Science Exhibition during high school (Grades 8, 9, and 10).</li>
              <li>Participated in (National Level India Skills Competition).</li>
            </ul>
          </div>
        </div>

        <div className="right-about">
          {[
            { number: '7+', label: 'Projects Built' },
            { number: '2+', label: 'Years of Learning' },
            { number: '4', label: 'Core Skill Areas' },
            { number: '1st', label: 'Science Exhibition' }
          ].map((item, index) => (
            <div className="about-item" key={index}>
              <div className="abt-text">
                <p className="large-text">{item.number}</p>
                <p className="small-text">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h4 className="stat-title">My Certificates</h4>
      <div className="certificates-grid">
        {[
          {
            title: 'Generative AI Mastery Workshop',
            provider: 'OpenAI Academy / NxtWave',
            year: '2025',
            img: '/cert/openai.png'
          },
          {
            title: 'Innovation & Design Thinking',
            provider: 'IBM',
            year: '2024',
            img: '/cert/ibm.png'
          },
          {
            title: 'Cybersecurity Analyst Job Simulation',
            provider: 'Tata (Forage)',
            year: '2025',
            img: '/cert/cyber.jpeg'
          },
          {
            title: 'Python Programming Certification',
            provider: 'Infosys Springboard',
            year: '2025',
            img: '/cert/react.png'
          },
          {
            title: 'Java Programming Certification',
            provider: 'Infosys Springboard',
            year: '2025',
            img: '/cert/js.png'
          },
          {
            title: 'HTML5',
            provider: 'Infosys',
            year: '2025',
            img: '/cert/html.png'
          }
        ].map((cert, index) => (
          <div className="certificate-card" key={index}>
            <img src={cert.img} alt={cert.title} />
            <div className="certificate-overlay">
              <h5>{cert.title}</h5>
              <p>{cert.provider}</p>
              <p>{cert.year}</p>
            </div>
          </div>
        ))}
      </div>

      <h4 className="stat-title">My Education</h4>
      <div className="timeline">
        {[
          {
            year: '2023 - 2025',
            degree: 'Diploma in Computer Science & Engineering',
            school: 'GPT Mudhol'
          },
          {
            year: '2022',
            degree: '10th Grade',
            school: 'MAM School, Terdal'
          },
                    {
            year: '2026 - 2029',
            degree: 'computer science engineering (cybersecurity)/BE',
            school: 'VTU Constituent Engineering College, Gokak'
          }
        ].map((edu, index) => (
          <div className="timeline-item" key={index}>
            <div className="tl-icon">
              <i className="fas fa-user-graduate"></i>
            </div>
            <p className="tl-duration">{edu.year}</p>
            <p><strong>{edu.degree}</strong></p>
            <p>{edu.school}</p>
          </div>
        ))}
      </div>

      <h4 className="stat-title">My Timeline</h4>
      <div className="timeline">
        {[
          {
            date: '2026 - present',
            title: 'engineering student ',
            place: 'VTU Constituent Engineering College, Gokak',
            about: 'Pursuing a Bachelor of Engineering in Computer Science with a focus on cybersecurity, aiming to deepen knowledge in secure software development, network security, and ethical hacking.'
          },
          {
            date: '2025 - 2026',
            title: 'Full-Stack Developer & Cybersecurity Enthusiast',
            place: 'Independent Projects',
            about: 'Building secure, scalable applications and continuing hands-on experimentation in systems engineering, AI, and distributed architectures.'
          },
          {
            date: '2024 - 2025',
            title: 'Backend Developer & Team Leader (Intern)',
            place: 'BITS Pvt Ltd, Belagavi',
            about: 'Led a development team, delivered multiple projects, designed backend architecture, managed database integration, and applied secure coding practices.'
          },
          {
            date: '2023 - 2025',
            title: 'Diploma in Computer Science & Engineering',
            place: 'GPT Mudhol',
            about: 'Focused on programming fundamentals, web development, networking, and software engineering concepts.'
          }
        ].map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="tl-icon">
              <i className="fas fa-briefcase"></i>
            </div>
            <p className="tl-duration">{item.date}</p>
            <h5>{item.title}<span> - {item.place}</span></h5>
            <p>{item.about}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
