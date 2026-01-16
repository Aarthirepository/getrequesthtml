const path = require('path')
const getProductPage=()=>{
    return path.join(__dirname, "../views/products.html")
}

module.exports= {getProductPage}