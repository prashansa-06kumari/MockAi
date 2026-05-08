const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const initDb = async () => {
    let connection;
    try {
        // Connect without database first
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            multipleStatements: true
        });

        console.log('Connected to MySQL server');

        const sql = fs.readFileSync(path.join(__dirname, 'db.sql'), 'utf8');
        
        // Execute the entire SQL script
        await connection.query(sql);
        
        console.log('Database and tables initialized successfully');
    } catch (error) {
        console.error('Error initializing database:', error);
    } finally {
        if (connection) await connection.end();
    }
};

initDb();
