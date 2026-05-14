const express = require('express');
const router = express.Router();

const {
    create_author,
    get_authors,
    get_author,
    author_login,
    delete_author
} = require('../controllers/author_controllers');

router.post('/register', create_author);
router.get('/read_all_author', get_authors);
router.post('/login', author_login);
router.get('/read_author/:id', get_author);
router.patch('/delete/:id', delete_author);

module.exports = router;