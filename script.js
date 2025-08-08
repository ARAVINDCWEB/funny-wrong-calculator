function checkAir() {
    // Fake air quality readings
    const readings = [
        {aqi: 42, msg: "Air is so fresh, even your ex would want to come back!"},
        {aqi: 180, msg: "Smells like someone cooked burnt popcorn in the atmosphere!"},
        {aqi: 310, msg: "Warning: You’re basically breathing in barbecue smoke!"},
        {aqi: 90, msg: "Kinda okay… like a C-grade student passing an exam."},
        {aqi: 500, msg: "Congratulations! You’re inhaling solid matter at this point!"}
    ];

    // Pick a random reading
    let randomData = readings[Math.floor(Math.random() * readings.length)];

    // Show on screen
    document.getElementById("result").innerHTML = 
        `AQI: ${randomData.aqi} - ${randomData.msg}`;

    // Funny female voice output
    let utterance = new SpeechSynthesisUtterance(randomData.msg);
    let voices = speechSynthesis.getVoices();
    utterance.voice = voices.find(v => v.name.toLowerCase().includes("female")) || voices[0];
    utterance.pitch = 1.2; // slightly higher pitch for fun
    utterance.rate = 1; 
    speechSynthesis.speak(utterance);
}

// Ensure voices load
window.speechSynthesis.onvoiceschanged = () => {};
