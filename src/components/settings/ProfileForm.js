// src/components/settings/ProfileForm.js
import React from 'react';

import "../../assets/styles/ProfileForm.css"
const ProfileForm = () => {
  return (
    <div className="settings-card">
      <h3>Profile Settings</h3>
      <p>Update your personal information and contact details</p>
      <form>
        <label>Full Name</label>
        <input type="text" defaultValue="Admin User" />
        <label>Email</label>
        <input type="email" defaultValue="admin@example.com" />
        <label>Phone</label>
        <input type="tel" defaultValue="+1-555-0123" />
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
};

export default ProfileForm;