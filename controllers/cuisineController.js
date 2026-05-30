/** Cuisine module — reuses factory CRUD (see factory/handlerFactory.js). */
const Cuisine = require('../models/Cuisine');
const factory = require('../factory/handlerFactory');

exports.getAllCuisines = factory.getAll(Cuisine);
exports.getCuisine = factory.getOne(Cuisine);
exports.createCuisine = factory.createOne(Cuisine);
exports.updateCuisine = factory.updateOne(Cuisine);
exports.deleteCuisine = factory.deleteOne(Cuisine);
