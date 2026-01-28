// controllers\controller.js
const autoBind = require('auto-bind').default;

class Controller {
    constructor(service) {
        this.service = service;
        autoBind(this);
    }

    async getAll(req, res, next) {
        try {
            const query = req.query || {};
            const response = await this.service.getAll(query);
            
            // בדיקה אם יש statusCode
            if (response && response.statusCode) {
                return res.status(response.statusCode).json(response);
            } else {
                return res.status(200).json({ data: response });
            }
        } catch (e) {
            console.error('Error in getAll:', e);
            next(e);
        }
    }

    async get(req, res, next) {
        const { id } = req.params;
        try {
            const response = await this.service.getById(id);
            
            if (response && response.statusCode) {
                return res.status(response.statusCode).json(response);
            } else {
                return res.status(200).json({ data: response });
            }
        } catch (e) {
            next(e);
        }
    }

    async insert(req, res, next) {
        try {
            const response = await this.service.insert(req.body);
            
            if (response && response.statusCode) {
                return res.status(response.statusCode).json(response);
            } else {
                return res.status(201).json({ data: response });
            }
        } catch (e) {
            next(e);
        }
    }

    async update(req, res, next) {
        const { id } = req.params;
        try {
            const response = await this.service.update(id, req.body);
            
            if (response && response.statusCode) {
                return res.status(response.statusCode).json(response);
            } else {
                return res.status(200).json({ data: response });
            }
        } catch (e) {
            next(e);
        }
    }

    async delete(req, res, next) {
        const { id } = req.params;
        try {
            const response = await this.service.delete(id);
            
            if (response && response.statusCode) {
                return res.status(response.statusCode).json(response);
            } else {
                return res.status(200).json({ data: response });
            }
        } catch (e) {
            next(e);
        }
    }
}

module.exports = Controller;