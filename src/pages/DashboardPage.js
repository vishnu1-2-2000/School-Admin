import React from 'react';
import StatCard from '../components/dashboard/StatCard';
import ChartSection from '../components/dashboard/ChartSection';
import '../assets/styles/DashboardPage.css';
import student1 from '../assets/images/student1.png';

const DashboardPage = () => {
  const stats = [
    { title: 'Total Students', value: '245', change: '+12% from last month', icon: '👤', color: 'blue' },
    { title: 'Total Classes', value: '8', change: '+5% from last month', icon: '📚', color: 'green' },
    { title: 'Avg. Performance', value: '86.2%', change: '+3% from last month', icon: '⭐', color: 'purple' },
    { title: 'Top Performer', value: 'Ahan Kumar Class 8', icon: '🏆', color: 'orange' },
  ];

  const leaderboardData = [
    { rank: 1, name: 'Ahan Kumar', points: 830, accuracy: 93, class: 'Class 8', image: student1 },
    { rank: 2, name: 'James Wilson', points: 125, accuracy: 87, class: 'Class 8', image: student1 },
    { rank: 3, name: 'Sophia Kim', points: 118, accuracy: 88, class: 'Class 6', image: student1 },
    { rank: 4, name: 'Maya Singh', points: 115, accuracy: 85, class: 'Class 7', image: student1 },
    { rank: 5, name: 'Alex Thompson', points: 110, accuracy: 84, class: 'Class 5', image: student1 },
    { rank: 6, name: '12 June Child Test', points: 100, accuracy: 82, class: 'Class 4', image: student1 },
    { rank: 7, name: 'Flower Girl', points: 90, accuracy: 90, class: 'Class 3', image: student1 },
    { rank: 8, name: 'Hoff', points: 85, accuracy: 80, class: 'Class 2', image: student1 },
    { rank: 9, name: 'Eva', points: 75, accuracy: 78, class: 'Class 1', image: student1 },
    { rank: 10, name: 'Hvff', points: 65, accuracy: 76, class: 'Class 6', image: student1 },
  ];

  return (
    <section className="dashboard-page">
      <h1>Greenwood Elementary School</h1>
      <p>CBSE Board • Last updated: 01:06 PM IST, 15/08/2025</p>
      <div className="dashboard-page__stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
      <ChartSection />
      <div className="dashboard-page__leaderboard-preview">
        <h3>School Leaderboard • Top 10 Champions</h3>
        <div className="dashboard-page__top-students">
          {leaderboardData.map((student) => (
            <div key={student.rank} className="dashboard-page__student-card">
              <div className="dashboard-page__rank-circle">{student.rank}</div>
              <img src={student.image} alt={student.name} className="dashboard-page__student-image" />
              <p className="dashboard-page__student-name">{student.name}</p>
              <p className="dashboard-page__class-name">{student.class}</p>
              <button className="dashboard-page__points-button">pts {student.points}</button>
              <button className="dashboard-page__accuracy-button">Accuracy: {student.accuracy}%</button>
              <button className="dashboard-page__streak-button">{student.streak} day streak</button>
              <button className="dashboard-page__view-button">View Profile</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;