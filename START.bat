@echo off
chcp 65001 >nul 2>&1
echo ========================================
echo   Zapusk proekta Log v Docker
echo   Frontend: http://localhost:8084
echo   Backend:  http://localhost:3003/api/health
echo   Postgres: localhost:5436
echo ========================================
if not exist .env (
    copy .env.example .env >nul
    echo [OK] Fayl .env sozdan iz .env.example
)
docker-compose up -d --build
if errorlevel 1 (
    echo [OSHIBKA] Ne udalos zapustit konteynery
    pause
    exit /b 1
)
docker-compose ps
pause
