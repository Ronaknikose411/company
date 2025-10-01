const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/companyController');

router.get('/', ctrl.listCompanies);
router.get('/:id', ctrl.getCompany);
router.post('/', ctrl.createCompany);
router.put('/:id', ctrl.updateCompany);
router.delete('/:id', ctrl.deleteCompany);

module.exports = router;



