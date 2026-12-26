const fs = require("fs");
const path = require("path");

const DEFAULT_DATA_PATH = path.join(__dirname, "..", "data", "employees.json");

class EmployeeManager {
  constructor(dataPath = DEFAULT_DATA_PATH) {
    this.dataPath = dataPath;
  }

  loadEmployees() {
    if (!fs.existsSync(this.dataPath)) {
      return [];
    }
    const raw = fs.readFileSync(this.dataPath, "utf-8");
    return JSON.parse(raw);
  }

  saveEmployees(employees) {
    fs.mkdirSync(path.dirname(this.dataPath), { recursive: true });
    fs.writeFileSync(this.dataPath, JSON.stringify(employees, null, 2), "utf-8");
  }

  registerEmployee({ id, name, email, department, role, salary, hireDate }) {
    if (!id || !name || !email || !department || !role) {
      throw new Error("Missing required employee fields (id, name, email, department, role).");
    }
    const employees = this.loadEmployees();
    if (employees.some((emp) => emp.id.toLowerCase() === id.toLowerCase())) {
      throw new Error(`Employee with ID '${id}' already exists.`);
    }
    const numericSalary = Number(salary);
    if (Number.isNaN(numericSalary) || numericSalary <= 0) {
      throw new Error("Salary must be a positive number.");
    }
    const record = {
      id: id.trim().toUpperCase(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      department: department.trim(),
      role: role.trim(),
      salary: numericSalary,
      status: "Active",
      hireDate: hireDate || new Date().toISOString().slice(0, 10),
    };
    employees.push(record);
    this.saveEmployees(employees);
    return record;
  }

  listEmployees({ department, status, search } = {}) {
    let employees = this.loadEmployees();
    if (department) {
      employees = employees.filter(
        (e) => e.department.toLowerCase() === department.toLowerCase()
      );
    }
    if (status) {
      employees = employees.filter(
        (e) => e.status.toLowerCase() === status.toLowerCase()
      );
    }
    if (search) {
      const q = search.toLowerCase();
      employees = employees.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q) ||
          e.role.toLowerCase().includes(q)
      );
    }
    return employees;
  }

  updateEmployee(id, updates) {
    const employees = this.loadEmployees();
    const index = employees.findIndex((e) => e.id.toLowerCase() === id.toLowerCase());
    if (index === -1) {
      throw new Error(`Employee with ID '${id}' not found.`);
    }
    const allowed = ["name", "email", "department", "role", "salary", "status"];
    const current = employees[index];
    const next = { ...current };
    for (const key of allowed) {
      if (updates[key] !== undefined) {
        if (key === "salary") {
          const s = Number(updates[key]);
          if (Number.isNaN(s) || s <= 0) {
            throw new Error("Salary must be a positive number.");
          }
          next.salary = s;
        } else {
          next[key] = String(updates[key]).trim();
        }
      }
    }
    employees[index] = next;
    this.saveEmployees(employees);
    return next;
  }

  deleteEmployee(id) {
    const employees = this.loadEmployees();
    const index = employees.findIndex((e) => e.id.toLowerCase() === id.toLowerCase());
    if (index === -1) {
      throw new Error(`Employee with ID '${id}' not found.`);
    }
    const [removed] = employees.splice(index, 1);
    this.saveEmployees(employees);
    return removed;
  }
}

module.exports = { EmployeeManager, DEFAULT_DATA_PATH };
