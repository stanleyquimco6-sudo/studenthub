@echo off
echo ========================================
echo StudentHub Backend Setup
echo ========================================
echo.

echo Step 1: Installing dependencies...
call composer install
if errorlevel 1 goto error

echo.
echo Step 2: Generating app key...
call php artisan key:generate
if errorlevel 1 goto error

echo.
echo Step 3: Creating SQLite database...
if not exist "database\database.sqlite" (
    echo Creating database.sqlite...
    type nul > database\database.sqlite
) else (
    echo database.sqlite already exists
)

echo.
echo Step 4: Running migrations...
call php artisan migrate --force
if errorlevel 1 goto error

echo.
echo Step 5: Clearing caches...
call php artisan optimize:clear
if errorlevel 1 goto error

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the server, run:
echo   php artisan serve
echo.
echo The backend will be available at:
echo   http://localhost:8000
echo.
pause
exit /b 0

:error
echo.
echo ========================================
echo ERROR during setup!
echo ========================================
echo.
pause
exit /b 1
