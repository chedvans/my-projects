# my-project


Volunteer Management System - Backend
📝 Overview
A robust Backend system designed to coordinate between volunteers and individuals seeking assistance. The system manages help requests, volunteer profiles, and the assignment process to ensure efficient community support.

🚀 Key Features
The system provides a comprehensive API to support the following client-side functionalities:

1. Help Requests Dashboard
Dynamic Filtering: Ability to list and filter help requests by Location, Status, or Priority Level.

Request Details: Detailed view of specific help requests.

2. Volunteer Assignment Logic
Volunteer Matching: Integrated "I Volunteer" functionality that connects a specific volunteer to a request.

Status Tracking: Automatically updates request status to "In Progress" once a volunteer is assigned.

Volunteer Management:

Existing Volunteers: Verification via unique Personal ID.

New Volunteer Onboarding: Registration flow that generates a unique identification code for new users.

🛠 Tech Stack
Server-side: Node.js, Express.js

Database: MongoDB

Architecture: Repository Pattern & Service Layer

📋 API Endpoints (Examples)
GET /api/requests - Fetch all help requests with filtering options.

POST /api/volunteers - Register a new volunteer.

PATCH /api/requests/:id/assign - Assign a volunteer to a specific request.
