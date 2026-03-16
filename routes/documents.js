const express = require('express');
const router = express.Router();

// Document checklist data
const documents = [
  {
    id: 1,
    category: 'Personal Documents',
    items: [
      'Passport Copy (Valid for at least 6 months)',
      'Visa Copy (if applicable)',
      'Emirates ID (if applicable)',
      'Passport Size Photographs'
    ]
  },
  {
    id: 2,
    category: 'Business Documents',
    items: [
      'Business Plan',
      'Company Name Options (3-5 names)',
      'Business Activity Description',
      'Memorandum of Association (MOA)'
    ]
  },
  {
    id: 3,
    category: 'Financial Documents',
    items: [
      'Bank Reference Letter',
      'Proof of Address',
      'Source of Funds Declaration',
      'Financial Statements (if applicable)'
    ]
  },
  {
    id: 4,
    category: 'Additional Requirements',
    items: [
      'No Objection Certificate (NOC)',
      'Educational Certificates (for certain activities)',
      'Professional License (if applicable)',
      'Trade License Application Form'
    ]
  }
];

// GET document checklist
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: documents
  });
});

// GET documents by category
router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const doc = documents.find(d => 
    d.category.toLowerCase().replace(/\s+/g, '-') === category.toLowerCase()
  );
  
  if (!doc) {
    return res.status(404).json({
      success: false,
      message: 'Category not found'
    });
  }

  res.json({
    success: true,
    data: doc
  });
});

module.exports = router;
