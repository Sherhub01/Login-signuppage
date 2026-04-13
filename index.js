const express = require('express');
const app = express();
const bodyParser =require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter.js');
const productRouter = require('./Routes/ProductRouter.js');
require('dotenv').config();
require('./Models/db.js');
const PORT = process.env.PORT || 8080;

app.get('/ping' , (req, res)=>{
    res.send('pong');   
})

app.use(bodyParser.json());
app.use(cors());
app.use('/auth',AuthRouter);
app.use('/products', productRouter);

app.listen(PORT, ()=>{
    console.log(`Server is running on Port ${PORT}`);   
})
