import { useState } from "react";

function Profile() {
  const [name, setName] = useState(localStorage.getItem("name") || "");

  function handleChange(e) {
    setName(e.target.value);
    localStorage.setItem("name", e.target.value);
  }

  return (
    <div>
      <h2>Profile</h2>
      <input value={name} onChange={handleChange} placeholder="Enter name" />
    </div>
  );
}

export default Profile;
