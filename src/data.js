const departments = [
  "Engineering",
  "Marketing",
  "Sales",
  "HR",
  "Finance"
];

const firstNames = [
  "Rahul", "Arjun", "Priya", "Ananya", "Kiran",
  "Rohan", "Sneha", "Aditya", "Meera", "Vikram"
];

const lastNames = [
  "Sharma", "Reddy", "Kumar", "Patel", "Verma",
  "Rao", "Gupta", "Singh", "Mehta", "Das"
];

export function generateEmployees(n) {
  return Array.from({ length: n }, (_, index) => {
    const name =
      firstNames[Math.floor(Math.random() * firstNames.length)] +
      " " +
      lastNames[Math.floor(Math.random() * lastNames.length)];

    const dept =
      departments[Math.floor(Math.random() * departments.length)];

    const salary = Math.floor(Math.random() * 90000) + 30000;

    return {
      id: index + 1,
      name,
      dept,
      salary
    };
  });
}

