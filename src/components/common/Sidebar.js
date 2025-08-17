// src/components/common/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../assets/styles/global.css'; // Assume global styles if needed
import '../../assets/styles/Sidebar.css';
import logo from '../../assets/images/logo.png'
const Sidebar = ({ setActivePage, activePage }) => {
  return (
    <aside className="sidebar">
      <div className="logo">
       <img src={logo} alt="SpeakGenie Logo"  style={{width:"30px"}}/>
        <span>SpeakGenie Admin Panel</span>
      </div>
      <nav>
        <ul>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setActivePage('dashboard')}
            >
              <span>🏠</span> Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/leaderboard"
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setActivePage('leaderboard')}
            >
              <span>🏆</span> Leaderboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/students"
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setActivePage('students')}
            >
              <span>👥</span> Students
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/analytics"
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setActivePage('analytics')}
            >
              <span>📊</span> Analytics
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setActivePage('settings')}
            >
              <span>⚙️</span> Settings
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;