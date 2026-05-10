const Review = require('../models/review.model');
const { protect } = require('../middlewares/authMiddleware');

let reviewsMemory = [];

const getReviews = async (req, res) => {
  try {
    let reviews;
    if (Review) {
      reviews = await Review.find().populate('userId productId');
    } else {
      reviews = reviewsMemory;
    }
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createReview = async (req, res) => {
  try {
    const reviewData = { ...req.body, userId: req.user.id };
    let review;
    if (Review) {
      review = new Review(reviewData);
      await review.save();
    } else {
      review = { _id: `review-${Date.now()}`, ...reviewData };
      reviewsMemory.push(review);
    }
    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { getReviews, createReview };