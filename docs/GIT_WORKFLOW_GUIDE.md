# Step-by-Step Git & GitHub Commands (PowerShell)

```powershell
# 1. Initialize repository
git init -b main
git add .gitignore package.json data/employees.json docs/
git commit -m "chore: initialize employee management system repository"

# 2. Feature branch: registration
git checkout -b feat/employee-registration
git add src/employeeManager.js
git commit -m "feat: implement employee registration and validation"
git push -u origin feat/employee-registration

# 3. Feature branch: CLI & listing/update/delete
git checkout -b feat/cli-crud-operations
git add src/cli.js src/employeeManager.test.js
git commit -m "feat: add CLI commands and CRUD unit tests"
git push -u origin feat/cli-crud-operations

# 4. Open Pull Requests on GitHub, merge into main, then sync locally
git checkout main
git pull origin main

# 5. Inspect history for screenshots
git branch -a
git log --oneline --graph --decorate --all
```
