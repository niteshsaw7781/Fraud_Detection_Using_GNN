// // Log to confirm the script is loaded
// console.log("JavaScript is loaded!");

// // Function to generate a QR code with UPI payment details
// function generateQRCode() {
//     const formContainer = document.getElementById("form-container");
//     const qrCodeDiv = document.getElementById("qrcode");

//     // UPI Payment data (you can replace these values with dynamic ones)
//     const senderId = "123456";
//     const receiverId = "987654";
//     const amount = "100.00";

//     // Generate the UPI QR code
//     const upiData = `upi://pay?pa=${receiverId}&pn=Receiver&am=${amount}&cu=INR`;
//     qrCodeDiv.innerHTML = '';
//     new QRCode(qrCodeDiv, upiData);

//     // Show the QR code div and form container
//     formContainer.classList.add("active");
// }

// // Function to capture additional details like device ID and location
// function captureTransactionDetails(senderId, receiverId, amount) {
//     const deviceId = navigator.userAgent;  // Getting device ID using user agent string
//     let locationData = {};

//     if (navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition((position) => {
//             locationData = {
//                 latitude: position.coords.latitude,
//                 longitude: position.coords.longitude
//             };
//             // Simulate storing the data (you can replace this with actual API calls or logic)
//             console.log("Sender ID:", senderId);
//             console.log("Receiver ID:", receiverId);
//             console.log("Amount:", amount);
//             console.log("Device ID:", deviceId);
//             console.log("Location:", locationData);
//         });
//     } else {
//         console.error("Geolocation is not supported by this browser.");
//     }
// }

// // Function to show the payment form based on selected method
// function showForm(paymentMethod) {
//     const formTitle = document.getElementById("form-title");
//     const paymentForm = document.getElementById("payment-form");
//     const qrCodeDiv = document.getElementById("qrcode");

//     // Clear previous form elements and QR code
//     paymentForm.innerHTML = "";
//     qrCodeDiv.innerHTML = ''; // Clear QR code

//     if (paymentMethod === 'Netbanking') {
//         formTitle.innerText = "Netbanking Details";
//         paymentForm.innerHTML = `
//             <label for="receiverId">Receiver ID:</label>
//             <input type="text" id="receiverId" required>
//             <label for="amount">Amount:</label>
//             <input type="number" id="amount" required>
//             <label for="pin">PIN:</label>
//             <input type="password" id="pin" required>
//             <button type="submit" onclick="submitPayment('netbanking')">Pay</button>
//         `;
//     } else if (paymentMethod === 'Credit Card') {
//         formTitle.innerText = "Credit Card Details";
//         paymentForm.innerHTML = `
//             <label for="cardNumber">Card Number:</label>
//             <input type="text" id="cardNumber" required>
//             <label for="cvv">CVV:</label>
//             <input type="text" id="cvv" required>
//             <label for="expiryMonth">Expiry Month:</label>
//             <input type="text" id="expiryMonth" required>
//             <label for="receiverId">Receiver ID:</label>
//             <input type="text" id="receiverId" required>
//             <button type="submit" onclick="submitPayment('credit')">Pay</button>
//         `;
//     } else if (paymentMethod === 'Debit Card') {
//         formTitle.innerText = "Debit Card Details";
//         paymentForm.innerHTML = `
//             <label for="cardHolderName">Card Holder Name:</label>
//             <input type="text" id="cardHolderName" required>
//             <label for="cardNumber">Card Number:</label>
//             <input type="text" id="cardNumber" required>
//             <label for="cvv">CVV:</label>
//             <input type="text" id="cvv" required>
//             <label for="expiryMonth">Expiry Month:</label>
//             <input type="text" id="expiryMonth" required>
//             <label for="receiverId">Receiver ID:</label>
//             <input type="text" id="receiverId" required>
//             <button type="submit" onclick="submitPayment('debit')">Pay</button>
//         `;
//     } else {
//         // Hide the QR code section if no payment method is selected
//         qrCodeDiv.innerHTML = '';
//     }

//     // Show the form container
//     formContainer.classList.add("active");
// }

// // Function to handle payment submission
// function submitPayment(method) {
//     const receiverId = document.getElementById("receiverId").value;
//     const amount = document.getElementById("amount") ? document.getElementById("amount").value : "N/A"; // For Credit/Debit, it might be different
//     const pin = document.getElementById("pin") ? document.getElementById("pin").value : "N/A"; // Same as above
//     const cardNumber = document.getElementById("cardNumber") ? document.getElementById("cardNumber").value : "N/A";
//     const cvv = document.getElementById("cvv") ? document.getElementById("cvv").value : "N/A";
//     const cardHolderName = document.getElementById("cardHolderName") ? document.getElementById("cardHolderName").value : "N/A";
    
