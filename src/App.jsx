
import { useEffect, useState } from "react";

const expertise = [
  {
    icon: "🎯",
    title: "Career Guidance",
    description:
      "Helping students identify their interests, strengths and the right career path.",
  },
  {
    icon: "🎓",
    title: "Academic Counselling",
    description:
      "Providing academic guidance and helping students make informed educational decisions.",
  },
  {
    icon: "💡",
    title: "Personal Mentoring",
    description:
      "Supporting students with motivation, confidence and personal development.",
  },
  {
    icon: "📚",
    title: "Course Selection",
    description:
      "Guiding students in selecting suitable courses according to their goals.",
  },
];

const services = [
  {
    number: "01",
    title: "Student Counselling",
    description:
      "One-to-one counselling sessions to understand student needs and goals.",
  },
  {
    number: "02",
    title: "Career Planning",
    description:
      "Helping students plan their academic journey and future career.",
  },
  {
    number: "03",
    title: "Admission Guidance",
    description:
      "Guidance and support throughout the admission process.",
  },
  {
    number: "04",
    title: "Student Support",
    description:
      "Continuous support to help students stay focused and confident.",
  },
];

const resources = [
  {
    icon: "📝",
    title: "Career Planning",
    description: "Understand your interests and explore career opportunities.",
  },
  {
    icon: "📖",
    title: "Academic Resources",
    description: "Helpful guidance for academic growth and development.",
  },
  {
    icon: "🚀",
    title: "Student Success",
    description: "Build confidence and take the next step towards your goals.",
  },
];

