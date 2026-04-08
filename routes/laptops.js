var express = require('express');
var router = express.Router();

const { findAll, findById, create } = require('../controllers/laptop.controller');

router.get('/', findAll);

router.get('/:id', findById);

router.post('/', create);

module.exports = router;
