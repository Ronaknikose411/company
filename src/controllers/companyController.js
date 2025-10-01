const Company = require('../models/Company');

function buildFilters(query) {
  const filters = {};
  if (query.q) {
    filters.$text = { $search: query.q };
  }
  if (query.name) filters.name = new RegExp(query.name, 'i');
  if (query.industry) filters.industry = new RegExp(query.industry, 'i');
  if (query.location) filters.location = new RegExp(query.location, 'i');
  if (query.sizeMin || query.sizeMax) {
    filters.size = {};
    if (query.sizeMin) filters.size.$gte = Number(query.sizeMin);
    if (query.sizeMax) filters.size.$lte = Number(query.sizeMax);
  }
  if (query.foundedMin || query.foundedMax) {
    filters.foundedYear = {};
    if (query.foundedMin) filters.foundedYear.$gte = Number(query.foundedMin);
    if (query.foundedMax) filters.foundedYear.$lte = Number(query.foundedMax);
  }
  if (query.isActive !== undefined) {
    if (query.isActive === 'true' || query.isActive === true) filters.isActive = true;
    if (query.isActive === 'false' || query.isActive === false) filters.isActive = false;
  }
  return filters;
}

async function listCompanies(req, res, next) {
  try {
    const filters = buildFilters(req.query);
    const page = Number(req.query.page) > 0 ? Number(req.query.page) : 1;
    const limit = Math.min(Number(req.query.limit) || 10, 100);
    const sort = req.query.sort || '-createdAt';

    const [items, total] = await Promise.all([
      Company.find(filters).sort(sort).skip((page - 1) * limit).limit(limit),
      Company.countDocuments(filters)
    ]);

    res.json({
      data: items,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    });
  } catch (err) {
    next(err);
  }
}

async function getCompany(req, res, next) {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json(company);
  } catch (err) {
    next(err);
  }
}

async function createCompany(req, res, next) {
  try {
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (err) {
    next(err);
  }
}

async function updateCompany(req, res, next) {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json(company);
  } catch (err) {
    next(err);
  }
}

async function deleteCompany(req, res, next) {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listCompanies,
  getCompany,
  createCompany,
  updateCompany,
  deleteCompany
};



