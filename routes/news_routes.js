const express = require('express');

const router = express.Router();

const upload = require('../middleware/upload');

const {
    create_news
} = require('../controllers/newsController');

router.post(
    '/create',
    upload.single('file'),
    create_news
);

module.exports = router;