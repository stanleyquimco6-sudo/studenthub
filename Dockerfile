# Use official PHP image with CLI
FROM php:8.3-cli

# Set working directory
WORKDIR /var/www/html

# Install system dependencies and PHP extensions in one layer
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    curl \
    libpq-dev \
    libzip-dev \
    && docker-php-ext-install pdo pdo_pgsql zip bcmath \
    && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy backend application files
COPY backend/ .

# Install PHP dependencies
RUN composer install --no-dev --optimize-autoloader --no-interaction

# Create necessary directories and set permissions
RUN mkdir -p storage/logs bootstrap/cache \
    && chmod -R 755 storage bootstrap/cache

# Generate application key if not exists
RUN if [ ! -f .env ]; then cp .env.example .env; fi

# Copy and run build script
COPY backend/render-build.sh /render-build.sh
RUN chmod +x /render-build.sh

# Expose port
EXPOSE 8000

# Run migrations and start the application
CMD ["/bin/sh", "-c", "php artisan migrate --force && php -S 0.0.0.0:8000 -t public"]
