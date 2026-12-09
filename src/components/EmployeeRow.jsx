import { memo } from "react";

function EmployeeRow({ employee, onSelect }) {
  return (
    <div className="employee-row">
      <div>
        <h3>{employee.name}</h3>
        <p>Department: {employee.dept}</p>
        <p>Salary: ₹{employee.salary.toLocaleString("en-IN")}</p>
      </div>

      <button onClick={() => onSelect(employee.id)}>
        Select
      </button>
    </div>
  );
}

export default memo(EmployeeRow);

