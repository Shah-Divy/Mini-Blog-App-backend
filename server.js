// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');
// const app = express();

// app.use(cors());
// app.use(express.json());

// const postRoutes = require('./routes/postRoutes');
// const errorHandler = require('./middleware/errorHandler');

// require('dotenv').config();
// connectDB();

// app.use('/api/posts', postRoutes);
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();

app.use(cors());
app.use(express.json());

const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorHandler');

require('dotenv').config();
connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});