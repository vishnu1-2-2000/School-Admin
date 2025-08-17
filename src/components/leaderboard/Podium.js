import React from 'react';
import '../../assets/styles/Podium.css';
import student1 from '../../assets/images/student1.png';

const Podium = () => {
  const podiumData = [
    { rank: 1, name: 'Ahan Kumar', points: 200, image: student1 }, // Small bar
    { rank: 2, name: 'James Wilson', points: 800, image: student1 }, // Big bar
    { rank: 3, name: 'Sophia Kim', points: 800, image: student1 },  // Same as second
  ];

  return (
    <div className="podium-card">
      <div className="podium__head">
        <h2 className="podium__title">
          <i className="fas fa-trophy podium__title-icon"></i> Champion Podium
        </h2>
      </div>
      <div className="podium__body">
        <div className="podium__bars">
          {podiumData.map((student, index) => (
            <div key={index} className={`podium__bar podium-${index + 1}`}>
              <img 
                src={student.image} 
                alt={student.name} 
                className={`podium__student-image podium-image-${index + 1}`}
              />
              <div
                className="podium__bar-fill"
                style={{
                  height: index === 0 ? '25%' : '115%',
                }}
              ></div>
              <div className="podium__info">
                <p className="podium__student-name">{student.name}</p>
                <span className="podium__student-details">Points: {student.points} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Podium;