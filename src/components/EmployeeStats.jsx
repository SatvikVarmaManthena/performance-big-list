function EmployeeStats({ stats, uniqueDepartments }) {
  return (
    <div className="stats">
      <h2>Employee Statistics</h2>

      <p>Unique departments: {uniqueDepartments}</p>

      {Object.entries(stats).map(([dept, values]) => (
        <div className="stat-card" key={dept}>
          <h3>{dept}</h3>

          <p>Headcount: {values.count}</p>

          <p>
            Average salary: ₹
            {Math.round(
              values.totalSalary / values.count
            ).toLocaleString("en-IN")}
          </p>
        </div>
      ))}
    </div>
  );
}

export default EmployeeStats;


