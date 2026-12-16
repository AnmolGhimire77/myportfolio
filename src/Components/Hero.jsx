
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="welcome">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Anmol</span>
        </h1>

        <h2>Frontend Developer</h2>

        <p className="description">
          I build modern and responsive websites
          using React.js and JavaScript.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
