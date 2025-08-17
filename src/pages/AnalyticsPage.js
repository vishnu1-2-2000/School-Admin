// src/pages/AnalyticsPage.js
import React from 'react';
import StatCard from '../components/dashboard/StatCard'; // Reuse StatCard for consistency
import PerformanceChart from '../components/analytics/PerformanceChart';
import EngagementChart from '../components/analytics/EngagementChart';
import '../assets/styles/AnalyticsPage.css';
const AnalyticsPage = () => {
  const stats = [
    { title: 'Total Learning Hours', value: '2,847', change: '+7% from last month' },
    { title: 'Lessons Completed', value: '1,892', change: '+15% from last month' },
    { title: 'Average Session Time', value: '24 min', change: '+8% from last month' },
    { title: 'Active Students', value: '1,156', change: '+5% from last month' },
  ];

  return (
    <section className="analytics-page">
      <h1>Analytics & Reports</h1>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
      <PerformanceChart />
      <EngagementChart />
      <div className="school-info">
        <img src="https://via.placeholder.com/20/3182ce/ffffff?text=S" alt="School Admin" />
        <p>School Admin • Greenwood Elementary</p>
      </div>
    </section>
  );
};

export default AnalyticsPage;