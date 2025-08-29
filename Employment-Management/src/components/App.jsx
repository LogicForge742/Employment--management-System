
import "./App.css";
import { AddEmployeeScreen } from "../pages/AddEmployeeScreen.jsx";
import { ViewEmployees } from "../pages/ViewEmployees.jsx";
import {ViewEmployee} from "../pages/ViewEmployee.jsx";
import { Routes,Route } from "react-router-dom";
import { Homepage } from "./Homepage .jsx";


function App() {
  return (
    <div className="App">

  {/* <NavBar/> */}

  <Routes>

    <Route path="/" element={<Homepage />} />
    <Route path="/add-employee" element={<AddEmployeeScreen />} />
    <Route path="/view-employees" element={<ViewEmployees />} />
     <Route path="employees/:id" element={<ViewEmployee />} /> 
  </Routes>
</div>
  );
} 
export default App;

