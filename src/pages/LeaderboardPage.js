// src/pages/LeaderboardPage.js
import React from 'react';
import Podium from '../components/leaderboard/Podium';
import '../assets/styles/LeaderboardPage.css';
import student1 from '../assets/images/student1.png';

const LeaderboardPage = () => {
  const leaderboardData = [
    { rank: 1, name: 'Ahan Kumar', points: 830, accuracy: 93, class: 'Class 8' },
    { rank: 2, name: 'James Wilson', points: 125, accuracy: 87, class: 'Class 8' },
    { rank: 3, name: 'Sophia Kim', points: 118, accuracy: 88, class: 'Class 6' },
    { rank: 4, name: 'Maya Singh', points: 115, accuracy: 85, class: 'Class 7' },
    { rank: 5, name: 'Alex Thompson', points: 110, accuracy: 84, class: 'Class 5' },
    { rank: 6, name: '12 June Child Test', points: 100, accuracy: 82, class: 'Class 4' },
    { rank: 7, name: 'Flower Girl', points: 90, accuracy: 90, class: 'Class 3' },
    { rank: 8, name: 'Hoff', points: 85, accuracy: 80, class: 'Class 2' },
    { rank: 9, name: 'Eva', points: 75, accuracy: 78, class: 'Class 1' },
    { rank: 10, name: 'Hvff', points: 65, accuracy: 76, class: 'Class 6' },
  ];

  const highlightCards = [
    { title: 'Current Champion', icon: '🏆', name: 'Ahan Kumar', points: 830, image: student1 },
    { title: 'Longest Streak', icon: '🔥', name: 'James Wilson', points: 125, image: student1 },
    { title: 'Most Improved', icon: '📈', name: 'Sophia Kim', points: 118, image: student1 },
    { title: 'Best Accuracy', icon: '🎯', name: 'Maya Singh', points: 115, image: student1 },
  ];

  const classes = ['All Classes', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'];
  const months = ['This Month', 'July 2025', 'June 2025', 'May 2025'];

  return (
    <section className="leaderboard-page">
      <h1>School Leaderboard • Top 10 Champions</h1>
      <p>Last updated: 03:42 PM IST, August 15, 2025</p>
      <Podium />
      <div className="leaderboard-page__filter-card">
        <div className="leaderboard-page__filter-section">
          <input
            type="text"
            placeholder="Search Student..."
            className="leaderboard-page__search-input"
          />
          <select className="leaderboard-page__select-box">
            {classes.map((cls, index) => (
              <option key={index} value={cls}>{cls}</option>
            ))}
          </select>
          <select className="leaderboard-page__select-box">
            {months.map((month, index) => (
              <option key={index} value={month}>{month}</option>
            ))}
          </select>
          <button className="leaderboard-page__filter-button">More Filters</button>
        </div>
      </div>
      <div className="leaderboard-page__top-students">
        {leaderboardData.map((student) => (
          <div key={student.rank} className="leaderboard-page__student-card">
            <span className="leaderboard-page__rank">{student.rank}</span>
            <div className="leaderboard-page__student-content">
              <img src={student1} alt={student.name} className="leaderboard-page__student-image" />
              <div className="leaderboard-page__student-info">
                <p className="leaderboard-page__student-name">{student.name}</p>
                <span className="leaderboard-page__student-details">Class: {student.class}</span>
              </div>
            </div>
            <div className="leaderboard-page__student-stats">
              <span className="leaderboard-page__student-details">Points: {student.points} pts</span>
              <span className="leaderboard-page__student-details">Accuracy: {student.accuracy}%</span>
            </div>
            <button className="leaderboard-page__view-button">View</button>
          </div>
        ))}
      </div>
      <div className="leaderboard-page__highlight-section">
        <h2 className="leaderboard-page__highlight-title">Special Achievements</h2>
        <div className="leaderboard-page__highlight-cards">
          {highlightCards.map((card, index) => (
            <div key={index} className="leaderboard-page__highlight-card">
              <div className="leaderboard-page__highlight-content">
                <p className="leaderboard-page__highlight-subtitle">{card.title}</p>
                <span className="leaderboard-page__highlight-icon">{card.icon}</span>
                <p className="leaderboard-page__student-name">{card.name}</p>
                <span className="leaderboard-page__student-details">Points: {card.points} pts</span>
               
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeaderboardPage;