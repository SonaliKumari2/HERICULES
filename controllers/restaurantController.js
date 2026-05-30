/** Restaurant module — reuses factory CRUD (see factory/handlerFactory.js). */
const Restaurant = require('../models/Restaurant');
const factory = require('../factory/handlerFactory');

exports.getAllRestaurants = factory.getAll(Restaurant);
exports.getRestaurant = factory.getOne(Restaurant);
exports.createRestaurant = factory.createOne(Restaurant);
exports.updateRestaurant = factory.updateOne(Restaurant);
exports.deleteRestaurant = factory.deleteOne(Restaurant);
