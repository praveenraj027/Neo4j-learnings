import React, { useState, useEffect } from "react";
import "./App.css"; 

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [friend1, setFriend1] = useState("");
  const [friend2, setFriend2] = useState("");
  const [friends, setFriends] = useState([]);

  // Fetch users
  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  // Add user
  const addUser = async () => {
    if (!name) return;
    await fetch("http://localhost:3001/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setName("");
    window.location.reload();
  };

  // Add friendship
  const addFriendship = async () => {
    if (!friend1 || !friend2) return;
    await fetch("http://localhost:3001/friend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user1: friend1, user2: friend2 }),
    });
    setFriend1("");
    setFriend2("");
  };

  // Get friends of a user
  const getFriends = async (username) => {
    const res = await fetch(`http://localhost:3001/friends/${username}`);
    const data = await res.json();
    setFriends(data);
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">👥 Friends Network</h1>

        {/* Add User */}
        <section>
          <h2>Add User</h2>
          <div className="input-row">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
            />
            <button onClick={addUser} className="btn btn-primary">
              Add
            </button>
          </div>
        </section>

        {/* Users List */}
        <section>
          <h2>All Users</h2>
          <ul className="list">
            {users.map((u, i) => (
              <li key={i} className="list-item">
                <span>{u.name}</span>
                <button
                  onClick={() => getFriends(u.name)}
                  className="btn btn-secondary"
                >
                  See Friends
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Add Friendship */}
        <section>
          <h2>Make Friends</h2>
          <div className="input-row">
            <input
              value={friend1}
              onChange={(e) => setFriend1(e.target.value)}
              placeholder="User1"
            />
            <input
              value={friend2}
              onChange={(e) => setFriend2(e.target.value)}
              placeholder="User2"
            />
            <button onClick={addFriendship} className="btn btn-success">
              Connect
            </button>
          </div>
        </section>

        {/* Friends List */}
        <section>
          <h2>Friends</h2>
          <ul className="list">
            {friends.map((f, i) => (
              <li key={i} className="list-item friend">
                {f.name}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default App;
