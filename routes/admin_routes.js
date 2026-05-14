const express = require('express');
const router = express.Router();

const {
    create_admin,
    get_admins,
    get_admin,
    admin_login,
    delete_admin
} = require('../controllers/admin_controllers');

router.post('/register', create_admin);
router.get('/read_all_admin', get_admins);
router.post('/login', admin_login);
router.get('/read_admin/:id', get_admin);
router.patch('/delete/:id', delete_admin);

module.exports = router;