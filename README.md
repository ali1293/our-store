# Our Store

An online store built with React, Laravel, and MySQL.

Customers can browse products, add them to a cart, and place orders.
Admins can manage products, upload photos, and update order statuses.



## Project Structure

- `frontend/` — React storefront and admin dashboard.
- `train/` — Laravel API for products, accounts, and orders.

## Requirements

- PHP and Composer for the Laravel backend
- Node.js and npm for the React frontend
- MySQL for the database

## Run Locally

### 1. Set up the Laravel backend

Open PowerShell in the project folder and run:

```powershell
cd train
composer install
Copy-Item .env.example .env
php artisan key:generate
```

Start MySQL and create a database named `ecommerce`. Open `train/.env` and set these values. Use your own MySQL username and password.

```dotenv
APP_URL=http://127.0.0.1:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

Then, in the same terminal, run:

```powershell
php artisan migrate
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

Leave this terminal running. You can check the API at http://127.0.0.1:8000/api/products. An empty list is normal on a fresh database.

### 2. Start the React frontend

Open a second PowerShell terminal in the project folder and run:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite to view the store.
