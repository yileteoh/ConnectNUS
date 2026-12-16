const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env'), quiet: true });
const admin = require('firebase-admin');

const serviceAccountPath = path.join(__dirname, '../serviceAccountKey.json');

if (!admin.apps || admin.apps.length === 0) {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    if (typeof serviceAccount.private_key === 'string') {
      serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
    }
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
  } else if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
  } else if (process.env.NODE_ENV === 'test') {
    admin.initializeApp({ projectId: 'connectnus-test' });
  } else {
    throw new Error(
      'Firebase credentials missing: set FIREBASE_SERVICE_ACCOUNT or provide backend/serviceAccountKey.json'
    );
  }
}

// Get a Firestore instance
const db = admin.firestore();

module.exports = { admin, db };
