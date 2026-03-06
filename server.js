// ============================================================
// SERVER.JS — This is the BACKEND (the brain of the app)
// It runs on your computer and listens for requests from the browser
// ============================================================

const express = require('express');
const app = express();
const PORT = 3000;

// This tells Express to understand JSON data sent from the browser
app.use(express.json());

// This tells Express to serve files from the "public" folder
// (index.html, main.html, style.css)
app.use(express.static('public'));


// ============================================================
// API ENDPOINT 1: Login
// When the browser sends a POST request to /api/login,
// this code runs and checks the username and password
// ============================================================
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  // Hardcoded credentials (in a real app, this would check a database)
  if (username === 'admin' && password === 'password123') {
    res.json({ success: true, message: 'Login successful!' });
  } else {
    res.json({ success: false, message: 'Wrong username or password. Try again.' });
  }
});


// ============================================================
// API ENDPOINT 2: Choice
// When the browser sends a POST request to /api/choice,
// this code runs and returns a message based on what was chosen
// ============================================================
app.post('/api/choice', (req, res) => {
  const { choice } = req.body;

  if (choice === 1) {
    res.json({ message: 'I know you would understand after all great minds think alike' });
  } else if (choice === 2) {
    res.json({ message: "well that's loser for ya" });
  } else {
    res.json({ message: 'Invalid choice.' });
  }
});


// ============================================================
// START THE SERVER
// This makes the server start listening on port 3000
// ============================================================
app.listen(PORT, () => {
  console.log(`Server is running! Open your browser and go to: http://localhost:${PORT}`);
});
