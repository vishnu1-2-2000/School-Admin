// src/components/analytics/EngagementChart.js
import React from 'react';
import Chart from '../common/Chart';
import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import '../../assets/styles/EngagementChart.css';
const engagementData = [
  { month: 'Jan', engagement: 20, time: 15 },
  { month: 'Feb', engagement: 30, time: 25 },
  { month: 'Mar', engagement: 25, time: 20 },
  { month: 'Apr', engagement: 40, time: 35 },
  { month: 'May', engagement: 45, time: 40 },
];

const EngagementChart = () => {
  return (
    <div className="engagement-chart">
      <h3>Student Engagement Trends</h3>
      <p>Monthly engagement patterns and learning time</p>
      <Chart height={250}>
        <BarChart data={engagementData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="engagement" fill="#4299e1" name="Engagement" />
          <Bar dataKey="time" fill="#68d391" name="Learning Time" />
        </BarChart>
      </Chart>
    </div>
  );
};

export default EngagementChart;