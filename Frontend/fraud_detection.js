let attempts = 3; // Initialize attempts

document.getElementById("submitButton").addEventListener("click", submitFraudDetails); // Add event listener

function submitFraudDetails() {
    // Get user inputs
    const securityKey = document.getElementById("securityKey").value;
    const passKey = document.getElementById("passKey").value;

    // Log inputs for debugging
    console.log("Security Key:", securityKey);
    console.log("Passkey:", passKey);

    // Check if entered keys match stored keys
    if (validateDetails(securityKey, passKey)) {
        alert("Payment successful!");
        window.location.href = "frontend.html"; // Redirect to the main page
    } else {
        attempts--;
        clearInputFields(); // Clear the input fields after a failed attempt
        document.getElementById("attempts-left").innerText = `Attempts left: ${attempts}`; // Update attempts left
        
        if (attempts > 0) {
            alert(`Please retry. We detected some fraudulent activity. If this wasn't you, please contact us immediately.`);
        } else {
            alert("Too many attempts. An email has been sent to the customer.");
            sendEmailNotification(); // Your logic for sending email
            window.location.href = "frontend.html"; // Redirect to the main page
        }
    }
}

function validateDetails(securityKey, passKey) {
    // Compare user input with stored credentials
    return securityKey === storedCredentials.securityKey && passKey === storedCredentials.passKey;
}

function clearInputFields() {
    document.getElementById("securityKey").value = ""; // Clear security key input
    document.getElementById("passKey").value = ""; // Clear passkey input
}

function sendEmailNotification() {
    // Your email sending logic goes here
    console.log("Email notification sent to the customer.");
}
