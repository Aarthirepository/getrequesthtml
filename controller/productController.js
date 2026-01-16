const productService = require('../services/productServices')

const getProductPage = (req,res)=>{
    const filePath = productService.getProductPage()
    res.sendFile(filePath)
}
module.exports ={
    getProductPage
}