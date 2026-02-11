import { useEffect, useState, lazy, Suspense } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./tabs.css";

/* Lazy loaded components */
const Profile = lazy(() => import("./Profile"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const Messages = lazy(() => import("./Messages"));
const Settings = lazy(() => import("./Settings"));
const Help = lazy(() => import("./components/Help"));

/* Map tab id -> component (IMPORTANT) */
const componentMap = {
  profile: Profile,
  dashboard: Dashboard,
  messages: Messages,
  settings: Settings,
  help: Help,
};

/* Default tabs (safe for localStorage) */
const defaultTabs = [
  { id: "profile", label: "Profile" },
  { id: "dashboard", label: "Dashboard" },
  { id: "messages", label: "Messages" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "Help" },
];

function Tabs({ orientation = "horizontal", onTabChange }) {
  const navigate = useNavigate();
  const location = useLocation();

  /* Load tabs from localStorage */
  const [tabs, setTabs] = useState(() => {
    const saved = localStorage.getItem("tabs");
    return saved ? JSON.parse(saved) : defaultTabs;
  });

  /* Persist tabs */
  useEffect(() => {
    localStorage.setItem("tabs", JSON.stringify(tabs));
  }, [tabs]);

  /* Active tab */
  const initialTab =
    location.pathname.replace("/", "") ||
    localStorage.getItem("activeTab") ||
    tabs[0]?.id;

  const [activeTab, setActiveTab] = useState(initialTab);

  /* Ensure active tab exists */
  useEffect(() => {
    const exists = tabs.some((t) => t.id === activeTab);
    if (!exists && tabs.length) {
      setActiveTab(tabs[0].id);
    }
  }, [tabs]);

  /* URL + persistence */
  useEffect(() => {
    if (!activeTab) return;
    localStorage.setItem("activeTab", activeTab);
    navigate("/" + activeTab, { replace: true });
    // onTabChange && onTabChange(activeTab);
  }, [activeTab]);

  /* Keyboard navigation */
  function handleKey(e) {
    const currentIndex = tabs.findIndex((t) => t.id === activeTab);

    if (currentIndex === -1) return;

    if (e.key === "ArrowRight") {
      const nextIndex = (currentIndex + 1) % tabs.length;
      setActiveTab(tabs[nextIndex].id);
    }

    if (e.key === "ArrowLeft") {
      const prevIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      setActiveTab(tabs[prevIndex].id);
    }

    if (e.key === "Enter") {
      setActiveTab(tabs[currentIndex].id);
    }
  }

  /* Close tab */
  function closeTab(id) {
    if (!window.confirm("Close this tab?")) return;
    setTabs(tabs.filter((t) => t.id !== id));
  }

  /* Drag & drop */
  function onDragStart(e, index) {
    e.dataTransfer.setData("index", index);
  }

  function onDrop(e, index) {
    const from = e.dataTransfer.getData("index");
    const updated = [...tabs];
    const [moved] = updated.splice(from, 1);
    updated.splice(index, 0, moved);
    setTabs(updated);
  }

  /* Add new tab */
  function addTab() {
    const id = "tab-" + Date.now();
    setTabs([...tabs, { id, label: "New Tab" }]);
    setActiveTab(id);
  }

  const ActiveComponent =
    componentMap[activeTab] || (() => <p>New Tab Content</p>);

  return (
    <div className={`tabs ${orientation}`}>
      {/* TAB BAR */}
      <div className="tab-bar">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            draggable
            onDragStart={(e) => onDragStart(e, index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(e, index)}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(e) => handleKey(e, index)}
          >
            {tab.label}
            <span
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.id);
              }}
            >
              ✕
            </span>
          </button>
        ))}
        <button onClick={addTab}>＋</button>
      </div>

      {/* TAB CONTENT */}
      <div className="tab-content">
        <Suspense fallback={<p>Loading...</p>}>
          <ActiveComponent />
        </Suspense>
      </div>
    </div>
  );
}

export default Tabs;
