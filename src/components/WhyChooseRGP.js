import React from 'react';
import '../styles/why-choose.css';

export default function WhyChooseRGP(){
  const reasons = [
    'Proven Expertise in agriculture, trading & industrial infrastructure',
    'Reliable Export Network across Oman, Qatar, Kenya, Maldives & Africa',
    'Transparent & Ethical Operations',
    'High-Quality Standards in every process',
    'End-to-End Solutions from planning to execution',
    'Strong Industry Connections with buyers, suppliers & exporters',
  ];

  const projects = [
    'Advanced broiler & layer farming systems under RGP Swaadh Farms',
    'Multiple DTCP-compliant layout developments',
    'Export shipments of frozen chicken & agri-products to international buyers',
    'Custom-designed industrial poultry sheds & agri infrastructure',
  ];

  const clients = [
    'International importers & distributors',
    'Food processing companies',
    'Supermarkets & wholesalers',
    'Farmers, investors & agri-entrepreneurs',
    'Government-approved exporters',
    'Infrastructure & construction partners',
  ];

  return (
    <section className="why-choose container" aria-labelledby="why-heading">
      <div className="why-wrapper">
        {/* Why Choose RGP */}
        <div className="why-block">
          <h2 id="why-heading" className="why-title">Why Choose RGP</h2>
          <ul className="why-list">
            {reasons.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </div>

        {/* Our Projects */}
        <div className="why-block">
          <h3 className="why-subtitle">Our Projects</h3>
          <ul className="why-list">
            {projects.map((project, idx) => (
              <li key={idx}>{project}</li>
            ))}
          </ul>
        </div>

        {/* Our Clients & Partners */}
        <div className="why-block">
          <h3 className="why-subtitle">Our Clients & Partners</h3>
          <p className="why-intro">We proudly work with:</p>
          <ul className="why-list">
            {clients.map((client, idx) => (
              <li key={idx}>{client}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
