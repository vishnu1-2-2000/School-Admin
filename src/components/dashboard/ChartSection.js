// src/components/dashboard/ChartSection.js
import React from 'react';
import Chart from '../common/Chart';
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Legend } from 'recharts';
import '../../assets/styles/ChartSection.css';
const barData = [
  { name: 'Class 1', students: 30 },
  { name: 'Class 2', students: 25 },
  { name: 'Class 3', students: 35 },
  { name: 'Class 4', students: 28 },
  { name: 'Class 5', students: 32 },
  { name: 'Class 6', students: 40 },
  { name: 'Class 7', students: 38 },
  { name: 'Class 8', students: 45 },
];

const pieData = [
  { name: 'Excellent', value: 50, fill: '#48bb78' },
  { name: 'Good', value: 30, fill: '#ecc94b' },
  { name: 'Needs Improvement', value: 20, fill: '#f56565' },
];

const ChartSection = () => {
  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3>Class-wise Student Enrollment</h3>
        <Chart>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="students" fill="#4299e1" />
          </BarChart>
        </Chart>
      </div>
      <div className="chart-card">
        <h3>Performance Distribution</h3>
        <Chart>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label />
            <Tooltip />
            <Legend />
          </PieChart>
        </Chart>
      </div>
    </div>
  );
};

export default ChartSection;