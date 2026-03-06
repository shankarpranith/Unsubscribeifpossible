// --------------------------------------------------------
// THE 3D BACKGROUND INIT
// --------------------------------------------------------
VANTA.NET({
  el: "body",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0xff3f81, 
  backgroundColor: 0x120424, 
  points: 15.00,
  maxDistance: 25.00,
  spacing: 18.00
});

// --------------------------------------------------------
// GRAB THE HTML ELEMENTS
// --------------------------------------------------------
const emailInput = document.getElementById('emailInput');
const unsubscribeBtn = document.getElementById('unsubscribeBtn');
const checkbox = document.getElementById('confirmCheck');

// --------------------------------------------------------
// MECHANIC 1: The Vowel Thief
// --------------------------------------------------------
emailInput.addEventListener('input', (event) => {
    let currentText = event.target.value;
    let ruinedText = currentText.replace(/[aeiou]/gi, 'X');
    event.target.value = ruinedText;
});

// --------------------------------------------------------
// MECHANIC 2: The Fleeing Button
// --------------------------------------------------------
unsubscribeBtn.addEventListener('mouseover', () => {
    const randomX = Math.floor(Math.random() * 300) - 150;
    const randomY = Math.floor(Math.random() * 300) - 150;
    
    unsubscribeBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    unsubscribeBtn.style.transition = 'transform 0.1s ease-in-out';
});

// --------------------------------------------------------
// MECHANIC 3: The Jumpy Checkbox
// --------------------------------------------------------
checkbox.addEventListener('mouseover', () => {
    const randomX = Math.floor(Math.random() * 200) - 100;
    checkbox.style.transform = `translateX(${randomX}px)`;
    checkbox.style.transition = 'transform 0.1s ease-in-out';
});

// --------------------------------------------------------
// THE "WIN" CONDITION (Fake Error)
// --------------------------------------------------------
unsubscribeBtn.addEventListener('click', (event) => {
    event.preventDefault();

    const container = document.querySelector('.container');

    container.innerHTML = `
        <div style="text-align: center;">
            <h1 style="color: #ff3f81; font-size: 48px; margin-bottom: 10px;">⚠️ ERROR 418</h1>
            <h2 style="color: #ffffff;">I'm a Teapot.</h2>
            <p style="color: #cccccc; margin-top: 20px;">
                Our servers are currently brewing Earl Grey and cannot process your unsubscribe request at this time. 
            </p>
            <p style="font-weight: bold; color: white;">Please try again in 10,000 years.</p>
            <button onclick="location.reload()" style="margin-top: 20px; padding: 12px; background-color: #ff3f81; color: white; border: none; border-radius: 4px; cursor: pointer;">Start Over</button>
        </div>
    `;
});