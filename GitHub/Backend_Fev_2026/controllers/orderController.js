const Order = require('../models/order.model');
const { protect } = require('../middlewares/authMiddleware');

let ordersMemory = [];

const getOrders = async (req, res) => {
  try {
    let orders;
    if (Order) {
      orders = await Order.find().populate('userId productId');
    } else {
      orders = ordersMemory;
    }
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const orderData = { ...req.body, userId: req.user.id, status: 'pending' };
    let order;
    if (Order) {
      order = new Order(orderData);
      await order.save();
    } else {
      order = { _id: `order-${Date.now()}`, ...orderData };
      ordersMemory.push(order);
    }
    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { getOrders, createOrder };
