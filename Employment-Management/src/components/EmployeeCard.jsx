import { useNavigate } from "react-router-dom";

export const EmployeeCard = ({ employee, onDelete }) => {
  const navigate = useNavigate();

  const handleViewEmployeedetail = () => {
    navigate(`/employees/${employee.id}`);
  };

  const handleDeleteEmployee = () => {
    if (employee.id) {
      onDelete(employee.id);
    }
  };

  return (
    <div
      className="employee-card"
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        width: "300px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#2d3748",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>
        {employee.name && (employee.name.firstname || employee.name.lastname)
          ? `${employee.name.firstname || ""} ${employee.name.lastname || ""}`.trim()
          : "No name available"}
      </h3>
      <p>
        <strong>Username:</strong> {employee.username || "No username available"}
      </p>
      <p><strong>Email:</strong> {employee.email || "No email available"}</p>
      <p><strong>Phone:</strong> {employee.phone || "No phone available"}</p>

      {employee.address && (
        <>
          <p><strong>Street:</strong> {employee.address.street || "N/A"}</p>
          <p><strong>Number:</strong> {employee.address.number || "N/A"}</p>
          <p><strong>City:</strong> {employee.address.city || "N/A"}</p>
          <p><strong>Zipcode:</strong> {employee.address.zipcode || "N/A"}</p>
          <p><strong>Latitude:</strong> {employee.address.geolocation?.lat || "N/A"}</p>
          <p><strong>Longitude:</strong> {employee.address.geolocation?.long || "N/A"}</p>
        </>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "15px" }}>
        <button
          onClick={handleViewEmployeedetail}
          style={{
            backgroundColor: '#3182ce',
            color: 'white',
            padding: '8px 12px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            flex: 1,
            marginRight: '5px',
          }}
        >
          View Details
        </button>

        <button
          onClick={handleDeleteEmployee}
          style={{
            backgroundColor: '#e53e3e',
            color: 'white',
            padding: '8px 12px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            flex: 1,
            marginLeft: '5px',
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
