// Select HTML elements by their ID
const button = document.getElementById('actionBtn');
const message = document.getElementById('message');

let clickCount = 0;

// Add a click event listener to the button
button.addEventListener('click', () => {
  clickCount++;
  message.textContent = `You clicked the button ${clickCount} time(s)!`;
  
  // Toggle a subtle background color change
  document.body.style.backgroundColor = clickCount % 2 === 0 ? '#f4f4f9' : '#e0f2fe';
});
