import { Link } from "react-router-dom";
import "./Homepage.css";

export const Homepage = () => {
  return (
    <div className="wrapper">
      <div className="homepage">
        <h1>Welcome to the Employee Management System</h1>
        <p>Manage your employees efficiently and effectively.</p>

        <div className="buttons-container">
          <Link to="/view-employees">
            <button className="button-blue">View Employees</button>
          </Link>

          <Link to="/add-employee">
            <button className="button-green">Add Employee</button>
          </Link>

         
        </div>
      </div>
    </div>
  );
};
