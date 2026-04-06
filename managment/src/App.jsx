import Dashboard from "./AdminPanel/Admin_Panel_Components/Dashboard";
import SideBar from "./AdminPanel/Admin_Panel_Components/Sidebar";
import Admin_Panel_Routers from "./AdminPanel/Admin_Panel_Routers";

import "./App.css";
function App() {
  return (
    <div className="App">
      <SideBar />

      <Admin_Panel_Routers />
    </div>
  );
}
export default App;
