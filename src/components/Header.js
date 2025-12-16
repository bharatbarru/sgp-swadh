import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/header.css';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <Link to="/" className="brand-link">
            <span className="logo-mark" aria-hidden>🌿</span>
            <span className="brand-text">Swadh Farms</span>
          </Link>
        </div>

        <button
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <nav className={`main-nav ${open ? 'open' : ''}`} role="navigation">
          <Link to="/" className="nav-link" onClick={()=>setOpen(false)}>Home</Link>
          <Link to="/about" className="nav-link" onClick={()=>setOpen(false)}>About</Link>
          <Link to="/contact" className="nav-link" onClick={()=>setOpen(false)}>Contact</Link>
          <Link to="/contact" className="cta-link" onClick={()=>setOpen(false)}>Get In Touch</Link>
        </nav>
      </div>
    </header>
  );
}
