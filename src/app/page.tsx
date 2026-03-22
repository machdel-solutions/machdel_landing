import Image from "next/image";

export default function Home() {
  const founders = [
    {
      name: "Antoine Lafrance",
      role: "Co-Founder, Finances",
      bio: "Incoming MS @ MILA",
      photo: "/founders/founder-1.jpg",
    },
    {
      name: "Carl-Éric Lafleur",
      role: "Co-Founder, AI",
      bio: "Incoming MS @ MILA",
      photo: "/founders/founder-2.jpg",
    },
    {
      name: "Maxime Gaudreau",
      role: "Co-Founder, Technology",
      bio: "SWENG @ Polymtl",
      photo: "/founders/founder-3.jpg",
    },
    {
      name: "Hamza Yazough",
      role: "Co-Founder, Product",
      bio: "SWENG @ Polymtl",
      photo: "/founders/founder-4.jpg",
    },
  ];

  return (
    <main className="curated-shell">
      <div className="grain-overlay" aria-hidden="true" />

      <header className="topbar" aria-label="Primary">
        <a className="brand-mark" href="#hero">
          Machdel
        </a>
        <nav className="topnav" aria-label="Sections">
          <a href="#philosophy">Philosophy</a>
          <a href="#founders">Founders</a>
          <a href="#works">Works</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="hero" className="hero-stage" aria-labelledby="hero-title">
        <div className="hero-touch-stage" aria-hidden="true">
          <div className="hero-hand hero-hand-left" />
          <div className="hero-hand hero-hand-right" />
          <span className="hero-touch-pulse" />
        </div>
        <h1 id="hero-title">machdel∇</h1>
        <p className="hero-line">Agentic testing done right</p>
      </section>

      <section
        id="philosophy"
        className="editorial-quote"
        aria-label="Editorial statement"
      >
        <blockquote>
          Intelligent QA agents that understand your application and test it
          like a human would.
        </blockquote>
      </section>

      <section
        id="founders"
        className="founders-block"
        aria-labelledby="founders-title"
      >
        <div className="block-heading">
          <p className="eyebrow">Founders</p>
          <h2 id="founders-title">A collective building calm, rigorous QA</h2>
        </div>
        <div className="founders-grid">
          {founders.map((founder, idx) => (
            <article className="founder-panel" key={founder.name}>
              <Image
                src={founder.photo}
                alt={`Portrait of ${founder.name}`}
                width={380}
                height={460}
                priority={idx === 0}
              />
              <h3 className="founder-name">{founder.name}</h3>
              <p className="role">{founder.role}</p>
              <p className="founder-bio">{founder.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="works" className="works-block" aria-labelledby="works-title">
        <div className="block-heading">
          <p className="eyebrow">Product</p>
          <h2 id="works-title">Qaos</h2>
        </div>

        <div className="works-grid">
          <article className="work-card">
            <div className="work-visual visual-qaos" aria-hidden="true">
              <div className="work-logo">
                <svg
                  width="32"
                  height="33"
                  viewBox="0 0 25 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M0.5 14.5V7.26622C0.5 6.48893 1.34797 6.00881 2.0145 6.40873L5.0145 8.20873C5.3157 8.38945 5.5 8.71496 5.5 9.06622V19.5H10.5H15.5V23.5C15.5 24.0523 15.0523 24.5 14.5 24.5H10.5H5.5H4.5C2.29086 24.5 0.5 22.7092 0.5 20.5V14.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M15.5 19.5V23.5C15.5 24.0523 15.0523 24.5 14.5 24.5H10.5H5.5H4.5C2.29086 24.5 0.5 22.7092 0.5 20.5V14.5V7.26622C0.5 6.48893 1.34797 6.00881 2.0145 6.40873L5.0145 8.20873C5.3157 8.38945 5.5 8.71496 5.5 9.06622V19.5M15.5 19.5C11.5948 19.5 9.40524 19.5 5.5 19.5M15.5 19.5H10.5H5.5"
                    stroke="currentColor"
                  />
                  <path
                    d="M23.5 10.5V15.5C23.5 16.0523 23.0523 16.5 22.5 16.5L19.5 16.5C18.9477 16.5 18.5 16.0523 18.5 15.5V5.49999H9.06619C8.71493 5.49999 8.38942 5.31569 8.2087 5.01449L6.4087 2.0145C6.00878 1.34798 6.4889 0.500006 7.26619 0.500004L13.5 0.49999H19.5C21.7091 0.49999 23.5 2.29085 23.5 4.49999V10.5Z"
                    fill="currentColor"
                    stroke="currentColor"
                  />
                  <path
                    d="M20.5615 19.25C20.7419 18.9375 21.1765 18.918 21.3887 19.1914L21.4277 19.25L24.1914 24.0352C24.3839 24.3685 24.1427 24.7852 23.7578 24.7852H18.2324C17.8475 24.7852 17.6064 24.3685 17.7988 24.0352L19.1807 21.6426L20.5615 19.25Z"
                    stroke="currentColor"
                  />
                </svg>
                <span>Qaos</span>
              </div>
            </div>
            <div className="work-copy">
              <p className="work-tone">Quality Assurance Agent</p>
              <h3>Qaos</h3>
              <p>
                Automate your quality assurance testing with intelligent AI
                agents that understand your application and validate it like
                real users.
              </p>
              <a
                href="https://qoas.machdel.com"
                target="_blank"
                rel="noreferrer"
              >
                Visit Qaos
              </a>
            </div>
          </article>
        </div>
      </section>

      <section
        id="contact"
        className="contact-block"
        aria-labelledby="contact-title"
      >
        <div className="block-heading center">
          <h2 id="contact-title">Get in Touch</h2>
          <p>
            Have questions? Reach out to us at{" "}
            <a href="mailto:help@machdel.com" className="contact-email">
              help@machdel.com
            </a>
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <p className="footer-brand">Machdel</p>
        <nav aria-label="Legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="mailto:help@machdel.com">Contact</a>
        </nav>
        <p className="footer-copy">
          © {new Date().getFullYear()} Machdel. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
