// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connect } = require('./repositories/db');

const helpRequestRoutes = require('./routers/helpRequests.router');
const volunteerRoutes = require('./routers/volunteers.router');
const locationsRouter = require('./routers/locations.router');
const prioritiesRouter = require('./routers/priorities.router');
const specialtiesRouter = require('./routers/specialties.router');
const statusRouter = require('./routers/status.router');
const usersRouter = require('./routers/users.router');

const app = express();
const PORT = process.env.PORT || 3000;

connect();

app.use(cors());

// middleware
app.use(express.json());

// routes
app.use('/api/helpRequests', helpRequestRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/locations', locationsRouter);
app.use('/api/priorities', prioritiesRouter);
app.use('/api/specialties', specialtiesRouter);
app.use('/api/statuses', statusRouter)
app.use('/api/users', usersRouter);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
