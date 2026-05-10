let commandesMemory = [];

const createCommande = (req, res) => {
  const commande = {
    id: `order-${Date.now()}`,
    customerName: req.user.email,
    total: Number(req.body.total ?? 0),
    paymentMethod: req.body.paymentMethod || 'carte',
    status: 'en_attente',
    createdAt: new Date().toISOString(),
    items: Array.isArray(req.body.items) ? req.body.items : []
  };

  commandesMemory.unshift(commande);
  res.status(201).json({ success: true, order: commande });
};

const getClientCommandes = (req, res) => {
  if (req.user.role === 'admin') {
    return res.status(200).json({ success: true, orders: commandesMemory });
  }

  const userOrders = commandesMemory.filter((commande) => commande.customerName === req.user.email);
  return res.status(200).json({ success: true, orders: userOrders });
};

const getCommandeById = (req, res) => {
  const commande = commandesMemory.find((item) => item.id === req.params.id);
  if (!commande) {
    return res.status(404).json({ success: false, message: 'Commande introuvable' });
  }
  return res.status(200).json({ success: true, order: commande });
};

const annulerCommande = (req, res) => {
  const commande = commandesMemory.find((item) => item.id === req.params.id);
  if (!commande) {
    return res.status(404).json({ success: false, message: 'Commande introuvable' });
  }

  commande.status = 'annulee';
  return res.status(200).json({ success: true, order: commande });
};

module.exports = {
  createCommande,
  getClientCommandes,
  getCommandeById,
  annulerCommande
};
