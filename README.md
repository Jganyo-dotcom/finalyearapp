FinalYearApp
Overview
FinalYearApp is a full‑stack tool built to solve a common problem in research: the disconnect between finding literature and finding the datasets that support it. Most applications focus on one or the other, but this platform bridges that gap. It allows users to search for, organize, and track both published books (via the Google Books API) and research datasets (via the Harvard Dataverse API) in one place.

The app functions like a digital research workstation. Users can run real‑time searches, preview academic summaries, and save resources to their personal collections. By combining a Django backend with a JavaScript frontend, the application delivers a smooth, single‑page experience without constant reloads.

Distinctiveness and Complexity
Distinctiveness
FinalYearApp stands apart from standard CS50W projects such as Network or Commerce because of its specialized objective and data integration. While those projects focus on social interaction or e‑commerce, this app is a productivity and data‑aggregation tool for academic research.

Its distinctiveness comes from dual API integration. Instead of relying only on an internal database, FinalYearApp connects to two large external repositories: Harvard Dataverse and Google Books. The backend normalizes data from both sources, while the frontend presents it consistently. The dual‑library system allows users to manage books and datasets separately, each with unique metadata and relationships.

Complexity
The project’s complexity is evident in several areas:

Backend logic and data safety: Django models (Library and Library_on_topic) are tied to users with foreign keys. Custom logic prevents duplicate entries and validates URLs from the Harvard API to ensure they are safe and correctly formatted.

Asynchronous JavaScript: The frontend, powered by app.js, manages fetch requests to external APIs and Django endpoints. Asynchronous programming ensures smooth handling of delays, with loading states instead of frozen screens.

Dynamic rendering and event delegation: Search results are built dynamically in the DOM. Event delegation allows one listener to handle actions like save or delete across multiple generated items.

Security: CSRF protection is enforced for all AJAX requests. Django’s authentication system ensures that each user’s library remains private and secure.

By combining live external data, a reactive frontend, and a secure backend, FinalYearApp goes far beyond a standard CRUD application.

File Structure and Contents
manage.py: Django management script

requirements.txt: Python packages required (Django, requests)

store/models.py: Defines User, Library, and Library_on_topic models

store/views.py: Handles authentication, page rendering, and JSON requests

store/urls.py: Maps URL paths to views

store/static/store/app.js: Frontend logic for fetching data, rendering HTML, and managing libraries

store/templates/layout.html: Base template with navigation and styling

store/templates/index.html: Homepage and navigation hub

store/templates/login.html and register.html: User authentication forms

store/templates/books.html and topics.html: Containers for search tools where JavaScript injects results

store/templates/topic_lib.html and book_lib.html: Display user’s saved items, with empty‑library messages

store/templates/error.html: Displays error messages when something goes wrong

How to Run the Application
Clone the repository

Code
git clone https://github.com/Jganyo-dotcom/finalyearapp.git
cd finalyearapp
Create and activate a virtual environment

Code
python -m venv venv
source venv/bin/activate # macOS/Linux
venv\Scripts\activate # Windows
Install dependencies

Code
pip install -r requirements.txt
Apply database migrations

Code
python manage.py migrate
Run the development server

Code
python manage.py runserver
Visit the site at

Code
http://127.0.0.1:8000/store
Additional Information
Responsiveness: Built with Bootstrap’s grid system for mobile and desktop compatibility.

API error handling: If Google Books or Harvard Dataverse APIs are slow or unavailable, the app displays helpful messages instead of breaking.

Dual libraries: Separate collections for books and datasets, with duplicate prevention.

Security: CSRF protection and authentication ensure safe, private user spaces.
