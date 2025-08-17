import React from 'react';
import StudentCard from '../components/students/StudentCard';
import '../assets/styles/StudentsPage.css';
import student1 from '../assets/images/student1.png';

const studentsData = [
  { name: 'Ahan Kumar', class: 'Class 8', accuracy: 93, points: 830, img: student1 },
  { name: 'Hvff', class: 'Class 7', accuracy: 84, points: 295, img: student1 },
  { name: 'Flower Girl', class: 'Class 6', accuracy: 90, points: 190, img: student1 },
  { name: 'Eva', class: 'Class 3', accuracy: 85, points: 130, img: student1 },
  { name: 'Sophia Kim', class: 'Class 2', accuracy: 88, points: 120, img: student1 },
  { name: 'Liam Garcia', class: 'Class 1', accuracy: 83, points: 100, img: student1 },
  { name: 'Olivia Davis', class: 'Class 5', accuracy: 91, points: 150, img: student1 },
  { name: 'Noah Theo', class: 'Class 4', accuracy: 82, points: 130, img: student1 },
  { name: 'James Wilson', class: 'Class 8', accuracy: 87, points: 125, img: student1 },
  { name: 'Chris Jin', class: 'Class 6', accuracy: 89, points: 88, img: student1 },
  { name: 'Aurora Mari', class: 'Class 5', accuracy: 80, points: 130, img: student1 },
];

const StudentsPage = () => {
  return (
    <section className="students-page">
      <div className="students-header">
        <h1>All Students</h1>
        <p>Complete student directory with performance details</p>
      </div>
      <input type="text" placeholder="Search students..." className="search-input" />
      <div className="students-grid">
        {studentsData.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
      <button className="load-more">Load More Students (233 remaining)</button>
      <div className="school-info">
        <img src="https://via.placeholder.com/20/3182ce/ffffff?text=S" alt="School Admin" />
        <p>School Admin • Greenwood Elementary</p>
      </div>
    </section>
  );
};

export default StudentsPage;