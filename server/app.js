const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const postRoutes = require('./src/routes/posts');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/posts', postRoutes);

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(process.env.PORT || 4000, () => console.log('Server running'));
  })
  .catch(err => console.error(err));

