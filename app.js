const express = require('express');
const app = express();

const PORT = 3000;

// Custom middleware to check working hours
function checkWorkingHours(req, res, next) {
  const now = new Date();

  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Lagos',
    weekday: 'long',
    hour: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(now);

  const day = time.find(part => part.type === 'weekday').value;
  const hour = Number(
    time.find(part => part.type === 'hour').value
  );

  const workingDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday'
  ];

  if (workingDays.includes(day) && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(403).send(`
      <h1>Sorry!</h1>
      <p>Our website is only available during working hours.</p>
      <p>Monday to Friday, 9 AM to 5 PM.</p>
    `);
  }
}

// Apply middleware to all requests
app.use(checkWorkingHours);

// Serve CSS files
app.use(express.static('public'));

// Home page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Home</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <nav>
        <a href="/">Home</a>
        <a href="/services">Our Services</a>
        <a href="/contact">Contact us</a>
      </nav>

      <h1>Welcome to Our Website</h1>
      <p>We provide quality services to our customers.</p>
    </body>
    </html>
  `);
});

// Our Services page
app.get('/services', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Our Services</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <nav>
        <a href="/">Home</a>
        <a href="/services">Our Services</a>
        <a href="/contact">Contact us</a>
      </nav>

      <h1>Our Services</h1>
      <p>We offer web development, design, and consulting.</p>
    </body>
    </html>
  `);
});

// Contact page
app.get('/contact', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Contact Us</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <nav>
        <a href="/">Home</a>
        <a href="/services">Our Services</a>
        <a href="/contact">Contact us</a>
      </nav>

      <h1>Contact Us</h1>
      <p>Email: info@example.com</p>
      <p>Phone: 08012345678</p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
