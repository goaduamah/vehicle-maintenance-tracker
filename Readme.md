# Vehicle Maintenance Tracker

## About

This is a web application I created for INFR3120 Assignment 3. The idea behind it is to make it easier to keep track of vehicle maintenance and how much money is being spent on servicing a vehicle.

Users can add maintenance records, view their records, make changes and delete records when they are no longer needed.

## What the App Can Do

- Add new maintenance records
- View all saved records
- Edit existing records
- Delete records with a confirmation message
- Search for a maintenance record
- Filter records by service type
- View the total number of records on the dashboard
- See the total amount spent on maintenance

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- EJS
- HTML and CSS
- Bootstrap

## How to Run the Project

1. Download or clone the project.
2. Open the project folder in VS Code.
3. Open the terminal and run:

   `npm install`

4. Create a `.env` file in the main project folder and add your MongoDB connection string:

   `MONGO_URI=your_mongodb_connection_string`

5. Start the application:

   `npm start`

6. Open your browser and go to `http://localhost:3000`.

## Database

The project uses MongoDB Atlas to save the maintenance records. The database connection is kept in a separate configuration file, and the connection string is stored in `.env`.

## Project

Created for INFR3120 Assignment 3.