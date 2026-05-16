/*const pool = require('../config/db');
const supabase = require('../config/supabase');

const { v4: uuidv4 } = require('uuid');

const create_gallery = async (req, res) => {

    try {

        const {
            description,
            author_id
        } = req.body;

        const file = req.file;

        if (!file) {
            return res.status(400).json({
                message: 'File required'
            });
        }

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

        const file_url =
            `${process.env.SUPABASE_URL}/storage/v1/object/public/gallery/${fileName}`;

        const query = `
            INSERT INTO gallery (
                id,
                description,
                file_url,
                author_id,
                created_at,
                deleted
            )
            VALUES ($1,$2,$3,$4,NOW(),false)
            RETURNING *
        `;

        const values = [
            uuidv4(),
            description,
            file_url,
            author_id
        ];

        const result = await pool.query(query, values);

        return res.status(201).json({
            message: 'Gallery created',
            data: result.rows[0]
        });

    } catch (err) {

        return res.status(500).json({
            error: err.message
        });

    }
};

module.exports = {
    create_gallery
};*/