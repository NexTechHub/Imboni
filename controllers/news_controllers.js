const pool = require('../config/db');
const supabase = require('../config/supabase');

const { v4: uuidv4 } = require('uuid');

const create_news = async (req, res) => {
    try {

        const { title, type, author_id, content} = req.body;


        const file = req.file;

        let file_url = null;

        if (file) {

            const fileName =
                `${uuidv4()}-${file.originalname}`;

            const { error } = await supabase.storage
                .from('gallery')
                .upload(fileName, file.buffer, {
                    contentType: file.mimetype
                });

            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            file_url =
                `${process.env.SUPABASE_URL}/storage/v1/object/public/gallery/${fileName}`;
        }

        const query = `
            INSERT INTO news (
                id,
                title,
                type,
                author_id,
                content,
                file_url,
                created_at,
                deleted
            )
            VALUES ($1,$2,$3,$4,$5,$6,NOW(),false)
            RETURNING *
        `;

        const values = [
            uuidv4(),
            title,
            type,
            author_id,
            content,
            file_url
        ];

        const result = await pool.query(query, values);

        return res.status(201).json({
            message: 'News created',
            data: result.rows[0]
        });

    } catch (err) {
        if (fileName) {
            await supabase.storage
                .from('gallery')
                .remove([fileName]);
        }

        return res.status(500).json({
            error: err.message
        });

    }
};

const read_all_news = async (req, res) => {
    try {
        const query = `SELECT * FROM news WHERE deleted = false ORDER BY created_at DESC`;
        const result = await pool.query(query);
        return res.status(200).json({
            message: 'News retrieved',
            data: result.rows
        });
    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
};

const delete_news = async (req, res) => {
    try {
        const { id } = req.params;
        const query = `UPDATE news SET deleted = true WHERE id = $1 RETURNING *`;
        const result = await pool.query(query, [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'News not found'
            });
        }

        return res.status(200).json({
            message: 'News deleted',
            data: result.rows[0]
        });
    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
};

const read_news = async (req, res) => {
    const {  id } = req.params;
    try {
        const query = `SELECT * FROM news WHERE id = $1 AND deleted = false`;
        const result = await pool.query(query, [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'News not found'
            });
        }

        return res.status(200).json({
            message: 'News retrieved',
            data: result.rows[0]
        });
    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
};

module.exports = {
    create_news,
    read_all_news,
    delete_news,
    read_news
};