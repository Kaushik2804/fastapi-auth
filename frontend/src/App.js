import React, {useState} from "react";
import Register from "./Register";
import Login from "./Login";
import Profile from "./Profile";

function App() {
  const [token, setToken] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      {!token ? (
        showRegister ? (
          <div>
            <Register />
            <button onClick={() => setShowRegister(false)}>Back to Login</button>
          </div>
        ) : (
          <div>
            <Login setToken={setToken} />
            <button onClick={() => setShowRegister(true)}>Register</button>
          </div>
        )
      ) : (
        <Profile token={token} setToken={setToken} />
      )}
    </div>
  );
}

export default App;