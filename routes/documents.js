const express = require('express');
const router = express.Router();
const Document = require('../models/Document');

router.get('/', async (req, res) => res.json(await Document.find()));
router.post('/', async (req, res) => res.json(await new Document(req.body).save()));
router.put('/:id', async (req, res) => res.json(await Document.findByIdAndUpdate(req.params.id, req.body)));
router.delete('/:id', async (req, res) => res.json(await Document.findByIdAndDelete(req.params.id)));

module.exports = router;