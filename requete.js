//////////////////////////////////////////////////////////////
// SMART MALL - REQUÊTES FONCTIONNELLES MONGODB
// Collections : users, boutiques, categories, products,
// stocks, promotions, carts, orders, reviews
//////////////////////////////////////////////////////////////


///////////////////////////
// 🏢 ADMIN CENTRE
///////////////////////////

/*
Lister toutes les boutiques du centre
*/
db.boutiques.find();


/*
Valider une boutique
*/
db.boutiques.updateOne(
  { _id: ObjectId("BOUTIQUE_ID") },
  { $set: { isValidated: true } }
);


/*
Suspendre une boutique
*/
db.boutiques.updateOne(
  { _id: ObjectId("BOUTIQUE_ID") },
  { $set: { isValidated: false } }
);


/*
Voir tous les utilisateurs
*/
db.users.find();


/*
Top boutiques par nombre de ventes
*/
db.orders.aggregate([
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.boutiqueId",
      totalSales: { $sum: "$items.quantity" }
    }
  },
  { $sort: { totalSales: -1 } }
]);


/*
Top catégories vendues
*/
db.orders.aggregate([
  { $unwind: "$items" },
  {
    $lookup: {
      from: "products",
      localField: "items.productId",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $group: {
      _id: "$product.categoryId",
      total: { $sum: "$items.quantity" }
    }
  },
  { $sort: { total: -1 } }
]);


/*
Créer une promotion globale du centre
*/
db.promotions.insertOne({
  title: "Black Friday",
  discountPercent: 20,
  startDate: new Date(),
  endDate: new Date(),
  boutiqueId: null,
  productIds: []
});



///////////////////////////
// 🛍️ ADMIN BOUTIQUE
///////////////////////////

/*
Voir tous les produits de la boutique
*/
db.products.find({ boutiqueId: ObjectId("BOUTIQUE_ID") });


/*
Ajouter un produit
*/
db.products.insertOne({
  name: "Adidas Runner",
  price: 180000,
  boutiqueId: ObjectId("BOUTIQUE_ID"),
  categoryId: ObjectId("CAT_ID"),
  createdAt: new Date()
});


/*
Mettre à jour le stock d’un produit
*/
db.stocks.updateOne(
  { productId: ObjectId("PRODUCT_ID") },
  { $set: { quantity: 10, updatedAt: new Date() } }
);


/*
Voir les commandes qui contiennent des produits de la boutique
*/
db.orders.find({
  "items.boutiqueId": ObjectId("BOUTIQUE_ID")
});


/*
Changer le statut d’un item de commande
*/
db.orders.updateOne(
  {
    _id: ObjectId("ORDER_ID"),
    "items.productId": ObjectId("PRODUCT_ID")
  },
  {
    $set: { "items.$.status": "READY" }
  }
);


/*
Top produits vendus de la boutique
*/
db.orders.aggregate([
  { $unwind: "$items" },
  { $match: { "items.boutiqueId": ObjectId("BOUTIQUE_ID") } },
  {
    $group: {
      _id: "$items.productId",
      total: { $sum: "$items.quantity" }
    }
  },
  { $sort: { total: -1 } }
]);



///////////////////////////
// 🧑 ACHETEUR
///////////////////////////

/*
Voir toutes les boutiques validées
*/
db.boutiques.find({ isValidated: true });


/*
Rechercher une boutique par nom
*/
db.boutiques.find({ name: /sport/i });


/*
Rechercher un produit par nom (toutes boutiques)
*/
db.products.find({ name: /nike/i });


/*
Filtrer les produits par catégorie
*/
db.products.find({ categoryId: ObjectId("CAT_ID") });


/*
Voir les produits actuellement en promotion
*/
db.promotions.aggregate([
  {
    $match: {
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() }
    }
  },
  {
    $lookup: {
      from: "products",
      localField: "productIds",
      foreignField: "_id",
      as: "products"
    }
  }
]);


/*
Ajouter un produit au panier (multi-boutiques)
*/
db.carts.updateOne(
  { userId: ObjectId("USER_ID") },
  {
    $push: {
      items: {
        productId: ObjectId("PRODUCT_ID"),
        boutiqueId: ObjectId("BOUTIQUE_ID"),
        quantity: 1,
        price: 250000
      }
    }
  },
  { upsert: true }
);


/*
Voir le panier de l’utilisateur
*/
db.carts.findOne({ userId: ObjectId("USER_ID") });


/*
Passer une commande à partir du panier
*/
const cart = db.carts.findOne({ userId: ObjectId("USER_ID") });

db.orders.insertOne({
  userId: cart.userId,
  items: cart.items,
  totalAmount: 490000,
  paymentStatus: "PAID",
  deliveryType: "RETRAIT",
  createdAt: new Date()
});


/*
Voir l’historique des commandes d’un utilisateur
*/
db.orders.find({ userId: ObjectId("USER_ID") });


/*
Ajouter un avis sur un produit
*/
db.reviews.insertOne({
  userId: ObjectId("USER_ID"),
  productId: ObjectId("PRODUCT_ID"),
  rating: 5,
  comment: "Excellent",
  createdAt: new Date()
});
