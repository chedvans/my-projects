// services\service.js
class Service {
    constructor(repo) {
        this.repo = repo;
    }

    async getAll(query) {
        return await this.repo.getAll(query);
    }

    async getById(id) {
        return await this.repo.getById(id);
    }

    async insert(data) {
        return await this.repo.insert(data);
    }

    async update(id, data) {
        return await this.repo.update(id, data);
    }

    async delete(id) {
        return await this.repo.delete(id);
    }
}

module.exports = Service;