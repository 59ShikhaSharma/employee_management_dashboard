import React, { useEffect, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import Filters from "../components/Filters";
import { getEmployees, saveEmployees } from "../utils/storage";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ search: "", gender: "", status: "" });

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  const handleSave = (emp) => {
    let updated;
    if (editing) {
      updated = employees.map((e) => (e.id === emp.id ? emp : e));
    } else {
      updated = [...employees, { ...emp, id: Date.now() }];
    }
    setEmployees(updated);
    saveEmployees(updated);
    setEditing(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete employee?")) {
      const updated = employees.filter((e) => e.id !== id);
      setEmployees(updated);
      saveEmployees(updated);
    }
  };

  const filtered = employees.filter((e) => {
    return (
      e.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      (!filters.gender || e.gender === filters.gender) &&
      (!filters.status || e.active === (filters.status === "active"))
    );
  });

  return (
    <div className="container">
      <h1>Employee Dashboard</h1>

      <div className="summary">
        <span>Total: {employees.length}</span>
        <span>
          Active: {employees.filter((e) => e.active).length}
        </span>
      </div>

      <EmployeeForm onSave={handleSave} editing={editing} />

      <Filters setFilters={setFilters} />

      <EmployeeTable
        data={filtered}
        onEdit={setEditing}
        onDelete={handleDelete}
      />
    </div>
  );
}
