const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

const {
    create_news,
    read_all_news,
    delete_news,
    read_news
} = require('../controllers/news_controllers');

router.post('/create', upload.single('file'), create_news);
router.get('/read_all_news', read_all_news);
router.patch('/delete/:id', delete_news);
router.get('/read_news/:id', read_news);

module.exports = router;