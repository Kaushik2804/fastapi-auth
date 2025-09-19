import React, { useState, useEffect } from "react";

function Profile({ token, setToken }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [token]);

  const checkAdmin = async () => {
    const res = await fetch("http://localhost:8000/admin", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    alert(data.msg || data.detail);
  };

  return (
    <div>
      <h2>Profile</h2>
      {user ? (
        <>
          <p>Username: {user.username}</p>
          <p>Role: {user.role}</p>
          <button onClick={checkAdmin}>Check Admin Access</button>
          <button onClick={() => setToken(null)}>Logout</button>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Profile;
