const express = require('express');
const cors = require('cors'); // to allow requests from React
const app = express();

app.use(cors()); // enable CORS

// Simple GET API
app.get('/',(req,res)=>{
    res.send('Hello from Express server!');
})
app.get('/api/user', (req, res) => {
  res.json({ name: 'Anuj', age: 25, country: 'India' }  
  );
});

// Start server
app.listen(5000, () => {
  console.log('✅ Server running on http://localhost:5000');
});
