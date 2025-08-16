/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.storeTransaction = functions.https.onRequest(async (req, res) => {
    const { senderId, receiverId, amount, deviceId, location } = req.body;
    
    try {
        const transactionRef = await admin.firestore().collection('transactions').add({
            senderId,
            receiverId,
            amount,
            deviceId,
            location,
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
        });
        res.status(200).send({ success: true, id: transactionRef.id });
    } catch (error) {
        console.error("Error storing transaction:", error);
        res.status(500).send({ success: false, error });
    }
});


// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });
