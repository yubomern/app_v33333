const Produit = require('../models/product.model');

const getProducts = async (req, res) => {
  try {
    const products = await Produit.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getProducts
};

