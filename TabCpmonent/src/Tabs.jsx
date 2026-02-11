import { lazy, Suspense, useEffect, useState } from "react";
import { data, useLocation, useNavigate } from "react-router-dom";

const Profile = lazy(() => import("./Profile"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const Messages = lazy(() => import("./Messages"));
const Settings = lazy(() => import("./Settings"));
const Help = lazy(() => import("./components/Help"));

const componentMap = {
  profile: Profile,
  dashboard: Dashboard,
  messages: Messages,
  settings: Settings,
  help: Help,
};

const defaultTabs = [
  { id: "profile", label: "Profile" },
  { id: "dashboard", label: "Dashboard" },
  { id: "messages", label: "Messages" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "Help" },
];

function Tabs() {
  const navigate = useNavigate();
  const location = useLocation();

  const [tabs, setTabs] = useState(() => {
    const saved = localStorage.getItem("tabs");
    return saved ? JSON.parse(saved) : defaultTabs;
  });

  useEffect(() => {
    localStorage.setItem("tabs", JSON.stringify(tabs));
  }, [tabs]);

  const initialTab =
    location.pathname.replace("/", "") ||
    localStorage.getItem("activeTab") ||
    tabs[0].id;

  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (!activeTab) return;
    localStorage.setItem("activeTab", activeTab);
    navigate("/" + activeTab, { replace: true });
  }, [activeTab]);

  function addTab() {
    const id = "tabs-" + Date.now();
    setTabs([...tabs, { id, label: "New Tab" }]);
    setActiveTab(id);
  }

  function closeTab(id) {
    if (!window.confirm("Close this tab?")) return;
    setTabs(tabs.filter((t) => t.id !== id));
  }

  useEffect(() => {
    const exits = tabs.find((t) => t.id === activeTab);

    if (!exits && tabs.length) {
      setActiveTab(tabs[0].id);
    }
  }, [tabs]);

  function handleKey(e) {
    const currentIndex = tabs.findIndex((i) => i.id === activeTab);

    if (currentIndex === -1) return;

    if (e.key === "ArrowRight") {
      const next = (currentIndex + 1) % tabs.length;
      setActiveTab(tabs[next].id);
    }

    if (e.key === "ArrowLeft") {
      const next = (currentIndex - 1 + tabs.length) % tabs.length;
      setActiveTab(tabs[next].id);
    }
  }

  const ActiveComponent =
    componentMap[activeTab] || (() => <p>New Tab Content</p>);

  return (
    <div>
      <div>
        <div>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={handleKey}
            >
              {tab.label}
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.id);
                }}
              >
                X
              </span>
            </button>
          ))}
        </div>
        <div>
          <button onClick={addTab}>+</button>
        </div>
      </div>

      <div>
        <Suspense fallback={<p>Loading...</p>}>
          {activeTab && <ActiveComponent />}
        </Suspense>
      </div>
    </div>
  );
}

export default Tabs;
