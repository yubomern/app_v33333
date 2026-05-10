// controllers/animal.controller.js
const getAllAnimals = (req, res) => {
  res.status(200).json({ success: true, message: 'Get all animals - working', data: [] });
};

const getAnimalById = (req, res) => {
  res.status(200).json({ success: true, message: `Get animal ${req.params.id}` });
};

const createAnimal = (req, res) => {
  res.status(201).json({ success: true, message: 'Create animal - working', data: req.body });
};

const updateAnimal = (req, res) => {
  res.status(200).json({ success: true, message: `Update animal ${req.params.id}`, data: req.body });
};

const deleteAnimal = (req, res) => {
  res.status(200).json({ success: true, message: `Delete animal ${req.params.id}` });
};

const uploadAnimalPhoto = (req, res) => {
  res.status(200).json({ success: true, message: 'Upload animal photo - working' });
};

module.exports = {
  getAllAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal,
  uploadAnimalPhoto
};
