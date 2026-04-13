const { signup,  login} = require('../Controllers/AuthConroller');
const { SignupValidation , LoginValidation} = require('../Middlewares/AuthValidation');  

const router = require('express').Router();

  

router.post('/login' , LoginValidation, login);
router.post('/signup', SignupValidation, signup)

module.exports =router;