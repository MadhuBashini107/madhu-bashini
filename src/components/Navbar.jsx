import { useState, useEffect } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <a href="#" className="navbar__name">&lt;/&gt; MADHU DEV</a>
      </div>

      <button className="navbar__menu-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'CLOSE' : 'MENU'}
      </button>

      <div className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
        <a href="#skills" className="navbar__link" onClick={closeMenu}>SKILLS</a>
        <a href="#projects" className="navbar__link" onClick={closeMenu}>PROJECTS</a>
        <a href="#experience" className="navbar__link" onClick={closeMenu}>EXPERIENCE</a>
        <a href="#about" className="navbar__link" onClick={closeMenu}>ABOUT</a>
      </div>

      <div className="navbar__contact">
        <a href="#contact" className="navbar__cta" onClick={closeMenu}>CONTACT ME →</a>
      </div>
    </nav>
  );
}

export default Navbar;
