// Get elements from HTML
const input = document.getElementById("weatherInput");
const button = document.getElementById("changeBtn");
const message = document.getElementById("message");

// Store image URLs in an array
const images = [
  "https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg", // sunny
  "https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg", // rainy
  "https://images.pexels.com/photos/7919/pexels-photo.jpg"               // cloudy
];

// On button click, get and clean the user’s input
button.addEventListener("click", () => {
  const weather = input.value.trim().toLowerCase();

  // Check weather and change background
 switch (weather) {
  //Sunny Mode
  case "sunny":
    document.body.style.backgroundImage = `url(${images[0]})`;
    message.textContent = "It's a bright and sunny day!";
    break;

    //Rainy Mode 
  case "rainy":
    document.body.style.backgroundImage = `url(${images[1]})`;
    message.textContent = "Don't forget your umbrella!";
    break;
    
  //Cloudy Mode
  case "cloudy":
    document.body.style.backgroundImage = `url(${images[2]})`;
    message.textContent = "A calm and cloudy day.";
    break;

  //Invalid Input 
  default:
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "#333";
    message.textContent = "Please enter sunny, rainy, or cloudy!";
}

  //clear the text input after handling 
  input.value = "";
  
});
