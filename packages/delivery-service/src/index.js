const express = require('express');
const http = require('http');
require('dotenv').config();
const { initSocket } = require('./socketService');
const sequelize = require('./config/database');
const deliveryRoutes = require('./routes/deliveries');

const app = express();
const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 3003;

app.use(express.json());
app.use('/api/deliveries', deliveryRoutes);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Delivery-service DB connection established.');
    await sequelize.sync();
    console.log('Delivery-service models synchronized.');
    server.listen(PORT, () => console.log(`Delivery service running on port ${PORT}`));
  } catch (error) {
    console.error('Unable to start delivery-service:', error);
    process.exit(1);
  }
};

startServer();
