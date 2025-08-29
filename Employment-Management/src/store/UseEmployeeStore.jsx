import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

const BASE_URL = "http://localhost:3000/employees"; // your API endpoint

export const EmployeeStore = create(
  devtools(
    persist(
      (set) => ({
        employees: [],
        loading: false,

        // Fetch all employees
        fetchEmployees: async () => {
          set({ loading: true });
          try {
            const response = await fetch(BASE_URL);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            if (Array.isArray(data)) {
              set({ employees: data, loading: false });
            } else if (data.employees && Array.isArray(data.employees)) {
              set({ employees: data.employees, loading: false });
            } else {
              console.error("Unexpected API data format:", data);
              set({ employees: [], loading: false });
            }
          } catch (error) {
            console.error("Error fetching employees:", error);
            set({ loading: false });
          }
        },

        // Add a new employee
        addEmployee: async (newEmployee) => {
          try {
            const response = await fetch(BASE_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(newEmployee),
            });
            if (!response.ok) throw new Error("Failed to add employee");
            const data = await response.json();
            set((state) => ({
              employees: [...state.employees, data],
            }));
            return data;
          } catch (error) {
            console.error("Error adding employee:", error);
            return null;
          }
        },

        // Update an employee by numeric id
        updateEmployee: async (id, updatedData) => {
  // Use id as-is (string or number)
  if (!id) {
    console.error("updateEmployee received invalid id:", id);
    return null;
  }

  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) throw new Error("Failed to update employee");
    const data = await response.json();

    set((state) => ({
      employees: state.employees.map((emp) =>
        emp.id === id ? data : emp
      ),
    }));
    return data;
  } catch (error) {
    console.error("Error updating employee:", error);
    return null;
  }
},


        // Delete an employee by numeric id; removes from state even if backend returns no deleted item
        deleteEmployee: async (id) => {
          const numId = Number(id);
          try {
            const response = await fetch(`${BASE_URL}/${numId}`, {
              method: "DELETE",
            });
            if (!response.ok) throw new Error("Failed to delete employee");

            // try to parse response JSON, but ignore parse errors (empty body)
            try {
              await response.json();
            } catch { /* ignore */ }

            // Remove employee from state anyway
            set((state) => ({
              employees: state.employees.filter((emp) => emp.id !== numId),
            }));
          } catch (error) {
            console.error("Error deleting employee:", error);
          }
        },
      }),
      {
        name: "employee-storage", // localStorage key
        getStorage: () => localStorage,
      }
    )
  )
);
