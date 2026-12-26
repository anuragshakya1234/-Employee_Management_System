# Git-Based Employee Management System

A lightweight Node.js Employee Management System designed for the **AI Certification Hub** project on Git version control, feature branching, Pull Requests, and clean commit history.

## Features
- **Employee Registration (`add`)**: Validates required fields, prevents duplicate IDs, normalizes email/ID casing, and persists records to `data/employees.json`.
- **Employee Listing (`list`)**: Displays records in a table with optional filtering by `--department`, `--status`, or `--search`.
- **Employee Updates (`update`)**: Updates allowed fields (`name`, `email`, `department`, `role`, `salary`, `status`) with salary validation.
- **Employee Deletion (`delete`)**: Removes employee records by ID and persists the updated dataset.

## Project Structure
```text
employee-management-system/
├── .gitignore
├── package.json
├── README.md
├── data/
│   └── employees.json
├── docs/
│   ├── PROJECT_SUMMARY.md
│   └── GIT_WORKFLOW_GUIDE.md
├── screenshots/
│   └── README.md
└── src/
    ├── cli.js
    ├── employeeManager.js
    └── employeeManager.test.js
```

## Quick Start (Windows PowerShell)
```powershell
cd employee-management-system
npm test
node src/cli.js list
node src/cli.js add --id EMP-004 --name "Neha Gupta" --email "neha@company.example" --department "HR" --role "HR Specialist" --salary 75000
node src/cli.js update --id EMP-004 --role "Senior HR Specialist" --salary 82000
node src/cli.js delete --id EMP-004
```

## Recommended Git Branching & PR Flow
- `main`: Protected/stable baseline branch.
- `feat/employee-registration`: Employee creation & validation.
- `feat/employee-listing`: Filtering & table display.
- `feat/employee-update-delete`: Record updates & deletion.
- `docs/readme-and-workflow`: Documentation and `.gitignore`.
