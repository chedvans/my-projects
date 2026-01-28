// repositories\repository.js
const autoBind = require( 'auto-bind' ).default;;
const db = require('../repositories/db');

class Repository {
    constructor(model) {
        this.model = model;
        autoBind(this);
    }

      // שליפת כל הנתונים
    async getAll(query = {}) {
        try {
            return await this.model.find(query);
        } catch (error) {
            console.error('Error in getAll:', error);
            throw new Error('Could not retrieve data');
        }
    }

    // שליפת פריט בודד לפי מזהה (ID)
    async getById(id) {
        try {
            const item = await this.model.findById(id);
            if (!item) {
                const error = new Error('Item not found');
                error.statusCode = 404;
                throw error;
            }
            return item;
        } catch (error) {
            console.error('Error in getById:', error);
            throw error;
        }
    }

    // יצירת פריט חדש
    async insert(data) {
        try {
            return await this.model.create(data);
        } catch (error) {
            console.error('Error in insert:', error);
            throw new Error('Could not create item');
        }
    }

    // עדכון פריט קיים
    async update(id, data) {
        try {
            const item = await this.model.findByIdAndUpdate(id, data, { new: true });
            if (!item) throw new Error('Item not found');
            return item;
        } catch (error) {
            console.error('Error in update:', error);
            throw error;
        }
    }

    // מחיקת פריט
    async delete(id) {
        try {
            const item = await this.model.findByIdAndDelete(id);
            if (!item) throw new Error('Item not found');
            return { deleted: true, item };
        } catch (error) {
            console.error('Error in delete:', error);
            throw error;
        }
    }
}

module.exports = Repository;
