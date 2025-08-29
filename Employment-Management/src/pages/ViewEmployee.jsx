import { useParams } from "react-router-dom";
import { EmployeeStore } from "../store/UseEmployeeStore";
import { EditEmployeeInfo } from "../components/EditEmployeeInfo";
import { useState, useEffect } from "react";

export const ViewEmployee = () => {
  const { id } = useParams();
  
  const { employees, updateEmployee, fetchEmployees, loading } = EmployeeStore();

  const [isEditing, setIsEditing] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);

  useEffect(() => {
    if (employees.length === 0 && !loading) {
      fetchEmployees();
    }
  }, [employees.length, fetchEmployees, loading]);

  const employee = employees.find((emp) => emp.id.toString() === id);

  if (!employee) {
    return <div>Loading employee details...</div>;
  }

  const handleEmployeeUpdate = async (updatedData) => {
    setLoadingUpdate(true);
    try {
      await updateEmployee(employee.id, updatedData);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update employee:", error);
      alert("Failed to update employee. Please try again.");
    } finally {
      setLoadingUpdate(false);
    }
  };

  const { firstname, lastname } = employee.name || {};

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f3f4f6",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "480px",
          width: "100%",
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "30px 25px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          color: "#1f2937",
        }}
      >
        {!isEditing ? (
          <>
            <h2
              style={{
                fontSize: "1.75rem",
                fontWeight: "700",
                marginBottom: "20px",
                textAlign: "center",
                color: "#2563eb",
              }}
            >
              Employee Details
            </h2>
            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                rowGap: "12px",
                columnGap: "20px",
                fontSize: "1rem",
              }}
            >
              <dt style={{ fontWeight: "600", color: "#374151" }}>First Name:</dt>
              <dd>{firstname || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Last Name:</dt>
              <dd>{lastname || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Email:</dt>
              <dd>{employee.email || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Phone:</dt>
              <dd>{employee.phone || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Username:</dt>
              <dd>{employee.username || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Password:</dt>
              <dd>{employee.password || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Street:</dt>
              <dd>{employee.address?.street || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Number:</dt>
              <dd>{employee.address?.number ?? "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>City:</dt>
              <dd>{employee.address?.city || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Zipcode:</dt>
              <dd>{employee.address?.zipcode || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Latitude:</dt>
              <dd>{employee.address?.geolocation?.lat || "N/A"}</dd>

              <dt style={{ fontWeight: "600", color: "#374151" }}>Longitude:</dt>
              <dd>{employee.address?.geolocation?.long || "N/A"}</dd>
            </dl>

            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  padding: "10px 25px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "600",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#1e40af"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#2563eb"}
              >
                Edit
              </button>
            </div>
          </>
        ) : (
          <EditEmployeeInfo
            employee={employee}
            onSave={handleEmployeeUpdate}
            onCancel={() => setIsEditing(false)}
            disabled={loadingUpdate}
          />
        )}
      </div>
    </div>
  );
};
