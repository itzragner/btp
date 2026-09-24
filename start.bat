@echo off
setlocal enabledelayedexpansion

echo Checking Docker...
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo Docker is not running yet. Starting Docker Desktop...
    if exist "C:\Program Files\Docker\Docker\Docker Desktop.exe" (
        start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    ) else (
        echo Could not find Docker Desktop. Please install it from https://www.docker.com/products/docker-desktop
        pause
        exit /b 1
    )

    echo Waiting for Docker to be ready, this can take a minute...
    set count=0
    :waitloop
    timeout /t 3 >nul
    docker info >nul 2>&1
    if %errorlevel% neq 0 (
        set /a count+=1
        if !count! geq 40 (
            echo Docker did not start in time. Please open Docker Desktop manually and wait until it says "Docker Desktop is running", then run this file again.
            pause
            exit /b 1
        )
        goto waitloop
    )
)

echo Docker is ready.
echo Starting the application, this can take a few minutes the first time...
docker compose up --build -d
echo.
echo Done. Opening the site in your browser...
timeout /t 5 >nul
start http://localhost:3000
echo.
echo If the page does not load yet, wait a moment and refresh it.
pause
