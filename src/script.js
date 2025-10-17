// Get elements from HTML
const input = document.getElementById("weatherInput");
const button = document.getElementById("changeBtn");
const message = document.getElementById("message");

// On button click, get and clean the user’s input
button.addEventListener("click", () => {
  const weather = input.value.trim().toLowerCase();

  // Check weather and change background
  switch (weather) {
    // Sunny mode
    case "sunny":
      document.body.style.backgroundImage = "url('https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg')";
      message.textContent = "It's a bright and sunny day!";
      break;

    // Rainy mode
    case "rainy":
      document.body.style.backgroundImage = "url('https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg')";
      message.textContent = "Don't forget your umbrella!";
      break;

    // Cloudy mode
    case "cloudy":
      document.body.style.backgroundImage = "url('https://images.pexels.com/photos/7919/pexels-photo.jpg')";
      message.textContent = "A calm and cloudy day.";
      break;

    // Invalid input
    default:
      document.body.style.backgroundImage = "none";
      document.body.style.backgroundColor = "#333";
      message.textContent = "Please enter sunny, rainy, or cloudy!";
  }

  //clear the text input after handling 
  input.value = "";
  
});
