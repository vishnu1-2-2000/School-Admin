// src/components/analytics/PerformanceChart.js
import React from 'react';
import Chart from '../common/Chart';
import { PieChart, Pie, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';

 import "../../assets/styles/PerformanceChart.css"
const pieData = [
  { name: 'Excellent (85-100%)', value: 40, fill: '#48bb78' },
  { name: 'Good (70-84%)', value: 30, fill: '#ecc94b' },
  { name: 'Needs Improvement (<70%)', value: 30, fill: '#f56565' },
];

const barData = [
  { skill: 'Vocabulary', score: 82, fill: '#a0aec4' },
  { skill: 'Grammar', score: 78, fill: '#68d391' },
  { skill: 'Pronunciation', score: 76, fill: '#ed8936' },
  { skill: 'Listening', score: 85, fill: '#9f7aea' },
  { skill: 'Speaking', score: 74, fill: '#f56565' },
];

const PerformanceChart = () => {
  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3>Student Performance Distribution</h3>
        <p>Overall accuracy breakdown across all students</p>
        <Chart>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label />
            <Tooltip />
            <Legend />
          </PieChart>
        </Chart>
      </div>
      <div className="chart-card">
        <h3>Average Performance by Skill Area</h3>
        <p>Individual skill performance metrics across students</p>
        <Chart>
          <BarChart data={barData} layout="vertical">
            <XAxis type="number" domain={[0, 100]} />
            <YAxis dataKey="skill" type="category" />
            <Tooltip />
            <Bar dataKey="score" fill="#4299e1" />
          </BarChart>
        </Chart>
      </div>
    </div>
  );
};

export default PerformanceChart;