import React from 'react';
import '../styles/about-section.css';
import visionImg from '../images/4.png';
import missionImg from '../images/5.png';

export default function AboutSection(){
  return (
    <section className="about-section container" aria-labelledby="about-heading">
      <div className="about-wrapper">
        <div className="about-block">
          <h1 id="about-heading" className="text-dark">Who We Are</h1>
          <p className="about-text">
            At RGP, we blend modern technology with practical expertise to deliver high-quality products
            and services. From advanced poultry and agri farms to commercial trading and industrial
            construction, our operations are built on the foundation of trust and performance.
          </p>
          <p className="about-text">
            Our flagship division, RGP Swaadh Farms, focuses on efficient, sustainable, and high-yield
            agriculture and poultry systems designed for modern needs.
          </p>
        </div>

        <div className="about-cols">
          <div className="about-block about-col-item">
            <h3 className="about-subtitle">Our Vision</h3>
            <p className="about-text">
              To become a global leader in modern agriculture, food exports, and sustainable infrastructure — 
              trusted for quality, innovation, and customer success.
            </p>
            <img src={visionImg} alt="Our Vision" className="about-img"/>
          </div>

          <div className="about-block about-col-item">
            <h3 className="about-subtitle">Our Mission</h3>
            <ul className="about-list">
              <li>Enable efficient and profitable farming using technology-driven systems</li>
              <li>Supply high-quality food products to international markets</li>
              <li>Build infrastructure that lasts for generations</li>
              <li>Deliver transparent, customer-focused services across every vertical</li>
            </ul>
            <img src={missionImg} alt="Our Mission" className="about-img"/>
          </div>
        </div>

        <div className="about-block about-values">
          <h2 className="text-dark">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h4 className="value-title">Integrity</h4>
              <p className="value-text">Honest, ethical operations in every step</p>
            </div>
            <div className="value-item">
              <h4 className="value-title">Quality</h4>
              <p className="value-text">Premium standards in both production and service</p>
            </div>
            <div className="value-item">
              <h4 className="value-title">Innovation</h4>
              <p className="value-text">Modern solutions for modern challenges</p>
            </div>
            <div className="value-item">
              <h4 className="value-title">Sustainability</h4>
              <p className="value-text">Eco-friendly and responsible practices</p>
            </div>
            <div className="value-item">
              <h4 className="value-title">Customer Focus</h4>
              <p className="value-text">We grow only when our customers grow</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
