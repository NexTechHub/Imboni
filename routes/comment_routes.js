const express =require('express');
const router = express.Router();

const {
    create_comment,
    read_comments,
    read_comment,
    delete_comment
} = require('../controllers/comment_controllers');

router.post('/create', create_comment);
router.get('/read_all_comments', read_comments);
router.get('/read_comment/:id', read_comment);
router.delete('/delete/:id', delete_comment);

module.exports = router;