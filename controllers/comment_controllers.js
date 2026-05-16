const { v4: uuidv4 } = require('uuid');
const client = require('../config/db');

const create_comment = async (req, res) => {
    const {news_id, author_id, content} = req.body;
    try {
        const query = `
        INSERT INTO comments (
            id,
            news_id,
            author_id,
            content,
            created_at,
            deleted
        ) VALUES ($1, $2, $3, $4, now(), false)
        RETURNING *
        `;
        const result = await client.query(query, [uuidv4(), news_id, author_id, content]);
        return res.status(201).json({
            message: 'Comment created',
            data: result.rows[0]
        });
    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
}

const read_comment = async (req, res) => {
    try {
        const { id } = req.params;
        const query = `SELECT * FROM comments WHERE id = $1 AND deleted = false`;
        const result = await client.query(query, [id]);
        return res.status(200).json({
            message: 'Comment found',
            data: result.rows[0]
        });
    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
}

const read_comments = async (req, res) => {
    try {
        const query = `SELECT * FROM comments WHERE deleted = false ORDER BY created_at DESC`;
    } catch (err) {

    }
}

const delete_comment = async (req, res) => {
    try {
        const { id } = req.params;
    } catch (err) {

    }
}

module.exports = {
    create_comment,
    read_comment,
    read_comments,
    delete_comment
}