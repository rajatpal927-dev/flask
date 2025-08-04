const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <form action="/submit" method="post">
      <input type="text" name="username" placeholder="Enter username" required />
      <input type="email" name="email" placeholder="Enter email" required />
      <button type="submit">Send</button>
    </form>
  `);
});

app.post('/submit', async (req, res) => {
  const { username, email } = req.body;
  try {
    // Assuming the flask backend is named 'backend' in docker-compose
    const response = await axios.post('http://backend:5000/submit', { username, email });
    res.send('Data sent to backend: ' + JSON.stringify(response.data));
  } catch (err) {
    res.send('Error sending data to backend: ' + err);
  }
});

app.listen(3000, () => {
  console.log('Frontend running on port 3000');
});
