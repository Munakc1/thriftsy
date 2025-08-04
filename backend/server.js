const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Example route
app.get('/api/products', (req, res) => {
  res.json([{ name: "Thrifted Jacket", price: 1200 }]);
});

app.listen(5000, () => console.log('Server running on port 5000'));
