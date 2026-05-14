const validator = require('validator');
const jwt = require('jsonwebtoken');
const {v4: uuidv4} = require('uuid');
const bcrypt = require('bcrypt');
const client = require('../config/db');

const create_author = async (req, res) => {
    try {
        const {author_name, email, password} = req.body;

        if (!author_name || !email || !password) {
            return res.status(400).json({message: 'All fields are required'});
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({message: 'Invalid email format'});
        }
        if (!validator.isStrongPassword(password)) {
            return res.status(400).json({message: 'Password must be at least 8 characters long and include uppercase letters, lowercase letters, numbers, and symbols'});
        }

        const id = uuidv4();
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'INSERT INTO authors (id, author_name, email, password_hash) VALUES ($1, $2, $3, $4)';
        const {result} = await client.query(query, [id, author_name, email, hashedPassword]);

        res.status(201).json({message: 'Admin created successfully', user_id: id});
    }
    catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({message: 'Internal server error'});
    }
}

const author_login = async (req, res) => {
    try {
        const {email, password} = req.body;
        if (!email || !password) {
            return res.status(400).json({message: 'Email and password are required'});
        }
        const query = 'SELECT id, author_name, email, password_hash, profile FROM authors WHERE email = $1';
        const {rows} = await client.query(query, [email]);

        if (rows.length == 0) {
            return res.status(401).json({message: 'Invalid email'});
        }

        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({message: 'Invalid email or password'});
        }

        const token = jwt.sign({user_id: user.id, email: user.email}, process.env.JWT_SECRET, {expiresIn: '30d'});

        res.status(201).json({
            message: "login sucessful",
            token,
            user: {
                id: user.id,
                author_name: user.author_name,
                email: user.email,
                profile: user.profile
            }
        });
    }
    catch (error) {
        console.error('Error logging in:', error);
        res.status(500).json({message: 'Internal server error'});
    }
}

const get_authors = async (req, res) => {
    try {
        const query = 'SELECT id, author_name, email, profile, created_at, deleted FROM authors';
        const {rows} = await client.query(query);

        const active_authors = rows.filter(author => author.deleted === false);
        if (active_authors.length <= 0) {
            return res.status(204).json({ message: "no content"})
        }

        res.status(200).json(active_authors);
    }
    catch (error) {
        console.error('Error fetching authors:', error);
        res.status(500).json({message: 'Internal server error'});
    }
}

const get_author = async (req, res) => {
    try {
        const {id} = req.params;
        const query = 'SELECT id, author_name, email, profile, created_at, deleted FROM authors WHERE id = $1';
        const {rows} = await client.query(query, [id]);

        if (rows.length == 0) {
            return res.status(404).json({message: 'author not found'});
        }
        if (rows[0].deleted == 'true') {
            return res.status(204).json({ message: "author already deleted"});
        }

        res.status(200).json(rows[0]);
    }
    catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({message: 'Internal server error'});
    }
}

const delete_author = async (req, res) => {
    const {id} = req.params;
    const query = 'UPDATE authors SET deleted = true WHERE id = $1';
    try {
        const {result} = await client.query(query, [id]);
        res.status(200).json({message: 'User deleted successfully'});
    }
    catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({message: 'Internal server error'});
    }
}

module.exports = {
    create_author,
    get_authors,
    get_author,
    author_login,
    delete_author
};