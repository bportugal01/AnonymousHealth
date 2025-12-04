const admin = require("firebase-admin");

const serviceAccount = require("./firebase1.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = db;
