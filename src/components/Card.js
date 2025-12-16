import React from 'react';
import '../styles/card.css';

export default function Card({ title, children, image }) {
  return (
    <article className="card">
      {image && <div className="card-media"><img src={image} alt={title} /></div>}
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <div className="card-content">{children}</div>
      </div>
    </article>
  );
}
