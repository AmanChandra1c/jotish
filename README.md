# ReactJS Assignment Application

This is a ReactJS application built with Vite, React Router, TailwindCSS v4, Recharts, and React-Leaflet.

## Running the Application

1. Make sure you have Node.js installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173/`

## Login Credentials

To access the application, use the following credentials on the Login page:

- **Username:** `testuser`
- **Password:** `Test123`

## Features & Endpoints

The application has 4 main screens and two bonus visualizations:

- **`/login`** - The initial login page.
- **`/list`** - Employee List page. Fetches data from a remote API. If the API fails or doesn't return data, dummy data is used.
- **`/details/:id`** - Employee Details page. Shows information about the selected employee and includes a Webcam component to capture a photo.
- **`/photo-result`** - Photo Result page. Displays the captured photo alongside the employee's details.
- **`/charts`** - A Bar Chart plotting the top 10 employee salaries using Recharts.
- **`/map`** - A Map visualization plotting the distinct cities of the employees using React-Leaflet.

## Remote REST API Information

The List page fetches data from the following REST API:

- **Endpoint URL:** `https://backend.jotish.in/backend_dev/gettabledata.php`
- **Method:** `POST`
- **Payload used for fetching:**
   ```json
   {
      "username": "test",
      "password": "123456"
   }
   ```
