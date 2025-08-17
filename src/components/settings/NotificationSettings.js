// src/components/settings/NotificationSettings.js
import React from 'react';
import '../../assets/styles/NotificationSettings.css';
const NotificationSettings = () => {
  return (
    <div className="settings-card">
      <h3>Notification Preferences</h3>
      <p>Manage how and when you receive notifications</p>
      <div className="checkbox-group">
        <input type="checkbox" id="email-notif" defaultChecked />
        <label htmlFor="email-notif">Receive Notifications via email</label>
      </div>
      <div className="checkbox-group">
        <input type="checkbox" id="perf-reports" defaultChecked />
        <label htmlFor="perf-reports">Performance Reports Weekly summaries</label>
      </div>
      <div className="checkbox-group">
        <input type="checkbox" id="new-alerts" />
        <label htmlFor="new-alerts">New School Alerts Notifications for new school registrations</label>
      </div>
    </div>
  );
};

export default NotificationSettings;