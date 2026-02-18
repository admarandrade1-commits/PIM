FROM php:8.2-cli

RUN apt-get update && apt-get install -y \
    libpq-dev \
    unzip \
    && docker-php-ext-install pdo_pgsql \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

COPY composer.json composer.lock ./
RUN composer install --optimize-autoloader --no-scripts

COPY . .
RUN composer dump-autoload --optimize

RUN php artisan config:clear

EXPOSE 3001

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=3001"]
