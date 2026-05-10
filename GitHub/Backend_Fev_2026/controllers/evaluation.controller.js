// controllers/evaluation.controller.js
const getAllEvaluations = (req, res) => {
  res.status(200).json({ success: true, message: 'Get all evaluations - endpoint working' });
};

const getEvaluationById = (req, res) => {
  res.status(200).json({ success: true, message: `Get evaluation ${req.params.id}` });
};

const createEvaluation = (req, res) => {
  res.status(201).json({ success: true, message: 'Create evaluation - endpoint working', data: req.body });
};

const updateEvaluation = (req, res) => {
  res.status(200).json({ success: true, message: `Update evaluation ${req.params.id}`, data: req.body });
};

const deleteEvaluation = (req, res) => {
  res.status(200).json({ success: true, message: `Delete evaluation ${req.params.id}` });
};

module.exports = {
  getAllEvaluations,
  getEvaluationById,
  createEvaluation,
  updateEvaluation,
  deleteEvaluation
};