import React from "react";
import ProfileForm from "../components/settings/ProfileForm";
import NotificationSettings from "../components/settings/NotificationSettings";
import "../assets/styles/SettingsPage.css";

const SettingsPage = () => {
  return (
    <section className="settings-page">
      <h1>Settings</h1>
      <div className="settings-grid">
        <ProfileForm />
        <div className="settings-card">
          <h3>System Settings</h3>
          <p>Configure system preferences and default options</p>
          <form>
            <label>Default Language</label>
            <select style={{ borderRadius: "6px" }} defaultValue="English">
              <option>English</option>
            </select>
            <label>Time Zone</label>
            <select
              style={{ borderRadius: "6px" }}
              defaultValue="UTC (Coordinated Universal Time)"
            >
              <option>UTC (Coordinated Universal Time)</option>
            </select>
            <button style={{ borderRadius: "16px" }} type="submit">
              Save Settings
            </button>
          </form>
        </div>
        <NotificationSettings />
        <div className="settings-card">
          <h3>Data Management</h3>
          <p>Export data and manage system backups</p>
          <div className="button-group button-group-row">
            <button>Export Student Data</button>
            <button>Export School Reports</button>
          </div>
          <div className="button-group">
            <button>Export Analytics</button>
          </div>
          <p>Last backup: March 15, 2024</p>
          <button className="full-width-button">Create Backup</button>
        </div>
      </div>
      <footer className="school-footer">Greenwood Elementary</footer>
    </section>
  );
};

export default SettingsPage;
