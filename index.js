const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); 

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", 
    database: "bookstore_db"
});

db.connect((err) => {
    if (err) return console.log("Database connection error: ", err);
    console.log("Connected to MySQL Database.");
});


app.get('/', (req, res) => {
    res.json("Hello this is the backend");
});

app.post('/login', (req, res) => {
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(sql, [req.body.email, req.body.password], (err, data) => {
        if (err) return res.json(err);
        if (data.length > 0) return res.json({ status: "Success", user: data[0] });
        else return res.json({ status: "Failed" });
    });
});

app.get('/books', (req, res) => {
    const sql = "SELECT * FROM books";
    db.query(sql, (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

app.post('/books', (req, res) => {
    const sql = "INSERT INTO books (title, author, price, category) VALUES (?, ?, ?, ?)";
    const values = [req.body.title, req.body.author, req.body.price, req.body.category];
    db.query(sql, values, (err, data) => {
        if (err) return res.json(err);
        return res.json("Book added successfully");
    });
});

app.post('/signup', (req, res) => {
    
    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    const values = [
        req.body.username,
        req.body.email,
        req.body.password
    ];

    db.query(sql, values, (err, data) => {
        if (err) {
            return res.status(500).json({ message: "خطأ في التسجيل", error: err });
        }
        return res.status(200).json({ message: "تم إنشاء الحساب بنجاح!" });
    });
});
app.listen(5000, () => {
    console.log("Connected to the backend on port 5000.");
});