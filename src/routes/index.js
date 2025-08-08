const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/UsuarioController');

router.get('/', usuarioController.index);
router.post('/export', usuarioController.exportData);

module.exports = router;
