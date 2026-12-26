const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { EmployeeManager } = require("./employeeManager");

function createTempManager() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ems-test-"));
  const filePath = path.join(dir, "employees.json");
  fs.writeFileSync(filePath, "[]", "utf-8");
  return new EmployeeManager(filePath);
}

describe("EmployeeManager CRUD operations", () => {
  it("registers, lists, updates, and deletes an employee", () => {
    const manager = createTempManager();

    const created = manager.registerEmployee({
      id: "EMP-101",
      name: "Ananya Rao",
      email: "ananya@company.example",
      department: "Engineering",
      role: "Frontend Engineer",
      salary: 88000,
    });
    assert.equal(created.id, "EMP-101");
    assert.equal(manager.listEmployees().length, 1);

    const updated = manager.updateEmployee("EMP-101", { role: "Staff Engineer", salary: 105000 });
    assert.equal(updated.role, "Staff Engineer");
    assert.equal(updated.salary, 105000);

    const deleted = manager.deleteEmployee("EMP-101");
    assert.equal(deleted.id, "EMP-101");
    assert.equal(manager.listEmployees().length, 0);
  });

  it("prevents duplicate employee IDs", () => {
    const manager = createTempManager();
    manager.registerEmployee({
      id: "EMP-201",
      name: "Vikram Seth",
      email: "vikram@company.example",
      department: "Finance",
      role: "Analyst",
      salary: 70000,
    });
    assert.throws(() => {
      manager.registerEmployee({
        id: "EMP-201",
        name: "Duplicate",
        email: "dup@company.example",
        department: "Finance",
        role: "Analyst",
        salary: 70000,
      });
    }, /already exists/);
  });
});
