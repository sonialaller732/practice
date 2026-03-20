const Product = require('../model/product');
const  home= = async (req, res) => {
    try{
        
        const newUProduct = await Product.find();
           return res.status(400).json({data:newUProduct.data});


    }
}
module.exports={home}