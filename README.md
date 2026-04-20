FinalYearApp

Overview

FinalYearApp is a full‑stack platform designed to bridge a critical gap in academic research: the disconnect between discovering literature and locating the datasets that support it. Most existing applications focus on either books or datasets, but this project integrates both into a single workflow. By connecting to the Google Books API and the Harvard Dataverse API, FinalYearApp allows users to search, preview, and save resources across both domains. The application functions as a digital research workstation, enabling scholars to organize their findings and maintain personal collections of books and datasets in one place.

The system is built with a Django backend and a JavaScript frontend. This architecture provides a smooth, single‑page experience where users can interact with live external data without constant page reloads. The app emphasizes responsiveness, security, and usability, making it a distinctive tool for academic productivity.

Distinctiveness and Complexity

Distinctiveness

Project 1: Wiki
Wiki is essentially a Markdown‑based encyclopedia. It’s a CRUD app where users can create, edit, and search entries.My App is different because it doesn’t just store static text — it integrates live external APIs (Google Books and Harvard Dataverse) to fetch real‑time academic resources. Where Wiki is inward‑looking (user‑generated content only), FinalYearApp is outward‑looking, pulling in global repositories and normalizing them for researchers.

Project 2: Commerce
Commerce is an auction site where users buy and sell items. Its focus is on transactions, bids, and listings. My App, by contrast, is not transactional at all. It’s a productivity tool for academics. Instead of managing auctions, it manages research libraries. The “items” here are books and datasets, and the value lies not in commerce but in knowledge aggregation. This makes FinalYearApp distinctive in purpose and audience.

Project 3: Mail
Mail is an email client clone, focused on sending, receiving, and archiving messages. FinalYearApp is not about communication between users. It’s about connecting users with external knowledge sources. While Mail demonstrates asynchronous fetches and dynamic rendering of inboxes, My App applies those same techniques to a completely different domain: academic research. The complexity lies in handling two external APIs simultaneously, not just one internal mail API.

Project 4: Network
Network is a social media platform where users post, follow, and like. Its distinctiveness lies in social interaction. My App is the opposite: it’s not social, but scholarly. Instead of likes and follows, it provides structured libraries of books and datasets. The “network” here is between literature and data, not between people. This makes FinalYearApp distinctive because it serves a professional, academic workflow rather than a social one.

Project 5: Capstone (My App)
This is where My App shines. Unlike the earlier projects, which each demonstrate a single theme (CRUD, commerce, email, social), My App combines multiple advanced features:

Dual external API integration (Google Books + Harvard Dataverse).

Backend validation and normalization of heterogeneous data.

Asynchronous JavaScript with dynamic DOM rendering.

Secure authentication and CSRF protection.

A clear real‑world use case: bridging literature and datasets for researchers.

Distinctiveness in Summary
My App is distinctive because it is:

Purpose‑driven: built for academic researchers, not general consumers.

Integration‑focused: connects two external APIs, normalizes their data, and presents it consistently.

Workflow‑oriented: unites literature discovery and dataset management in one platform.

Technically advanced: combines backend validation, asynchronous frontend logic, and secure authentication.

Real‑world relevant: solves a genuine problem in research workflows, unlike the more illustrative projects before it.

Complexity

The complexity of FinalYearApp is evident in several areas:

Backend logic and data safety: Django models such as Library and Library_on_topic are tied to users with foreign keys. Custom validation prevents duplicate entries and ensures that URLs from the Harvard Dataverse API are safe and correctly formatted.

Asynchronous JavaScript: The frontend, implemented in app.js, manages fetch requests to both external APIs and Django endpoints. Asynchronous programming ensures smooth handling of delays, with loading states instead of frozen screens.

Dynamic rendering and event delegation: Search results are injected dynamically into the DOM. Event delegation allows a single listener to handle actions like save or delete across multiple generated items.