function Reveal({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const [element, setElement] = useState(null);

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [element]);

  return (
    <div
      ref={setElement}
      className={`reveal ${visible ? "reveal-visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={darkMode ? "portfolio dark-theme" : "portfolio"}>
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-mark">A</span>
          <span>
            AASTHA <small>YADAV</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>




        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {["Home", "About", "Expertise", "Services", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <a href="#contact" className="nav-cta">
            Let's Connect <span>↗</span>
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <Reveal>
              <span className="hero-tag">
                <span className="status-dot"></span>
                ACADEMIC COUNSELLOR
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1>
                Guiding Students.
                <br />
                <span>Building Futures.</span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="hero-description">
                Every student has a unique journey. I help students discover
                their potential, make confident academic decisions and move
                towards a brighter future.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="hero-buttons">
                <a href="#contact" className="primary-btn">
                  Let's Talk <span>↗</span>
                </a>
                <a href="#about" className="secondary-btn">
                  Discover More ↓
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="hero-note">
                <span>✦</span> Helping students turn aspirations into action.
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src="/aastha.jpg"
                  alt="Aastha Yadav - Academic Counsellor"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="image-placeholder">
                  <span>AY</span>
                  <p>Aastha Yadav</p>
                </div>
              </div>

              <div className="floating-card floating-top">
                <span>✦</span>
                Student First
              </div>

              <div className="floating-card floating-bottom">
                <strong>Learn.</strong>
                <strong>Grow.</strong>
                <strong>Succeed.</strong>
              </div>
              <div className="hero-circle"></div>
            </div>
          </Reveal>
        </section>

        {/* ABOUT */}
        <section className="about-section section-container" id="about">
          <Reveal>
            <SectionHeading
              eyebrow="GET TO KNOW ME"
              title="About Me"
              description="A little about my approach to student guidance and counselling."
            />
          </Reveal>

          <div className="about-grid">
            <Reveal>
              <div className="about-highlight">
                <span className="about-quote">“</span>
                <h3>
                  Every student deserves the right guidance to create their own
                  success story.
                </h3>
                <span className="quote-line"></span>
                <p>Aastha Yadav · Academic Counsellor</p>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="about-content">
                <span className="eyebrow">MY APPROACH</span>
                <h3>Empowering students to make confident decisions.</h3>
                <p>
                  I believe that the right guidance can make a meaningful
                  difference in a student's life. My approach focuses on
                  understanding individual goals, identifying opportunities
                  and providing clear academic direction.
                </p>
                <p>
                  My aim is to help every student move forward with clarity,
                  confidence and a positive mindset.
                </p>
                <a href="#contact" className="text-link">
                  Connect with me <span>→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="expertise-section" id="expertise">
          <div className="section-container">
            <Reveal>
              <SectionHeading
                eyebrow="WHAT I DO"
                title="Areas of Expertise"
                description="Supporting students at every step of their educational journey."
              />
            </Reveal>

            <div className="expertise-grid">
              {expertise.map((item, index) => (
                <Reveal key={item.title} delay={index * 120}>
                  <article className="expertise-card">
                    <div className="card-icon">{item.icon}</div>
                    <span className="card-number">
                      0{index + 1} / EXPERTISE
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="card-arrow">↗</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section section-container" id="services">
          <Reveal>
            <SectionHeading
              eyebrow="HOW I CAN HELP"
              title="Counselling Services"
              description="Personalized support designed around every student's needs."
            />
          </Reveal>

          <div className="services-grid">
            {services.map((item, index) => (
              <Reveal key={item.number} delay={index * 120}>
                <article className="service-card">
                  <span className="service-number">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="service-arrow">↗</span>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* STUDENT SUCCESS */}
        <section className="success-section">
          <div className="section-container success-inner">
            <Reveal>
              <span className="eyebrow">THE BIGGER PICTURE</span>
              <h2>
                Your Future Starts
                <br />
                With the <span>Right Guidance.</span>
              </h2>
              <p>
                Take the first step towards your academic and professional
                aspirations. Let's work towards your goals together.
              </p>
              <a href="#contact" className="light-btn">
                Start Your Journey <span>↗</span>
              </a>
            </Reveal>

            <Reveal delay={200}>
              <div className="success-decoration">
                <div className="success-ring ring-one"></div>
                <div className="success-ring ring-two"></div>
                <div className="success-center">✦</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* RESOURCES */}
        <section className="resources-section section-container">
          <Reveal>
            <SectionHeading
              eyebrow="KEEP GROWING"
              title="Explore & Learn"
              description="A few important areas to focus on while building your future."
            />
          </Reveal>

          <div className="resources-grid">
            {resources.map((item, index) => (
              <Reveal key={item.title} delay={index * 120}>
                <article className="resource-card">
                  <span className="resource-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href="#contact" aria-label={`Ask about ${item.title}`}>
                    Learn More ↗
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
     
{/* CONTACT */}
<section className="contact-section section-container" id="contact">
  <Reveal>
    <div className="contact-box">
      <span className="eyebrow">LET'S CONNECT</span>

      <h2>Let's Build Your Future Together.</h2>

      <p>
        Have questions about your academic journey? Get in touch
        and take your next step with confidence.
      </p>

      <div className="contact-details">

        {/* MOBILE */}
        <a
          href="tel:+919876543210"
          className="contact-detail-card"
        >
          <span className="contact-detail-icon">📞</span>
          <div>
            <small>CALL ME</small>
            <strong>+91 7223863011</strong>
          </div>
        </a>

        {/* EMAIL */}
        <a
          href="mailto:aasthayadav214.com"
          className="contact-detail-card"
        >
          <span className="contact-detail-icon">✉️</span>
          <div>
            <small>EMAIL ME</small>
            <strong>aasthayadav214@gmail.com</strong>
          </div>
        </a>

        {/* WHATSAPP */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-detail-card"
        >
          <span className="contact-detail-icon">💬</span>
          <div>
            <small>WHATSAPP</small>
            <strong>Chat with me</strong>
          </div>
        </a>

      </div>

      <div className="contact-buttons">
        <a href="tel:+919876543210" className="primary-btn">
          Contact Me <span>↗</span>
        </a>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          WhatsApp Me ↗
        </a>
      </div>
    </div>
  </Reveal>
</section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-container footer-inner">
          <a href="#home" className="logo footer-logo">
            <span className="logo-mark">A</span>
            <span>
              AASTHA <small>YADAV</small>
            </span>
          </a>
          <p>Guiding Students. Building Futures.</p>
          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Aastha Yadav. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
