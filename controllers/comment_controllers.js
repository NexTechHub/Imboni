const { v4: uuidv4 } = require('uuid');
const client = require('../config/db');

const create_comment = async (req, res) => {
    const {news_id, author_id, content} = req.body;
}
