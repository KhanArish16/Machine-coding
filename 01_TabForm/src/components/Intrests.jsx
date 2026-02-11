import React from "react";

function Intrests({ data, setData }) {
  const { intrests } = data;

  const handleChange = () => {};
  return (
    <div>
      <div>
        <label>
          <input
            type="checkbox"
            name="JavaScript"
            checked={intrests.includes("JavaScript")}
            onChange={handleChange}
          />
          JavaScript
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            name="React"
            checked={intrests.includes("React")}
          />
          React
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            name="Python"
            checked={intrests.includes("Python")}
          />
          Python
        </label>
      </div>
    </div>
  );
}

export default Intrests;
