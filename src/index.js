const express = require('express');

const {PORT} = require('./config/serverConfig');

const {sendBasicEmail} = require('./services/email-service');

const setupAndStartServer = ()=>{
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({extended:true}));

  app.listen(PORT,()=>{
    console.log("Server started at",PORT);
    sendBasicEmail(
      'support@admin.com',
      'rohit.sh261106@gmail.com',
      'This is a testing email',
      'Hey how are you, I hope you like the support'
    )

  })
}

setupAndStartServer();