# Assignment Tracker

**INFR3120U – Web and Scripting Programming**  
**Assignment 3 – Individual Project**  
**Project Name:** Assignment Tracker  
**Student:** Jovitha Dogga  
**University:** Ontario Tech University

## Project Overview

Assignment Tracker is a web application I created to help university students keep track of their assignments in one place. It allows users to add assignments, view their details, update their information, and delete assignments when they are no longer needed.

The application was built using Node.js, ExpressJS, MongoDB Atlas, EJS, and Bootstrap.

**Live Website:** https://assignment-tracker-t5t7.onrender.com/

**GitHub Repository:** https://github.com/Jovitha-Dogga/Assignment_3_Assignment_Tracker

## Features

- Home page with a short introduction and a button to view assignments.
- Navigation bar and footer shared across the pages.
- View a list of all saved assignments.
- Add new assignments.
- View individual assignment details.
- Edit existing assignments.
- Delete assignments after viewing a confirmation page.
- Set assignment priorities (Low, Medium, High).
- Track assignment progress (Not Started, In Progress, Completed).
- Responsive layout using Bootstrap 5.
- Custom error pages for missing pages and server errors.

## Technologies Used

- **Node.js** – Used to run the application.
- **ExpressJS** – Used to handle routes and application requests.
- **MongoDB Atlas** – Used to store assignment information.
- **Mongoose** – Used to connect to and work with the MongoDB database.
- **EJS** – Used to create the application's pages.
- **Bootstrap 5** – Used to help with the page layout and styling.
- **Font Awesome** – Used for icons.

## Database Information

The application uses a MongoDB collection called `assignments`.

Each assignment stores the following information:

- Title
- Course
- Description
- Due date
- Priority
- Status

## Running the Project Locally

1. Download or clone the GitHub repository.
2. Open the project folder in a terminal.
3. Install the required packages:

   `npm install`

4. Create a `.env` file in the main project folder.
5. Add your MongoDB connection string to the `.env` file:

   `MONGODB_URI=your_mongodb_connection_string`

6. Start the application using the appropriate start script in `package.json`.
7. Open `http://localhost:3000` in your browser.

## Deployment

The application is hosted using Render, and the database is hosted through MongoDB Atlas.

The MongoDB connection string is configured as an environment variable in Render rather than being written directly into the application code.

The MongoDB Atlas network access settings allow connections from Render because its outbound IP addresses can change.

**Note:** The free Render service may go to sleep after a period of inactivity, so the first visit after it has been inactive may take a little longer to load.

## Security

Database credentials are stored in a `.env` file and are not included in the public GitHub repository.

The `.gitignore` file excludes `.env` and `node_modules` from being uploaded. An `.env.example` file is included as a template without any actual database credentials.

## Additional Notes

The application was created as an individual project for INFR3120U Assignment 3. The custom CSS is located in `public/css/style.css`. Bootstrap 5 and Font Awesome are included through their CDN links.