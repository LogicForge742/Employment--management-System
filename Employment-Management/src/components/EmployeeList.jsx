import { EmployeeCard } from './EmployeeCard';
import React from 'react';
import './Employees.css';

export const EmployeeList = ({ employees, onUpdate, onDelete, loading }) => {

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      await onDelete(id);
    }
  }

  const updateEmployee = async (id, updatedData) => {
    if (window.confirm('Are you sure you want to update this employee?')) {
      await onUpdate(id, updatedData);
    }
  }

  if (loading) {
    return <p>Loading employees...</p>;
  }

  if (!employees || employees.length === 0) {
    return <p>No employees found.</p>;
  }

  return (
    <div className="user-list" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onDelete={handleDeleteEmployee}
          onUpdate={updateEmployee}
        />
      ))}
    </div>
  );
}
