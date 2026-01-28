# Volunteer-Management
Full-stack app to manage volunteers and help requests for community support and emergency situations (Node.js, Express, MongoDB, JS).
# Volunteer Management System (Rescue Operations)

A full-stack web application for coordinating volunteers and managing help requests during emergency and rescue operations. Built with Node.js, Express, MongoDB, and vanilla JavaScript frontend.

## 📋 Project Overview

This system enables efficient coordination between volunteers and people in need during emergency situations. It provides real-time tracking of help requests, volunteer assignments, and resource management with location-based filtering and priority classification.

## 🎯 Key Features

- **Help Request Management**: Create, track, and manage help requests with detailed information
- **Volunteer Coordination**: Register volunteers, track their specialties, and assign them to requests
- **Real-time Filtering**: Filter requests by location, status, and priority
- **Priority Classification**: Categorize requests by urgency level
- **Status Tracking**: Monitor request status from submission to completion
- **Location-based Organization**: Organize requests and volunteers by geographical areas
- **Specialty Matching**: Match volunteers to requests based on their skills and expertise
- **Contact Management**: Store and display contact information for quick communication

## 🏗️ Architecture

The project follows a layered MVC architecture with repository pattern:

```
Volunteer Management (Rescue)/
├── frontend/
│   ├── index.html        # Main UI (Hebrew RTL)
│   ├── app.js            # Frontend JavaScript logic
│   └── styles.css        # Styling and responsive design
│
├── controllers/          # Request handlers
│   ├── helpRequests.controller.js
│   ├── volunteers.controller.js
│   ├── locations.controller.js
│   ├── priorities.controller.js
│   ├── specialties.controller.js
│   ├── status.controller.js
│   └── users.controller.js
│
├── services/            # Business logic layer
│   ├── helpRequests.service.js
│   ├── volunteers.service.js
│   └── [other services...]
│
├── repositories/        # Data access layer
│   ├── db.js           # MongoDB connection
│   ├── repository.js   # Base repository
│   ├── helpRequests.repo.js
│   └── [other repositories...]
│
├── models/             # MongoDB schemas
│   ├── HelpRequest.model.js
│   ├── Volunteer.model.js
│   ├── Location.model.js
│   ├── Priority.model.js
│   ├── Specialty.model.js
│   └── Status.model.js
│
├── routers/            # API route definitions
│   └── [route files...]
│
└── server.js           # Express app entry point
```

## 🚀 Technologies Used

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js 5.2
- **Database:** MongoDB with Mongoose ODM 9.1
- **Environment Variables:** dotenv
- **CORS:** Enabled for cross-origin requests
- **Auto-binding:** auto-bind package for method binding

### Frontend
- **HTML5** with Hebrew RTL support
- **Vanilla JavaScript** (no frameworks)
- **CSS3** with responsive design
- **Fetch API** for HTTP requests

### Database Schema
- MongoDB with Mongoose schemas
- Embedded documents for nested objects (location, status, priority)
- References for volunteer assignments
- Unique constraints on critical fields

## 📦 Prerequisites

- **Node.js** 14.x or higher
- **MongoDB** 4.x or higher (local or cloud instance like MongoDB Atlas)
- **npm** or **yarn** package manager

## ⚙️ Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Volunteer Management (Rescue)"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/volunteer_rescue_db
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/volunteer_rescue_db

# Optional: Node Environment
NODE_ENV=development
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas:**
Ensure your connection string is correctly configured in `.env`

### 5. Run the Application

**Start the server:**
```bash
npm start
```

The server will run on `http://localhost:3000`

**Access the frontend:**
Open `frontend/index.html` in a browser or serve it through a static file server.

## 🗄️ Database Structure

### Collections

#### HelpRequests
```javascript
{
  location: { code: Number, name: String },
  description: String,
  contactPhone: String,
  status: { code: Number, name: String },
  peopleCount: Number,
  priority: { code: Number, name: String },
  volunteerId: ObjectId (ref: Volunteer)
}
```

#### Volunteers
```javascript
{
  firstName: String,
  lastName: String,
  phone: String,
  personalCode: String (unique),
  specialties: [Number]
}
```

#### Locations
```javascript
{
  code: Number,
  name: String
}
```

#### Priorities
```javascript
{
  code: Number,
  name: String
}
```

#### Specialties
```javascript
{
  code: Number,
  name: String
}
```

#### Statuses
```javascript
{
  code: Number,
  name: String
}
```

## 🌐 API Endpoints

### Help Requests
- `GET /api/helpRequests` - Get all help requests
- `GET /api/helpRequests/:id` - Get specific request
- `POST /api/helpRequests` - Create new request
- `PUT /api/helpRequests/:id` - Update request
- `DELETE /api/helpRequests/:id` - Delete request

### Volunteers
- `GET /api/volunteers` - Get all volunteers
- `GET /api/volunteers/:id` - Get specific volunteer
- `POST /api/volunteers` - Register new volunteer
- `PUT /api/volunteers/:id` - Update volunteer
- `DELETE /api/volunteers/:id` - Delete volunteer

### Reference Data
- `GET /api/locations` - Get all locations
- `GET /api/priorities` - Get all priority levels
- `GET /api/specialties` - Get all volunteer specialties
- `GET /api/statuses` - Get all request statuses
- `GET /api/users` - Get all users

### Request/Response Examples

