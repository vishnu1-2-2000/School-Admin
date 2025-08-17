// src/components/common/Chart.js
import React from 'react';
import { ResponsiveContainer } from 'recharts';

const Chart = ({ children, height = 200 }) => {
  return <ResponsiveContainer width="100%" height={height}>{children}</ResponsiveContainer>;
};

export default Chart;