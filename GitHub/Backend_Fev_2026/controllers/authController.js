const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

let usersMemory = [
  {
    _id: 'admin1',
    nom: 'Admin',
    prenom: 'Super',
    email: 'admin@example.com',
    telephone: '00000000',
    password: '$2a$10$A6mP5A0M5VvYQt1zAr72Qe5sO2m5wPLXnwI75PwQBGzb62LF8A3.y', // admin123
    role: 'admin'
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'mySecretKey';

const register = async (req, res) => {
  try {
    const { prenom, nom, email, telephone, password, role = 'user' } = req.body;

    if (!prenom || !nom || !email || !telephone || !password) {
      return res.status(400).json({ success: false, message: 'Tous les champs sont obligatoires' });
    }

    // Check existing
    let existingUser;
    if (User) {
      existingUser = await User.findOne({ email });
    } else {
      existingUser = usersMemory.find(u => u.email === email);
    }

    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email déjà utilisé' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let user;

    if (User) {
      user = new User({ prenom, nom, email, telephone, password: hashedPassword, role });
      await user.save();
    } else {
      user = {
        _id: `user-${Date.now()}`,
        prenom, nom, email, telephone,
        password: hashedPassword,
        role
      };
      usersMemory.push(user);
    }

    const token = jwt.sign(
      { userId: user._id, email, role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Inscription réussie',
      token,
      user: { prenom: user.prenom || prenom, nom: user.nom || nom, email, telephone, role }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email et mot de passe requis' });
    }

    let user;
    if (User) {
      user = await User.findOne({ email });
    } else {
      user = usersMemory.find(u => u.email === email);
    }

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Identifiants incorrects' });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Connexion réussie',
      token,
      user: {
        id: user._id,
        prenom: user.prenom || 'User',
        nom: user.nom,
        email: user.email,
        telephone: user.telephone || '',
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

module.exports = { register, login };
