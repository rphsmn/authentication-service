const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');
router.post('/login', ctrl.login);
router.post('/logout', ctrl.logout);
router.get('/health', (req,res)=> res.json({ok:true}));
module.exports = router;
