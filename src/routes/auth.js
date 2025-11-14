const express = require('express');
const User = require('../models/user');
const { generateToken } = require('../utils/jwt');

const router = express.Router();

router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  //... full earlier auth route code here ...
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  //... full earlier auth route code here ...
});

module.exports = router;
