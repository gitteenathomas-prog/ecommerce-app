# Installation Setup

git clone https://github.com/gitteenathomas-prog/ecommerce-app

cd ecommerce-app

# Install dependencies

npm install

# Configure environment variables for the project

PORT=5000

JWT_SECRET=iHaveaSuperFamily@123

DB_HOST=localhost

DB_NAME=ecommerce

DB_USER=root

DB_PASS=

# Setup the database

-- Ensure that your mysql is running

-- Create a database as named in .env file

-- Sequelize will automatically sync models and create tables accordingly on server start

# Tables includes

1.users

2.products

3.carts

4.orders

5.orderitems

# Run the project

npm start

# Postman collection to check the endpoints

You can test the endpoints with the provided collection of Postman.
[Download Postman Collection](./postman/ecommerce-api.postman_collection.json)
