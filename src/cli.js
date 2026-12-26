const { EmployeeManager } = require("./employeeManager");

const manager = new EmployeeManager();

function parseFlags(args) {
  const flags = {};
  for (let i = 0; i < args.length; i += 1) {
    if (args[i].startsWith("--")) {
      const key = args[i].slice(2);
      const val = args[i + 1] && !args[i + 1].startsWith("--") ? args[++i] : true;
      flags[key] = val;
    }
  }
  return flags;
}

function printUsage() {
  console.log(`Employee Management System CLI
Usage:
  node src/cli.js list [--department Engineering] [--status Active] [--search Aarav]
  node src/cli.js add --id EMP-004 --name "Neha Gupta" --email neha@company.example --department HR --role "HR Specialist" --salary 75000
  node src/cli.js update --id EMP-004 --role "Senior HR Specialist" --salary 82000
  node src/cli.js delete --id EMP-004
`);
}

function main() {
  const [, , command, ...rest] = process.argv;
  const flags = parseFlags(rest);

  try {
    switch (command) {
      case "list": {
        const rows = manager.listEmployees(flags);
        console.table(rows);
        break;
      }
      case "add": {
        const created = manager.registerEmployee(flags);
        console.log("Registered employee:", created);
        break;
      }
      case "update": {
        if (!flags.id) throw new Error("--id is required for update.");
        const updated = manager.updateEmployee(flags.id, flags);
        console.log("Updated employee:", updated);
        break;
      }
      case "delete": {
        if (!flags.id) throw new Error("--id is required for delete.");
        const removed = manager.deleteEmployee(flags.id);
        console.log("Deleted employee:", removed);
        break;
      }
      default:
        printUsage();
        process.exit(command ? 1 : 0);
    }
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

main();
