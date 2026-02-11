import { BrowserRouter } from "react-router-dom";
import Tabs from "./Tabs";

function App() {
  return (
    <BrowserRouter>
      <Tabs />
    </BrowserRouter>
  );
}

export default App;

//  <Tabs
//       // orientation="horizontal"
//       // onTabChange={(id) => console.log("Tab:", id)}
//       />
