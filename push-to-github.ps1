# PowerShell script to push all files to GitHub
Write-Host "=== Pushing files to GitHub ===" -ForegroundColor Green

# Check git status
Write-Host "`n1. Checking git status..." -ForegroundColor Yellow
git status

# Add all files
Write-Host "`n2. Adding all files..." -ForegroundColor Yellow
git add .

# Show what will be committed
Write-Host "`n3. Files staged for commit:" -ForegroundColor Yellow
git status

# Commit files
Write-Host "`n4. Committing files..." -ForegroundColor Yellow
git commit -m "Initial commit: Playwright test suite with TypeScript"

# Check remote
Write-Host "`n5. Checking remote configuration..." -ForegroundColor Yellow
git remote -v

# If remote doesn't exist, add it
if (-not (git remote get-url origin 2>$null)) {
    Write-Host "`n6. Adding remote origin..." -ForegroundColor Yellow
    git remote add origin https://github.com/laka02/IT23225060-ITPM-Assignment1.git
}

# Rename branch to main
Write-Host "`n7. Setting branch to main..." -ForegroundColor Yellow
git branch -M main

# Push to GitHub
Write-Host "`n8. Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "You may be prompted for GitHub credentials." -ForegroundColor Cyan
git push -u origin main

Write-Host "`n=== Done! ===" -ForegroundColor Green