//     // Here you can add your logic to save this data to your database or CSV file

//     console.log({
//         method,
//         receiverId,
//         amount,
//         pin,
//         cardNumber,
//         cvv,
//         cardHolderName,
//     });

//     alert("Payment details submitted!");
// }



// Log to confirm the script is loaded
console.log("JavaScript is loaded!");

// Function to generate a QR code with UPI payment details
function generateQRCode() {
    const formContainer = document.getElementById("form-container");
    const qrCodeDiv = document.getElementById("qrcode");

    // UPI Payment data (you can replace these values with dynamic ones)
    const senderId = "123456";
    const receiverId = "987654";
    const amount = "100.00";

    // Generate the UPI QR code
    const upiData = `upi://pay?pa=${receiverId}&pn=Receiver&am=${amount}&cu=INR`;
    qrCodeDiv.innerHTML = '';
    new QRCode(qrCodeDiv, upiData);

    // Show the QR code div and form container
    formContainer.classList.add("active");
}

// Function to show the payment form based on selected method
function showForm(paymentMethod) {
    const formTitle = document.getElementById("form-title");
    const paymentForm = document.getElementById("payment-form");
    const qrCodeDiv = document.getElementById("qrcode");

    // Clear previous form elements and QR code
    paymentForm.innerHTML = "";
    qrCodeDiv.innerHTML = ''; // Clear QR code

    if (paymentMethod === 'Netbanking') {
        formTitle.innerText = "Netbanking Details";
        paymentForm.innerHTML = `
            <label for="receiverId">Receiver ID:</label>
            <input type="text" id="receiverId" required>
            <label for="amount">Amount:</label>
            <input type="number" id="amount" required>
            <label for="pin">PIN:</label>
            <input type="password" id="pin" required>
            <button type="submit" class='full' onclick="submitPayment('netbanking')">Pay</button>
        `;
    } else if (paymentMethod === 'Credit Card') {
        formTitle.innerText = "Credit Card Details";
        paymentForm.innerHTML = `
            <label for="cardNumber">Card Number:</label>
            <input type="text" id="cardNumber" required>
            <label for="cvv">CVV:</label>
            <input type="text" id="cvv" required>
            <label for="expiryMonth">Expiry Month:</label>
            <input type="text" id="expiryMonth" required>
            <label for="receiverId">Receiver ID:</label>
            <input type="text" id="receiverId" required>
            <button type="submit" class='full' onclick="submitPayment('credit')">Pay</button>
        `;
    } else if (paymentMethod === 'Debit Card') {
        formTitle.innerText = "Debit Card Details";
        paymentForm.innerHTML = `
            <label for="cardHolderName">Card Holder Name:</label>
            <input type="text" id="cardHolderName" required>
            <label for="cardNumber">Card Number:</label>
            <input type="text" id="cardNumber" required>
            <label for="cvv">CVV:</label>
            <input type="text" id="cvv" required>
            <label for="expiryMonth">Expiry Month:</label>
            <input type="text" id="expiryMonth" required>
            <label for="receiverId">Receiver ID:</label>
            <input type="text" id="receiverId" required>
            <button type="submit" class='full' onclick="submitPayment('debit')">Pay</button>
        `;
    } else {
        // Hide the QR code section if no payment method is selected
        qrCodeDiv.innerHTML = '';
    }

    // Show the form container
    formContainer.classList.add("active");
}

// Function to handle payment submission
function submitPayment(method) {
    const receiverId = document.getElementById("receiverId").value;
    const amount = document.getElementById("amount") ? document.getElementById("amount").value : "N/A"; // For Credit/Debit, it might be different
    const pin = document.getElementById("pin") ? document.getElementById("pin").value : "N/A"; // Same as above
    const cardNumber = document.getElementById("cardNumber") ? document.getElementById("cardNumber").value : "N/A";
    const cvv = document.getElementById("cvv") ? document.getElementById("cvv").value : "N/A";
    const cardHolderName = document.getElementById("cardHolderName") ? document.getElementById("cardHolderName").value : "N/A";
    
    // Simulate payment success or fraud detection
    const isFraud = Math.random() < 0.1; // 10% chance of fraud
    if (isFraud) {
        alert("Fraud detection triggered! Please provide additional details.");
        window.location.href = "fraud_detection.html"; // Redirect to fraud detection page
    } else {
        alert("Payment successful!");
        console.log({
            method,
            receiverId,
            amount,
            pin,
            cardNumber,
            cvv,
            cardHolderName,
        });
        // Here you can add your logic to save this data to your database or CSV file
    }
}
