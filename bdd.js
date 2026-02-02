
// MongoDB Seed Data for Smart Mall Platform

// USERS
db.users.insertMany([
  {
    _id: ObjectId(),
    fullName: "Admin Centre",
    email: "admin@mall.com",
    password: "hashedpassword",
    role: "ADMIN_CENTRE",
    phone: "0340000000",
    isActive: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    fullName: "SportWorld Owner",
    email: "sport@mall.com",
    password: "hashedpassword",
    role: "BOUTIQUE",
    phone: "0341111111",
    isActive: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    fullName: "ShoesPro Owner",
    email: "shoes@mall.com",
    password: "hashedpassword",
    role: "BOUTIQUE",
    phone: "0342222222",
    isActive: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    fullName: "Alice Client",
    email: "alice@mail.com",
    password: "hashedpassword",
    role: "ACHETEUR",
    phone: "0343333333",
    isActive: true,
    createdAt: new Date()
  }
]);

// CATEGORIES
db.categories.insertMany([
  { _id: ObjectId(), name: "Chaussures" },
  { _id: ObjectId(), name: "Vêtements" },
  { _id: ObjectId(), name: "Accessoires" }
]);

// BOUTIQUES
const sportOwner = db.users.findOne({ email: "sport@mall.com" })._id;
const shoesOwner = db.users.findOne({ email: "shoes@mall.com" })._id;

db.boutiques.insertMany([
  {
    _id: ObjectId(),
    name: "SportWorld",
    description: "Boutique de sport",
    logo: "sport.png",
    ownerId: sportOwner,
    isValidated: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "ShoesPro",
    description: "Boutique spécialisée chaussures",
    logo: "shoes.png",
    ownerId: shoesOwner,
    isValidated: true,
    createdAt: new Date()
  }
]);

// PRODUCTS
const catShoes = db.categories.findOne({ name: "Chaussures" })._id;
const sportWorld = db.boutiques.findOne({ name: "SportWorld" })._id;
const shoesPro = db.boutiques.findOne({ name: "ShoesPro" })._id;

db.products.insertMany([
  {
    _id: ObjectId(),
    name: "Nike Air Max 90",
    description: "Chaussure running",
    price: 250000,
    images: ["airmax.jpg"],
    categoryId: catShoes,
    boutiqueId: sportWorld,
    isActive: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Nike Air Max 90",
    description: "Chaussure running",
    price: 240000,
    images: ["airmax.jpg"],
    categoryId: catShoes,
    boutiqueId: shoesPro,
    isActive: true,
    createdAt: new Date()
  }
]);

// STOCKS
const products = db.products.find().toArray();

db.stocks.insertMany([
  {
    _id: ObjectId(),
    productId: products[0]._id,
    quantity: 3,
    alertThreshold: 1,
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    productId: products[1]._id,
    quantity: 5,
    alertThreshold: 2,
    updatedAt: new Date()
  }
]);

// PROMOTIONS
db.promotions.insertMany([
  {
    _id: ObjectId(),
    title: "Black Friday",
    discountPercent: 20,
    startDate: new Date(),
    endDate: new Date(),
    boutiqueId: null,
    productIds: [],
  }
]);

// CART
const alice = db.users.findOne({ email: "alice@mail.com" })._id;

db.carts.insertOne({
  _id: ObjectId(),
  userId: alice,
  items: [
    {
      productId: products[0]._id,
      boutiqueId: sportWorld,
      quantity: 1,
      price: 250000
    },
    {
      productId: products[1]._id,
      boutiqueId: shoesPro,
      quantity: 1,
      price: 240000
    }
  ],
  updatedAt: new Date()
});

// ORDER
db.orders.insertOne({
  _id: ObjectId(),
  userId: alice,
  items: [
    {
      productId: products[0]._id,
      boutiqueId: sportWorld,
      quantity: 1,
      price: 250000,
      status: "PREPARATION"
    },
    {
      productId: products[1]._id,
      boutiqueId: shoesPro,
      quantity: 1,
      price: 240000,
      status: "PREPARATION"
    }
  ],
  totalAmount: 490000,
  paymentStatus: "PAID",
  deliveryType: "RETRAIT",
  createdAt: new Date()
});

// REVIEWS
db.reviews.insertOne({
  _id: ObjectId(),
  userId: alice,
  rating: 5,
  comment: "Très bon produit",
  createdAt: new Date()
});
