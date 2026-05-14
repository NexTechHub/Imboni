const pool = require('../config/db');
const supabase = require('../config/supabase');

const { v4: uuidv4 } = require('uuid');

const create_news = async (req, res) => {
    try {

        const { title, type, author_id, content} = req.body;


        const file = req.file;

        let file_url = null;

        // upload file if exists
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
                body,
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
            body,
            file_url
        ];

        const result = await pool.query(query, values);

        return res.status(201).json({
            message: 'News created',
            data: result.rows[0]
        });

    } catch (err) {

        return res.status(500).json({
            error: err.message
        });

    }
};

module.exports = {
    create_news
};