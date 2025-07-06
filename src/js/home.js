function getGreeting() {
    const now = new Date();
    const hours = now.getHours();
    let greeting;

    if (hours >= 0 && hours < 12) {
        greeting = "Good Morning";
    } else if (hours >= 12 && hours < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    return greeting;
}

// Set the greeting message
document.getElementById('greeting').textContent = getGreeting();
