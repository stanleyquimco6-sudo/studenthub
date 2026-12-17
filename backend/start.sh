#!/bin/bash

# Exit on first error
set -e

echo "Starting StudentHub Laravel API..."

# Wait for database to be ready
echo "Waiting for database connection..."
for i in {1..30}; do
    if php artisan db:monitor >/dev/null 2>&1; then
        echo "Database is ready!"
        break
    fi
    echo "Database not ready, retrying in 2 seconds..."
    sleep 2
done

# Run migrations
echo "Running database migrations..."
php artisan migrate --force

# Optimize for production
echo "Optimizing application..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Start application
echo "Starting application on port ${PORT:-8000}..."
php -S 0.0.0.0:${PORT:-8000} -t public
