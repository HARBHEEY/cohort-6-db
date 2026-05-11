const express = require('express');

const cors = require('cors');   //cross origin resource sharing, allows us to make requests from different origins (e.g., frontend and backend running on different ports)

const mongoose = require('mongoose');  //object data modeling (ODM) library for MongoDB and Node.js, provides a higher-level abstraction for working with MongoDB databases, allowing us to define schemas and models for our data.
const router = require('./routes/userRoutes')

const live_url = "mongodb+srv://dev_Abby:abs_global01@cluster0.uhvxdvw.mongodb.net/UserDB?appName=Cluster0"
const local_url = 'mongodb://localhost:27017/userDB'

mongoose.connect(live_url)
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Error connecting to MongoDB:', err));

const app = express();
const port = 7777

app.use(cors());
app.use(express.json());

//use routes
app.use('/api', router)

app.get('/', (req, res) => {
    res.send('Api is ready for use');
});
//app.post('/new-users')
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}); 

