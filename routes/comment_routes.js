const express =require('express');
const router = express.Router;

const {
    create_comment,
    get_comments,
    get_comment,
    delete_comment
} = require('../controllers/comment_controllers');

router.post('/create', create_comment);
router.get('/read_all_comment', get_comments);
router.get('/read_comment/:id', get_comment);
router.delete('/delete/:id', delete_comment);

module.exports = router;