import React from 'react';
import { Link } from 'react-router-dom';

function ProfilePage({ user }) {
  if (!user) {
    return (
      <main>
        <h2>Profile</h2>
        <p>Please login to view your profile.</p>
        <Link to="/login">Go to Login</Link>
      </main>
    );
  }

  return (
    <main>
      <h2>My Profile</h2>
      <div>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
      <Link to="/orders">View Orders</Link>
    </main>
  );
}

export default ProfilePage;
