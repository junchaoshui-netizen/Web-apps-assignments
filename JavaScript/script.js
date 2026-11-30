function setGreeting() {
    let now = new Date(); // Get current date and time
    console.log("Current hour: " + now.getHours());

    let hours = now.getHours();

    // Good morning - less than 12
    // Good afternoon - 12 to 18
    // Good night - 18 to 24

    if (hours < 12) {
        console.log("Good morning");
    }
    else if (hours >= 12 && hours < 18) {
        console.log("Good afternoon");
    }
    else {
        console.log("Good night");
    }

    // Set the greeting text on the page
    document.getElementById("greetingOutput").textContent = greeting;
}

window.onload = function () {
    setGreeting();
}

function setButtonText() {
    // Show current time when button is clicked
    document.getElementById("buttonClickText").textContent = "The time right now is " + new Date().toLocaleTimeString();
}

function findSum() {
    // Get numbers from input boxes
    let num1 = document.getElementById("number1").value;
    let num2 = document.getElementById("number2").value;

    // Add numbers together
    let sum = parseFloat(num1) + parseFloat(num2);

    // Show the result
    document.getElementById("sumOutput").textContent = sum;
}

function getStringLength() {
    // Get text from input box
    let text = document.getElementById("entry").value; 
    let length = text.length; // Count the letters

    // Show the length
    document.getElementById("stringLengthOutput").textContent = length; 
}

function togglePassword() { 
    // Show or hide password
    let passwordInput = document.getElementById("Password");
    
    if (passwordInput.type === "password") { 
        passwordInput.type = "text"; // Show password
    } else {
        passwordInput.type = "password"; // Hide password
    }
}

function changeFont() {
    // Change style of the text element
    changeText.style.fontFamily = "Arial, sans-serif";
    changeText.style.color = "blue";
    changeText.style.fontSize = "50px";
}

function toggleText() {
    // Show or hide message
    let text = document.getElementById("toggleMessage");
    text.hidden = !text.hidden; 
}