Security: CSRF protection is enforced for all AJAX requests. Django’s authentication system ensures that each user’s library remains private and secure.

Together, these elements demonstrate a level of complexity beyond a simple CRUD application. The combination of live external data, a reactive frontend, and a secure backend highlights the technical depth of the project.

File Structure and Contributions

manage.py: Django management script for running commands.

requirements.txt: Lists Python packages required, including Django and requests.

store/models.py: Defines core models such as User, Library, and Library_on_topic. These models enforce relationships and prevent duplicates.

store/views.py: Implements authentication, page rendering, and JSON endpoints for AJAX calls.

store/urls.py: Maps URL paths to corresponding views.

store/static/store/app.js: Contains frontend logic for fetching data, rendering HTML dynamically, and managing user libraries.

store/templates/layout.html
This is the base template for the entire application. It defines the global structure — navigation bar, footer, and consistent styling across all pages. Other templates extend from it, which means changes to layout or navigation only need to be made once here. It ensures a unified look and feel, and it’s where Bootstrap’s grid system and shared CSS are applied. Without this file, the app would lack cohesion across different views.

store/templates/index.html
This is the homepage and navigation hub. It introduces users to the application and provides links to the major features: searching books, searching datasets, viewing saved libraries, and managing accounts. It’s the entry point for new users and sets the tone for the app’s workflow. Unlike layout.html, which is structural, index.html is functional — it guides users into the core features.

store/templates/login.html and register.html
These are the authentication forms. They handle user login and registration, integrating with Django’s authentication system. Each form is styled for clarity and usability, with CSRF tokens included for security. They are critical because the app’s libraries are private to each user; without secure login and registration, the app couldn’t guarantee data privacy. These templates demonstrate your contribution to secure user management.

store/templates/books.html and topics.html
These serve as containers for search tools. They don’t hard‑code results; instead, they provide the structure where JavaScript (app.js) dynamically injects search results from Google Books and Harvard Dataverse. This separation of concerns — static HTML containers plus dynamic JS rendering — makes the frontend reactive and modular. These templates are distinctive because they enable live external data integration, unlike earlier CS50W projects that only display internal database content.

store/templates/topic_lib.html and book_lib.html
These templates display the user’s saved items. They show collections of datasets and books that the user has added to their personal library. Each template includes logic for empty states — helpful messages when a library has no items yet. This improves user experience by guiding them to start searching and saving. These files demonstrate your contribution to persistence and personalized content, ensuring that each user sees their own curated resources.

store/templates/error.html
This template provides user‑friendly error messages. Instead of showing raw server errors or blank pages, it gives clear feedback when something goes wrong — for example, if an API call fails or a page doesn’t exist. This improves professionalism and usability, making the app resilient to external API issues. It shows your attention to detail in handling edge cases gracefully.

Each of these files reflects direct contributions to both backend and frontend functionality, ensuring a cohesive system.

How to Run the Application

Clone the repository:

git clone https://github.com/Jganyo-dotcom/finalyearapp.git
cd finalyearapp

Create and activate a virtual environment:

python -m venv venv
source venv/bin/activate # macOS/Linux
venv\Scripts\activate # Windows

Install dependencies:

pip install -r requirements.txt

Apply database migrations:

python manage.py migrate

Run the development server:

python manage.py runserver

Visit the site at:

http://127.0.0.1:8000/store

Additional Information

Responsiveness: Built with Bootstrap’s grid system for mobile and desktop compatibility.

API error handling: Displays helpful messages if Google Books or Harvard Dataverse APIs are slow or unavailable.

Dual libraries: Maintains separate collections for books and datasets, with duplicate prevention.

Security: CSRF protection and authentication ensure safe, private user spaces.

This README provides a thorough justification for distinctiveness and complexity, as well as a detailed description of all files containing contributed code. It demonstrates how FinalYearApp satisfies the requirements outlined in the CS50W capstone specification.
