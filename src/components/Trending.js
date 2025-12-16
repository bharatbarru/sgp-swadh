import React, { useEffect, useRef } from 'react';
import Card from './Card';
import '../styles/trending.css';
import img1 from '../images/agri-poultry.jpg';
import img2 from '../images/food-export.jpg';
import img3 from '../images/infra.jpg';
import img4 from '../images/business.jpg';

const items = [
  { 
    title: 'Agriculture & Integrated Farming', 
    subtitle: 'Modern Solutions',
    img: img1,
    points: [
      'Modern poultry sheds and farming systems',
      'Layer, broiler, and breeder farm setup',
      'Organic and semi-organic crop cultivation',
      'High-efficiency farm management solutions'
    ]
  },
  { 
    title: 'Food Processing & Exports', 
    subtitle: 'Global Reach',
    img: img2,
    points: [
      'Frozen chicken, poultry parts & meat exports',
      'Dehydrated vegetables & powders',
      'Packaged agri-products',
      'International trade with Middle East, Africa & Asia'
    ]
  },
  { 
    title: 'DTCP Layouts & Infrastructure', 
    subtitle: 'Built to Last',
    img: img3,
    points: [
      'DTCP-compliant land development',
      'Farmhouses, villas & rural infrastructure',
      'Industrial and commercial shed construction',
      'PIR, steel & structural design consultation'
    ]
  },
  { 
    title: 'Business Consulting & Services', 
    subtitle: 'Expert Guidance',
    img: img4,
    points: [
      'Poultry, dairy & agri project planning',
      'Shed design & cost optimization',
      'Market linkages for domestic & export buyers',
      'Complete end-to-end project reports'
    ]
  },
];

export default function Trending(){
  const wrapRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const cards = Array.from(wrap.querySelectorAll('.trend-item'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // optionally unobserve to avoid retrigger
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="trending" aria-labelledby="trending-heading">
      <div className="container">
        <h2 id="trending-heading" className="trending-title text-dark">What We Do</h2>
      </div>

      <div className="trending-items" ref={wrapRef}>
        {items.map((it, idx) => (
          <div className="trend-item" key={it.title} style={{'--i': idx}}>
            <div className={`trend-content ${idx % 2 === 0 ? 'text-left' : 'text-right'}`}>
              <Card title={it.title}>
                <div className="trend-sub">{it.subtitle}</div>
                <ul className="trend-list">
                  {it.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </Card>
            </div>
            <div className="trend-image">
              <img src={it.img} alt={it.title} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
