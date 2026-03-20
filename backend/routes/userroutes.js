const express = require('express');
const router = express.Router();
const {home,product
   
    } = require('../productcontroller');


router.get('/',home)
router.get('/home',home)
router.get('/product:id',product)



module.exports = router;