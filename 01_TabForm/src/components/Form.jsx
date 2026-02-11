import { useState } from "react";
import Intrests from "./Intrests";
import Profile from "./Profile";
import Setting from "./Setting";
import "./form.css";

function Form() {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({
    name: "",
    email: "",
    age: "",
    intrests: ["JavaScript", "React", "Python"],
    theme: "dark",
  });
  const tabs = [
    {
      name: "Profile",
      component: Profile,
    },
    {
      name: "Intrests",
      component: Intrests,
    },
    {
      name: "Setting",
      component: Setting,
    },
  ];

  const ActiveTabComponent = tabs[activeTab].component;

  return (
    <div>
      <div className="form-heading">
        {tabs.map((t, index) => (
          <div
            key={index}
            className="heading"
            onClick={() => setActiveTab(index)}
          >
            {t.name}
          </div>
        ))}
      </div>

      <div className="tabs">
        <ActiveTabComponent data={data} setData={setData} />
      </div>
    </div>
  );
}

export default Form;
