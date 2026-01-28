// controllers/users.controller.js
const Controller = require('./controller');
const usersService = require('../services/users.service');

class UsersController extends Controller {
    constructor() {
        super(usersService); 
    }
}

module.exports = new UsersController();