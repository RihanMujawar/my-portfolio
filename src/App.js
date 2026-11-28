import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import './App.css';
import Navbar from './components/Navbar';
import ThemeToggle from './components/ThemeToggle';
import MobileJoystick from './components/MobileJoystick';

const SECTION_IDS = ['home', 'about', 'portfolio', 'contact'];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const transitionTimer = useRef(null);
  const currentIndex = SECTION_IDS.indexOf(activeSection);

  const navigateToSection = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (activeSection === id) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        return;
      }

      setActiveSection(id);

      const sections = document.querySelectorAll('.container');
      const outgoing = document.querySelector('.container.active');

      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      sections.forEach((section) => section.classList.remove('is-leaving'));

      if (outgoing) {
        outgoing.classList.remove('active');
        outgoing.classList.add('is-leaving');
      }

      target.classList.add('active');

      window.clearTimeout(transitionTimer.current);
      transitionTimer.current = window.setTimeout(() => {
        sections.forEach((section) => section.classList.remove('is-leaving'));
        transitionTimer.current = null;
      }, 240);
    },
    [activeSection]
  );

  const goToRelativeSection = useCallback(
    (offset) => {
      const nextIndex = Math.min(Math.max(currentIndex + offset, 0), SECTION_IDS.length - 1);
      navigateToSection(SECTION_IDS[nextIndex]);
    },
    [currentIndex, navigateToSection]
  );

  const scrollVertically = useCallback((direction) => {
    window.scrollBy({
      top: direction * Math.round(window.innerHeight * 0.75),
      behavior: 'smooth'
    });
  }, []);

  useEffect(() => () => window.clearTimeout(transitionTimer.current), []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;

      const target = event.target;
      if (target?.closest?.('input, textarea, select, [contenteditable="true"], [role="slider"]')) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === 'arrowright' || key === 'd') {
        event.preventDefault();
        goToRelativeSection(1);
      } else if (key === 'arrowleft' || key === 'a') {
        event.preventDefault();
        goToRelativeSection(-1);
      } else if (key === 'arrowdown' || key === 's') {
        event.preventDefault();
        scrollVertically(1);
      } else if (key === 'arrowup' || key === 'w') {
        event.preventDefault();
        scrollVertically(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToRelativeSection, scrollVertically]);

  return (
    <div className="main-content">
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />
      <ThemeToggle />
      <Header />
      <About />
      <Portfolio />
      <Contact />

      <MobileJoystick
        onPrevious={() => goToRelativeSection(-1)}
        onNext={() => goToRelativeSection(1)}
        onScrollUp={() => scrollVertically(-1)}
        onScrollDown={() => scrollVertically(1)}
      />

      <div className="keyboard-hint" aria-hidden="true">
        <span><kbd>A</kbd><kbd>D</kbd> sections</span>
        <span><kbd>W</kbd><kbd>S</kbd> scroll</span>
      </div>
    </div>
  );
}

export default App;
