const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    industry: { type: String, index: true },
    location: { type: String, index: true },
    size: { type: Number, index: true },
    foundedYear: { type: Number, index: true },
    isActive: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

CompanySchema.index({ name: 'text', industry: 'text', location: 'text' });

module.exports = mongoose.model('Company', CompanySchema);



