const express = require('express');

const {PORT} = require('./config/serverConfig');

//const {sendBasicEmail} = require('./services/email-service');
const TicketController = require('./controllers/ticket-controller');

const jobs = require('./utils/job');

const setupAndStartServer = ()=>{
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({extended:true}));
  app.post('/api/v1/tickets',TicketController.create);

  app.listen(PORT,()=>{
    console.log("Server started at",PORT);
    jobs();
  })
}

setupAndStartServer();