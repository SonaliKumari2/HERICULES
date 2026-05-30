/**
 * =============================================================================
 * FACTORY DESIGN PATTERN (Creational)
 * =============================================================================
 * Problem: 4 modules (Hotel, Restaurant, Cuisine, Monument) each need identical
 *   CRUD logic → 4 × 5 = 20 functions with duplicated pagination/filter/error code.
 *
 * Solution: Generic factory functions that accept a Mongoose Model and return
 *   specialized handlers. Adding a module = pass a new Model (no copy-paste).
 *
 * Code reduction: ~75% less repeated controller logic (20 handlers → 5 shared + wiring).
 *
 * Factory vs Singleton: Factory creates NEW handler closures per model.
 *   Singleton (e.g. config/db.js) keeps ONE shared instance (DB connection).
 *
 * Interview: "Why not copy-paste?" → One bug fix in deleteOne fixes all modules.
 * =============================================================================
 */
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// Query keys used for pagination/sort/search — not MongoDB document fields
const EXCLUDED_QUERY = ['page', 'limit', 'sort', 'search', 'fields'];

const getSearchableFields = (Model) =>
  ['name', 'title', 'description', 'city', 'state', 'category', 'cuisineType'].filter(
    (f) => Model.schema.path(f)
  );

/**
 * Dynamic filtering — build MongoDB filter from query string (no hardcoded routes).
 * Example: GET /api/hotels?city=Delhi&rating=4  →  { city: 'Delhi', rating: 4 }
 * search= keyword → regex on name/description (case-insensitive).
 */
const buildFilter = (query, Model) => {
  const filter = { ...query };
  EXCLUDED_QUERY.forEach((k) => delete filter[k]);

  Object.keys(filter).forEach((key) => {
    if (filter[key] === '' || filter[key] == null) delete filter[key];
    else if (['rating', 'price'].includes(key)) filter[key] = Number(filter[key]);
  });

  if (query.search) {
    const regex = new RegExp(query.search, 'i');
    const or = getSearchableFields(Model).map((field) => ({ [field]: regex }));
    if (or.length) filter.$or = or;
  }

  return filter;
};

/**
 * getAll(Model) — list with skip/limit pagination + dynamic filters.
 * Returns: totalResults, totalPages, currentPage, data
 * (Cursor-based pagination is more efficient at huge scale; skip/limit fits this app.)
 */
exports.getAll = (Model) =>
  catchAsync(async (req, res) => {
    const currentPage = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const skip = (currentPage - 1) * limit;

    const filter = buildFilter(req.query, Model);

    let query = Model.find(filter);
    query = req.query.sort
      ? query.sort(req.query.sort.split(',').join(' '))
      : query.sort('-createdAt');

    const totalResults = await Model.countDocuments(filter);
    const data = await query.skip(skip).limit(limit);

    res.status(200).json({
      status: 'success',
      totalResults,
      totalPages: Math.ceil(totalResults / limit) || 1,
      currentPage,
      results: data.length,
      data,
    });
  });

exports.getOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return next(new AppError('Resource not found', 404));
    res.status(200).json({ status: 'success', data: doc });
  });

exports.createOne = (Model) =>
  catchAsync(async (req, res) => {
    const doc = await Model.create(req.body);
    res.status(201).json({ status: 'success', data: doc });
  });

exports.updateOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return next(new AppError('Resource not found', 404));
    res.status(200).json({ status: 'success', data: doc });
  });

/**
 * deleteOne(Model) — shared delete; wired per module as:
 *   exports.deleteHotel = factory.deleteOne(Hotel);
 */
exports.deleteOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return next(new AppError('Resource not found', 404));
    res.status(204).json({ status: 'success', data: null });
  });
