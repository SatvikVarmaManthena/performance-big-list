import { useState, useMemo, useCallback } from "react";

import { generateEmployees } from "./data";
import EmployeeRow from "./components/EmployeeRow";
import EmployeeStats from "./components/EmployeeStats";

import "./App.css";

function App() {
  const [employees] = useState(() => generateEmployees(5000));

  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [visibleCount, setVisibleCount] = useState(50);

  const filteredEmployees = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    if (searchText === "") {
      return employees;
    }

    return employees.filter((employee) =>
      employee.name.toLowerCase().includes(searchText) ||
      employee.dept.toLowerCase().includes(searchText)
    );
  }, [employees, search]);

  const stats = useMemo(() => {
    return filteredEmployees.reduce((result, employee) => {
      if (!result[employee.dept]) {
        result[employee.dept] = {
          count: 0,
          totalSalary: 0
        };
      }

      result[employee.dept].count++;
      result[employee.dept].totalSalary += employee.salary;

      return result;
    }, {});
  }, [filteredEmployees]);

  const uniqueDepartments = useMemo(() => {
    return new Set(
      filteredEmployees.map((employee) => employee.dept)
    ).size;
  }, [filteredEmployees]);

  const handleSelect = useCallback((id) => {
    setSelectedEmployee(id);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((previous) => !previous);
  };

  const visibleEmployees = filteredEmployees.slice(0, visibleCount);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1>Employee Dashboard</h1>

        <button onClick={toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <input
          type="text"
          placeholder="Search by name or department"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setVisibleCount(50);
          }}
        />

        <p>Total employees: {filteredEmployees.length}</p>

        <EmployeeStats
          stats={stats}
          uniqueDepartments={uniqueDepartments}
        />

        <h2>Employee List</h2>

        <div className="employee-list">
          {visibleEmployees.map((employee) => (
            <EmployeeRow
              key={employee.id}
              employee={employee}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {visibleCount < filteredEmployees.length && (
          <button
            onClick={() =>
              setVisibleCount((previous) => previous + 50)
            }
          >
            Load More
          </button>
        )}

        {selectedEmployee !== null && (
          <p>Selected employee ID: {selectedEmployee}</p>
        )}
      </div>
    </div>
  );
}

export default App;

