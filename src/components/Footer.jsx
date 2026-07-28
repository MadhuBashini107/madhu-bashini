import { personal } from '../data/resume-data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span className="footer__text">© 2026 {personal.name} · BUILT WITH REACT + VERILOG MINDSET</span>
        <div className="footer__links">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="footer__link">GITHUB</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="footer__link">LINKEDIN</a>
          <a href={personal.huggingface} target="_blank" rel="noopener noreferrer" className="footer__link">HF</a>
        </div>
      </div>
    </footer>
  );
}
