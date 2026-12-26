# Project Summary: Git & GitHub Workflow

## Overview
This project implements a modular **Employee Management System** in Node.js (`src/employeeManager.js`, `src/cli.js`, and `src/employeeManager.test.js`) paired with a structured Git branching and Pull Request workflow.

## How Git and GitHub Were Used
1. **Repository Initialization**: Initialized a local Git repository (`git init -b main`) and configured `.gitignore` to exclude temporary artifacts, logs, and environment files.
2. **Feature Branching**: Separated CRUD capabilities into focused branches (`feat/employee-registration`, `feat/employee-listing`, `feat/employee-update-delete`) rather than committing all changes directly to `main`.
3. **Meaningful Commits**: Used clear, scoped commit messages (`feat: add employee registration with duplicate ID checks`, `feat: support filtering in employee listing`, `test: add CRUD unit tests`).
4. **Pull Requests & Merges**: Opened Pull Requests against `main`, reviewed diffs, resolved checks (`npm test`), and merged via Pull Request before pushing to GitHub.

## Submission Checklist for AI Certification Hub
- [ ] Replace `<YOUR_GITHUB_USERNAME>` in the submission form with your actual GitHub repository URL.
- [ ] Capture the 4 recommended screenshots in `screenshots/` (`01_git_status_branch.png`, `02_git_log_graph.png`, `03_github_pr_merged.png`, `04_cli_crud_tests.png`).
- [ ] Attach this ZIP archive and verify `README.md` and `.gitignore` are present.
