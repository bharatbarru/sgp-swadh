import React from 'react';
import '../styles/footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const bubbles = Array.from({ length: 128 }, (_, i) => ({
    size: 2 + Math.random() * 4,
    distance: 6 + Math.random() * 4,
    position: -5 + Math.random() * 110,
    time: 2 + Math.random() * 2,
    delay: -(2 + Math.random() * 2)
  }));

  return (
    <>
      <svg style={{ position: 'fixed', top: '100vh', width: 0, height: 0 }}>
        <defs>
          <filter id="blob">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="blob"
            />
          </filter>
        </defs>
      </svg>

      <footer className="site-footer">
        <div className="bubbles">
          {bubbles.map((bubble, i) => (
            <div
              key={i}
              className="bubble"
              style={{
                '--size': `${bubble.size}rem`,
                '--distance': `${bubble.distance}rem`,
                '--position': `${bubble.position}%`,
                '--time': `${bubble.time}s`,
                '--delay': `${bubble.delay}s`
              }}
            />
          ))}
        </div>

        <div className="footer-content">
          <div>
            <div>
              <b>Services</b>
            </div>
            <div>
              <a href="#agriculture">Agriculture & Farming</a>
              <a href="#processing">Food Processing</a>
              <a href="#exports">Exports</a>
              <a href="#consulting">Consulting</a>
              <a href="#infrastructure">Infrastructure</a>
            </div>
          </div>

          <div>
            <div>
              <b>Company</b>
            </div>
            <div>
              <a href="#about">About Us</a>
              <a href="#mission">Our Mission</a>
              <a href="#values">Core Values</a>
              <a href="#projects">Projects</a>
            </div>
          </div>

          <div>
            <div>
              <b>Resources</b>
            </div>
            <div>
              <a href="#blog">Blog</a>
              <a href="#guides">Guides</a>
              <a href="#case-studies">Case Studies</a>
              <a href="#partnerships">Partnerships</a>
              <a href="#careers">Careers</a>
            </div>
          </div>

          <div>
            <div>
              <b>Support</b>
            </div>
            <div>
              <a href="#contact">Contact Us</a>
              <a href="#faq">FAQ</a>
              <a href="#support">Support</a>
              <a href="#feedback">Feedback</a>
            </div>
          </div>

          <div className="footer-right">
            <p>© {year} Swadh Farms — All rights reserved.</p>
            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>Sustainable agriculture, exceptional growth.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
