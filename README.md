Project Overview

This project is a modern User Management Web Application called UserHub. It is designed to allow users to:

View a list of users dynamically
Search users by name
Add new users through a form
Display loading, error, and empty states
Provide a visually appealing and interactive UI
Core Functional Requirements
1. Fetch and Display Users
The application should use a public REST API (for example: JSONPlaceholder).
Fetch user data dynamically using the Fetch API or Axios.
Display users inside the #userList container.
Each user card should include:
Name
Email
City
2. Search Functionality
The search input (#search) should filter users in real time.
Filtering should be based on the user’s name.
If no matching users are found:
Show the "No users found" message.
3. Add User Feature
The form (#addUserForm) allows adding new users.
Input fields:
Name
Email
City
On submission:
Prevent default form reload.
Add the new user to the existing list.
Update UI instantly without refreshing.
Optionally send a POST request to an API.
4. Loading State
While fetching data:
Show the loading indicator (#loading).
Once data is loaded:
Hide the loading state.
5. Error Handling
If API request fails:
Show error message inside #error.
Ensure the app does not crash.
6. Dynamic User Count
Update the #totalUsers element dynamically.
It should reflect:
Total fetched users
Updated count after adding users
UI / UX Features
1. Animated Background
Floating shapes create a dynamic background.
Enhances visual appeal.
2. Navigation Bar
Displays application branding (UserHub)
Shows total user count
3. Hero Section
Contains title and description
Includes search bar with animation effects
4. Form Design
Modern input fields with icons
Focus and border animations
Structured layout with rows
5. User Cards Grid
Users displayed in responsive grid layout
Each card should include:
Name
Email
City
6. Status Messages
Loading state
Error state
No results state
7. Scroll Indicator
Shows scroll progress visually
Technical Implementation
Technologies Used
HTML for structure
CSS for styling and animations
JavaScript for logic and API handling
JavaScript Responsibilities
Fetch API data
Handle search filtering
Handle form submission
Update DOM dynamically
Manage UI states (loading, error, empty)
Suggested API

You can use:

https://jsonplaceholder.typicode.com/users

This provides:

Name
Email
Address (city)
Expected Workflow
Page loads
Show loading state
Fetch users from API
Display users in grid
Update total user count
User searches → filter results
User adds new user → update list and count
Handle errors if API fails
Deliverables

You are expected to provide:

Working web application
Clean and structured code (HTML, CSS, JS)
Functional API integration
Responsive and modern UI
Search and add-user features
Proper state handling (loading, error, empty)
Summary

This task demonstrates:

API integration skills
DOM manipulation
Event handling
UI/UX design
State management in vanilla JavaScript

live link

https://alfidoteck-task-3.vercel.app/

documantation link 

https://docs.google.com/document/d/176X2Be_jOas6A5KE2KTLE9cvUobfkM0QHR9R989W5vs/edit?usp=sharing