**Create Help Request:**
```bash
POST /api/helpRequests
Content-Type: application/json

{
  "location": { "code": 1, "name": "תל אביב" },
  "description": "דרוש סיוע רפואי",
  "contactPhone": "050-1234567",
  "status": { "code": 1, "name": "ממתין" },
  "peopleCount": 2,
  "priority": { "code": 3, "name": "דחוף" }
}
```

**Register Volunteer:**
```bash
POST /api/volunteers
Content-Type: application/json

{
  "firstName": "משה",
  "lastName": "כהן",
  "phone": "052-9876543",
  "personalCode": "123456789",
  "specialties": [1, 3]
}
```

## 🎨 Frontend Features

### User Interface
- **Hebrew RTL Layout**: Fully localized interface
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Filtering**: Filter by location, status, and priority
- **Dynamic Loading**: Async data loading with loading indicators
- **Interactive Cards**: Visual representation of help requests
- **Status Colors**: Color-coded priority and status indicators

### Key UI Components
- Help request list with detailed cards
- Filter section with dropdowns
- Loading spinner for async operations
- Responsive grid layout

## 🔧 Development

### Running in Development Mode

With nodemon (install globally first):
```bash
npm install -g nodemon
nodemon server.js
```

### Project Structure Best Practices

- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic
- **Repositories**: Handle database operations
- **Models**: Define data schemas
- **Routers**: Define API routes

### Code Style
- Use `const` and `let` (no `var`)
- Async/await for asynchronous operations
- Error handling in try-catch blocks
- Consistent naming conventions

## 🧪 Testing

### Manual Testing with cURL

**Get all help requests:**
```bash
curl http://localhost:3000/api/helpRequests
```

**Create a new volunteer:**
```bash
curl -X POST http://localhost:3000/api/volunteers \
  -H "Content-Type: application/json" \
  -d '{"firstName":"David","lastName":"Levi","phone":"054-1111111","personalCode":"987654321","specialties":[1]}'
```

### Recommended Testing Tools
- **Postman**: For API testing
- **MongoDB Compass**: For database visualization
- **Browser DevTools**: For frontend debugging

## 📊 Sample Data

### Initial Setup Data

**Locations:**
- תל אביב (Tel Aviv)
- ירושלים (Jerusalem)
- חיפה (Haifa)
- באר שבע (Be'er Sheva)

**Priorities:**
- רגיל (Normal)
- בינוני (Medium)
- דחוף (Urgent)
- קריטי (Critical)

**Statuses:**
- ממתין (Pending)
- בטיפול (In Progress)
- הושלם (Completed)
- בוטל (Cancelled)

**Specialties:**
- עזרה ראשונה (First Aid)
- חילוץ (Rescue)
- הובלה (Transportation)
- תמיכה נפשית (Psychological Support)

## 🔐 Security Considerations

⚠️ **Important**: This is a basic implementation. For production use, implement:

- User authentication and authorization (JWT, OAuth)
- Input validation and sanitization
- Rate limiting
- HTTPS/SSL certificates
- Environment variable security
- Database access control
- CORS restrictions
- Password hashing (if user authentication is added)
- SQL/NoSQL injection prevention
- XSS protection

## 🚀 Deployment

### Local Deployment
Follow the installation steps above.

### Cloud Deployment Options

**Heroku:**
1. Create a `Procfile`: `web: node server.js`
2. Set environment variables in Heroku dashboard
3. Connect MongoDB Atlas

**Railway/Render:**
1. Connect GitHub repository
2. Set environment variables
3. Use MongoDB Atlas for database

**DigitalOcean/AWS:**
1. Set up Node.js environment
2. Install MongoDB or use Atlas
3. Configure reverse proxy (nginx)
4. Set up SSL certificates

## 🔄 Common Issues & Solutions

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongod --version

# Check connection string in .env
# For local: mongodb://localhost:27017/volunteer_rescue_db
# For Atlas: mongodb+srv://...
```

### Port Already in Use
```bash
# Change PORT in .env file
# Or kill the process using the port (Windows):
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:3000 | xargs kill -9
```

### CORS Errors
- Ensure CORS is enabled in `server.js`
- Check frontend is making requests to correct URL

## 📝 Future Enhancements

- [ ] User authentication and role-based access control
- [ ] Real-time notifications (WebSocket/Socket.io)
- [ ] SMS/Email notifications for volunteers
- [ ] Mobile app (React Native/Flutter)
- [ ] Map integration for location visualization
- [ ] Volunteer scheduling and availability calendar
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] PDF report generation
- [ ] Image upload for help requests
- [ ] Chat system between volunteers and requesters
- [ ] Volunteer rating system
- [ ] Push notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is a humanitarian/emergency response tool. Please specify appropriate license for your use case.

## 👥 Support

For questions, issues, or suggestions:
- Open an issue in the repository
- Contact the development team

## 🏃‍♂️ Quick Start Guide

```bash
# 1. Clone and install
git clone <repo-url>
cd "Volunteer Management (Rescue)"
npm install

# 2. Configure environment
echo "PORT=3000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/volunteer_rescue_db" >> .env

# 3. Start MongoDB
mongod

# 4. Start server
npm start

# 5. Open frontend
# Open frontend/index.html in browser
# Or use: python -m http.server 8000 (in frontend folder)
```

---

**Built with ❤️ for emergency response and humanitarian aid**

*System designed to save lives and coordinate community support during crisis situations*
