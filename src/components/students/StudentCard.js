import React from 'react';
import { FaEye } from 'react-icons/fa'; // Import eye icon from react-icons
import '../../assets/styles/StudentCard.css';

const StudentCard = ({ name, class: studentClass, accuracy, points, img }) => {
  return (
    <div className="student-card">
      <div className="student-card-content">
        <img src={img} alt={name} className="student-image" />
        <div className="student-details">
          <p className="student-name">{name}</p>
          <span className="class-accuracy">
            {studentClass} • <span className={accuracy >= 90 ? 'high-accuracy' : 'low-accuracy'}>{accuracy}%</span>
          </span>
          <span>{points} pts</span>
          <button className="eye-button">
            <FaEye />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;