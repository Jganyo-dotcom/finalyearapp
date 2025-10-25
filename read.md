 Topic & Book Library Web Application
This web application allows users to search for academic datasets and books using external APIs, preview the results, and add selected entries to a personal library. It integrates the Harvard Dataverse API for datasets and the Google Books API for book information. Users can interact with the interface through search boxes and predefined buttons, and securely store selected items via CSRF-protected POST requests to the backend.



 Distinctiveness and Complexity
Why this project stands out:

Dual API Integration: The application connects to both Harvard Dataverse and Google Books, handling different data formats and endpoints.

Dynamic DOM Manipulation: JavaScript is used extensively to build and update the interface based on user input and API responses.

Secure Data Handling: CSRF tokens are used to protect POST requests when adding items to the library.

Interactive UI: Users can search by keyword or click predefined buttons to fetch and display results in real time.

Error Handling and Validation: Alerts and fallback values ensure a smooth user experience even when data is missing or malformed.

These features demonstrate both distinctiveness (multi-source integration, real-time interactivity) and complexity (asynchronous data handling, secure backend communication, dynamic rendering).

 File Overview
File/Folder	Description
store.js	Main JavaScript logic for search, API calls, DOM updates, and library interactions.
views.py	Django backend logic for handling POST requests to store book and topic data.
models.py	Defines database schema for storing book and topic entries.
templates/	Contains HTML templates for rendering the frontend.
static/	Holds static assets like CSS and JS files.
requirements.txt	Lists Python packages needed to run the app.
README.md	Project documentation and setup instructions.
🚀 How to Run the Application
Clone the repository

bash
git clone https://github.com/yourusername/library-app.git
cd library-app
Set up a virtual environment (optional but recommended)

bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
Install dependencies

bash
pip install -r requirements.txt
Run migrations and start the server

bash
python manage.py migrate
python manage.py runserver
Access the app Open your browser and go to http://127.0.0.1:8000/stores

 Requirements
Your requirements.txt should include:

Code
Django>=4.0
requests
Add any other packages you use in your backend.

 Additional Notes
All search results are rendered dynamically using JavaScript and appended to the DOM.

The "Add to Library" buttons trigger secure POST requests to store selected items.

The application is designed to be extensible—additional APIs or resource types can be added with minimal changes.

