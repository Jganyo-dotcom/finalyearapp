FinalYearApp
Overview

FinalYearApp is a full-stack web application designed to assist students and researchers in discovering, organizing, and managing academic resources. Built using Django for the backend and vanilla JavaScript for the frontend, the project integrates two external APIs: Harvard Dataverse for datasets and Google Books API for book information. The application allows users to perform dynamic searches for both books and research datasets, view results in a visually organized manner, and save items to personal libraries. By combining multiple sources of academic information in a single platform, FinalYearApp provides a streamlined, research-focused experience that is both practical and user-friendly.

Users can log in or register to access their personal accounts. Once authenticated, they can search topics or books using dedicated search boxes or predefined category buttons. The search results are displayed dynamically, allowing users to preview, explore, and add items to their libraries without refreshing the page. The app also provides the ability to delete items, ensuring users maintain complete control over their personal collections.

Distinctiveness and Complexity

Distinctiveness:

FinalYearApp is distinctive because it goes beyond a typical CRUD application or standard student project. It combines two major external APIs to offer a dual-functionality platform: managing both research datasets and books. Most projects in CS50W involve simple database-driven operations; this project integrates external data sources in real-time and dynamically renders them on the client side. Additionally, it provides a dual-library system, one for books and one for research topics, allowing users to organize different types of resources independently.

Complexity:

The project’s complexity arises from both the backend and frontend components. On the backend, multiple Django models (Library and Library_on_topic) handle user-specific data, while views manage authentication, AJAX requests, duplicate prevention, and data validation. The backend also parses URLs from API responses to ensure stored links are functional and safe. On the frontend, dynamic JavaScript renders search results, creates HTML elements on-the-fly, and manages asynchronous communication with the server using fetch and CSRF tokens. Event delegation handles user interactions, allowing seamless addition of items to the library and providing a smooth, interactive experience.

Furthermore, the app implements real-time updates, user-specific filtering, and interactive interfaces, which significantly increase its architectural and implementation complexity compared to standard course projects. The combination of external API integration, multiple relational database models, dynamic frontend rendering, and user authentication makes this project both distinctive and complex in the context of CS50W.

File Structure and Contents

manage.py – Django management script.

requirements.txt – Contains all Python packages required to run the application (e.g., Django, requests).

store/models.py – Defines database models: User, Library for books, and Library_on_topic for datasets.

store/views.py – Contains all view functions, including page rendering, user authentication, adding/deleting items, and handling JSON POST requests from the frontend.

store/urls.py – Maps URL paths to view functions.

store/static/store/app.js – Handles frontend logic: fetching search results from APIs, dynamically creating HTML elements, handling library additions, and sending AJAX POST requests.

store/templates/ – Contains HTML templates for index, topics, books, libraries, login, registration, and error pages.

How to Run the Application

Clone the repository:

git clone https://github.com/Jganyo-dotcom/finalyearapp.git
cd finalyearapp


Create and activate a virtual environment:

python3 -m venv venv
source venv/bin/activate       # macOS/Linux
venv\Scripts\activate          # Windows


Install dependencies:

pip install -r requirements.txt


Apply database migrations:

python manage.py migrate


Run the development server:

python manage.py runserver


Open your browser and navigate to:

http://127.0.0.1:8000/

Additional Information

Dual Libraries: Users can maintain separate libraries for books and research topics. Each library is user-specific and prevents duplicate entries.

Dynamic Search: All search results are fetched in real-time from external APIs and rendered dynamically using JavaScript without page reloads.

Security: The app uses CSRF tokens for AJAX requests and ensures user authentication for library management.

Practical Use: This application is designed for academic research and demonstrates how multiple APIs can be combined in a single platform.

Future Enhancements: Features such as WebSocket-based real-time updates, advanced filtering, and user notes could be added to further enhance the system.

FinalYearApp demonstrates a highly interactive full-stack application that is both practical and technically challenging. Its integration of multiple external APIs, dynamic frontend rendering, dual-library management, and user authentication make it a complex and distinctive project well-suited to satisfy the CS50W final project requirements.