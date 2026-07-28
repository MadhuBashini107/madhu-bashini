import { personal } from '../data/resume-data.js';

function Hero() {
  const codeSnippet = `> const engineer = {
  domain: 'Electronics',
  specialty: 'Silicon Design',
  passion: 'RL Environments'
}`;

  const getIcon = (name) => {
    switch(name) {
      case 'github': return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a62.86,62.86,0,0,0,22.59,48.62,88.4,88.4,0,0,0,32.41,19V208a8,8,0,0,0,16,0V179.56a88.4,88.4,0,0,0,32.41-19A62.86,62.86,0,0,0,184,112v-8A58.14,58.14,0,0,0,208.31,75.68Z"></path></svg>
      );
      case 'linkedin': return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm-16,8H56a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H200a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"></path></svg>
      );
      default: return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM224,192H32V74.19l90.59,83.13a15.86,15.86,0,0,0,20.82,0L234,74.19V192Z"></path></svg>
      );
    }
  }

  const socials = [
    { name: 'github', url: personal.github },
    { name: 'linkedin', url: personal.linkedin },
    { name: 'email', url: `mailto:${personal.email}` },
    { name: 'huggingface', url: personal.huggingface }
  ];

  return (
    <section className="hero" id="hero">
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge">HEY, I'M {personal.name.split(' ')[0]} ✌️</div>
          <h1 className="hero__name">
            HARDWARE &amp;
            <br />
            AI ENGINEER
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
             <img src="/e39039ed0bae10eb5bc01f8c93a001e1.jpg" alt="Profile" className="hero__image-placeholder" style={{ objectFit: 'cover', width: '100%', height: '100%' }} onError={(e) => { e.target.src = 'https://placehold.co/400x533/FF90E8/000000?text=Profile'; }} />
             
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
