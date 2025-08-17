// src/components/dashboard/StatCard.js
import React from 'react';
import '../../assets/styles/StatCard.css';

const StatCard = ({ title, value, change, icon, color }) => {
  return (
    <div className="stat-card" style={{ backgroundColor: color ? `var(--${color}-light)` : '#ffffff' }}>
      <div className="stat-card__icon">{icon}</div>
      <h3 className="stat-card__title">{title}</h3>
      <p className="stat-card__value">{value}</p>
      {change && <span className="stat-card__change--positive">{change}</span>}
    </div>
  );
};

export default StatCard;