/** Monument module — reuses factory CRUD (see factory/handlerFactory.js). */
const Monument = require('../models/Monument');
const factory = require('../factory/handlerFactory');

exports.getAllMonuments = factory.getAll(Monument);
exports.getMonument = factory.getOne(Monument);
exports.createMonument = factory.createOne(Monument);
exports.updateMonument = factory.updateOne(Monument);
exports.deleteMonument = factory.deleteOne(Monument);
