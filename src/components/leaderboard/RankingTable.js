// src/components/leaderboard/RankingTable.js
import React from 'react';
import '../../assets/styles/RankingTable.css';
const rankingData = [
  { rank: 1, name: 'Ahan Kumar', class: 'Class 8', points: 830, streak: 15 },
  { rank: 2, name: 'Hvff', class: 'Class 7', points: 295, streak: 12 },
  { rank: 3, name: 'Flower Girl', class: 'Class 6', points: 190, streak: 10 },
  { rank: 4, name: '12 June Child Test', class: 'Class 5', points: 100, streak: 6 },
  { rank: 5, name: 'Hoff', class: 'Class 4', points: 90, streak: 5 },
  { rank: 6, name: 'Eva', class: 'Class 3', points: 85, streak: 4 },
  { rank: 7, name: 'Alex Thompson', class: 'Class 7', points: 110, streak: 3 },
  { rank: 8, name: 'Maya Singh', class: 'Class 6', points: 115, streak: 2 },
  // Add more
];

const RankingTable = () => {
  return (
    <div className="ranking-list">
      <h3>Complete Ranking</h3>
      <p>All students ranked by points earned this month</p>
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Student</th>
            <th>Class</th>
            <th>Points</th>
            <th>Streak</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rankingData.map((student) => (
            <tr key={student.rank}>
              <td>{student.rank}</td>
              <td>{student.name}</td>
              <td>{student.class}</td>
              <td>{student.points}%</td>
              <td>{student.streak}</td>
              <td><button>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RankingTable;