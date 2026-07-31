import { personal } from '../data/resume-data.js';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiHuggingface } from 'react-icons/si';

function Hero() {
  const codeSnippet = `module madss (
  parameter Domain = "Electronics",
  parameter Focus  = "VLSI and Machine Learning"
);`;

  const getIcon = (name) => {
    switch(name) {
      case 'github': return <FaGithub size={20} />;
      case 'linkedin': return <FaLinkedin size={20} />;
      case 'email': return <FaEnvelope size={20} />;
      case 'huggingface': return <SiHuggingface size={20} />;
      default: return <FaGithub size={20} />;
    }
  }

  const socials = [
    { name: 'github', url: personal.github },
    { name: 'linkedin', url: personal.linkedin },
    { name: 'email', url: personal.email ? `mailto:${personal.email}` : null },
    { name: 'huggingface', url: personal.huggingface }
  ].filter(social => social.url);

  return (
    <section className="hero" id="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__name">
            MADHU BASHINI
          </h1>
          <p className="hero__tagline">
            I build scalable logic environments and turn ideas into impactful products with clean, efficient code.
          </p>
          
          <div className="hero__actions">
            <a href="#projects" className="hero__cta hero__cta--primary">VIEW MY WORK ↗</a>
            <a href={personal.github} className="hero__cta hero__cta--secondary">DOWNLOAD RESUME ↓</a>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">CONNECT WITH ME</span>
            <div className="hero__socials-links">
              {socials.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="hero__social-icon">
                  {getIcon(social.name)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-wrapper">
             <img src="/hero.jpeg" alt="Profile" className="hero__image-placeholder" style={{ objectFit: 'cover', objectPosition: '75% 10%', width: '100%', height: '100%', filter: 'grayscale(100%) contrast(120%)' }} onError={(e) => { e.target.src = 'https://placehold.co/400x533/FF90E8/000000?text=Profile'; }} />
             
             <div className="hero__code-block">
               <pre><code>{codeSnippet}</code></pre>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
