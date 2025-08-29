import React, { useState } from "react";
import { EmployeeStore } from "../store/UseEmployeeStore";
import { useParams } from "react-router-dom";
import { EditEmployeeInfo } from "./EditEmployeeInfo";

export const EmployeeDetail = () => {
  const { id } = useParams();

  const updateEmployee = EmployeeStore((state) => state.updateEmployee);
  const fetchEmployees = EmployeeStore((state) => state.fetchEmployees);
  const employees = EmployeeStore((state) => state.employees);

  const [isEditing, setIsEditing] = useState(false);

  // Defensive find
  const employee = employees.find((employee) => employee.id === parseInt(id));

  // Handle update
  const handleEmployeeUpdate = async (updatedEmployee) => {
    const result = await updateEmployee(employee.id, updatedEmployee);
    if (result) {
      await fetchEmployees(); // Refetch employees for latest data
      setIsEditing(false);
    } else {
      alert("Failed to update employee");
    }
  };

  if (!employee) {
    return <div>Loading employee details...</div>; // or employee not found message
  }

  const fullName =
    employee.name && (employee.name.firstname || employee.name.lastname)
      ? `${employee.name.firstname || ""} ${employee.name.lastname || ""}`.trim()
      : "No name available";

  const address = employee.address || {};
  const geo = address.geolocation || {};

  return (
    <div
      className="user-detail"
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "20px",
        maxWidth: "400px",
        margin: "20px auto",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#2d3748",
      }}
    >
      <h2>{fullName}</h2>

      <p><strong>Email:</strong> {employee.email || "No email available"}</p>
      <p><strong>Password:</strong> {employee.password || "No password available"}</p>
      <p><strong>Phone:</strong> {employee.phone || "No phone available"}</p>
      <p><strong>Username:</strong> {employee.username || "No username available"}</p>

      <h3>Address</h3>
      <p><strong>Street:</strong> {address.street || "No street available"}</p>
      <p><strong>Number:</strong> {address.number || "No number available"}</p>
      <p><strong>City:</strong> {address.city || "No city available"}</p>
      <p><strong>Zipcode:</strong> {address.zipcode || "No zipcode available"}</p>
      <p><strong>Geolocation:</strong> Lat: {geo.lat || "N/A"}, Long: {geo.long || "N/A"}</p>

      <button
        onClick={() => setIsEditing(true)}
        style={{
          backgroundColor: "#3182ce",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Edit
      </button>

      {isEditing && (
        <EditEmployeeInfo
          employee={employee}
          onSave={handleEmployeeUpdate}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </div>
  );
};
