import React from 'react';
import './Card.css';

const Card = ({ title, description, image }) => (
  <div className="feature-card">
    <div className="card-image-wrap">
      <img src={image} alt={title} loading="lazy" />
    </div>
    <div className="card-content">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
    </div>
  </div>
);

export default Card;