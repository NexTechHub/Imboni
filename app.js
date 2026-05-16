const express = require('express');
const cors = require('cors');
require('dotenv').config();


const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());

//import routes
const author_routes = require('./routes/author_routes');
const admin_routes = require('./routes/admin_routes');
const comment_routes = require('./routes/comment_routes');
const gallery_routes = require('./routes/gallery_routes');
const news_routes = require('./routes/news_routes');

app.use('/api/authors', author_routes);
app.use('/api/admins/', admin_routes);
//app.use('/api/comments/', comment_routes);
//app.use('/api/gallery/', gallery_routes);
app.use('/api/news/', news_routes);

app.listen(port, () => { console.log(`Server is running on port ${port}`);});