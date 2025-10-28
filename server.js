const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// Handle enquiry form submissions
app.post('/submit', (req, res) => {
  const data = req.body;
  console.log('📩 New Enquiry Received:', data);

  // Save to JSON file
  let submissions = [];
  try {
    submissions = JSON.parse(fs.readFileSync('submissions.json', 'utf8'));
  } catch (err) {
    console.log('Creating new submissions file...');
  }

  submissions.push(data);
  fs.writeFileSync('submissions.json', JSON.stringify(submissions, null, 2));

  res.send('✅ Your message has been sent successfully!');
});

// Start the server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
