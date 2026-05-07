import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Live Input Update</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          width: "250px"
        }}
      />

      <h3>Hello, {name}</h3>
    </div>
  );
}

export default App;