require('dotenv').config();
const express = require('express');
const routes = require('./routes/index');
const connect = require('../db-connection-service/src/db_mysql');
const app = express();
app.use(express.json());
app.use('/api', routes);
const PORT = process.env.PORT || 4001;
app.listen(PORT, ()=> console.log('authentication-service running on', PORT));
