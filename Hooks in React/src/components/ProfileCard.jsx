import { useState, useEffect } from 'react';

export default function ProfileCard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProfile({ name: 'Ada Lovelace', email: 'ada@example.com', city: 'London' });
      setLoading(false);
    }, 2000);

    // Cleanup: cancel the timer if the component unmounts before it fires
    return () => clearTimeout(timer);
  }, []); // empty array = run once on mount

  return (
    <section className="card">
      <h2 className="card-title">Profile Loader <span className="hook-badge">useEffect</span></h2>
      {loading ? (
        <div className="loading-wrapper">
          <span className="spinner" aria-label="Loading" />
          <p className="loading-text">Loading...</p>
        </div>
      ) : (
        <div className="profile">
          <div className="avatar">{profile.name.charAt(0)}</div>
          <div className="profile-details">
            <p className="profile-name">{profile.name}</p>
            <p className="profile-meta">{profile.email}</p>
            <p className="profile-meta">📍 {profile.city}</p>
          </div>
        </div>
      )}
    </section>
  );
}
