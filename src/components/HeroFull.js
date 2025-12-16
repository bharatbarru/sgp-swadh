import React from 'react';
import '../styles/hero.css';
import heroImg from '../images/organic1.jpg';

export default function HeroFull(){
  return (
  <section className="hero-full" aria-labelledby="hero-heading" style={{ marginBottom: '45px' }}>
      <div className="hero-bleed">
        <div className="hero-visual-wrap">
          <img src={heroImg} alt="Delivery from Swadh Farms" className="hero-visual"/>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 id="hero-heading">We Bring The Market To <span className="highlight">Your Home</span></h1>
            <p className="hero-lead">Fresh, sustainable produce and deliveries straight from local farms to your doorstep.</p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="/">Shop Now</a>
              <a className="btn btn-ghost" href="/about">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
