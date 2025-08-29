import React, { useEffect } from "react";
import { EmployeeStore } from "../store/UseEmployeeStore";
import { EmployeeList } from "../components/EmployeeList";

export const ViewEmployees = () => {
  const employees = EmployeeStore((state) => state.employees);
  const fetchEmployees = EmployeeStore((state) => state.fetchEmployees);
  const updateEmployee = EmployeeStore((state) => state.updateEmployee);
  const deleteEmployee = EmployeeStore((state) => state.deleteEmployee);
  const loading = EmployeeStore((state) => state.loading);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return (
    <div>
      <h1>List of Employees</h1>
      <EmployeeList
        employees={employees}
        loading={loading}
        onUpdate={updateEmployee}
        onDelete={deleteEmployee}
      />
    </div>
  );
};
