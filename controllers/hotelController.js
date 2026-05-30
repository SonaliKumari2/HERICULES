/**
 * Hotel module — Factory pattern wiring only.
 * All CRUD logic lives in factory/handlerFactory.js; this file only passes Hotel model.
 *
 * exports.deleteHotel = factory.deleteOne(Hotel);  // same pattern for all 4 modules
 */
const Hotel = require('../models/Hotel');
const factory = require('../factory/handlerFactory');

exports.getAllHotels = factory.getAll(Hotel);
exports.getHotel = factory.getOne(Hotel);
exports.createHotel = factory.createOne(Hotel);
exports.updateHotel = factory.updateOne(Hotel);
exports.deleteHotel = factory.deleteOne(Hotel);
