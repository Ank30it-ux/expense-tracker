const express = require("express");
const app = express();
const PORT = 3000;
const cors = require("cors");

//middleware to read Json body
app.use(express.json());
app.use(cors()); // npm i cors

const mysql = require("mysql2");
const connection = mysql.createConnection({
  host: "ciacloud.in",
  user: "tpuser",
  password: "%TGBbgt5",
  database: "tpdb",
});

connection.connect((err) => {
  // if (err) throw err;
  // console.log("Connected!");
  if (err) {
    console.log("Error connecting to DB", err);
  } else {
    console.log("Connected to DB");
  }
});

app.get("/getAllExpense", (req, res) => {
  // SELECT * FROM `ankit_expense_tracker` ORDER BY id DESC
  const sql = "SELECT * FROM `ankit_expense_tracker` ORDER BY id DESC";
  // console.log(sql);

  connection.query(sql, (err, results) => {
    console.log(results);
    res.send(results);
  });
});

app.get("/getExpense/:id", (req, res) => {
  const sql = `SELECT * FROM ankit_expense_tracker WHERE id = ${req.params.id}`;
  connection.query(sql, (err, results) => {
    console.log(results);
    res.send(results);
  });
});

app.post("/addExpense", (req, res) => {
  console.log(req.body);
  const { id, name, amount, category, date } = req.body;

  // INSERT INTO ankit_expense_tracker (id, name, amount, category, date) VALUES (1, 'Expense on pizza', 499, 'food', '2024-01-15');
  const sql = `INSERT INTO ankit_expense_tracker (id, name, amount, category, date) VALUES (${id}, '${name}', '${amount}', '${category}', '${date}');`;
  console.log(sql);

  connection.query(sql, (err, result) => {
    console.log(result);
    res.send("record is added to db table");
  });
});

// localhost:3000/employee/21
app.delete("/employee/:id", (req, res) => {
  console.log(req.params.id);

  // DELETE FROM `ankit_expense_tracker` WHERE `ankit_expense_tracker`.`id` = 21
  const sql = `DELETE FROM ankit_expense_tracker WHERE ankit_expense_tracker.id = ${req.params.id}`;
  console.log(sql);

  connection.query(sql, (err, result) => {
    console.log(result);
    res.send("record is deleted from db table");
  });
  res.send("record is deleted from db table");
});

app.put("/employee/:id", (req, res) => {
  const { name, amount, category, date } = req.body;

  //    UPDATE `ankit_expense_tracker` SET `name` = 'Expense on pizza ', `amount` = '500', `category` = 'groceries', `date` = `2024-01-15` WHERE `ankit_expense_tracker`.`id` = 1;
  const sql = `UPDATE ankit_expense_tracker SET name = '${name}', amount = '${amount}', category = '${category}', date = '${date}' WHERE ankit_expense_tracker.id = ${req.params.id};`;
  console.log(sql);

  connection.query(sql, (err, result) => {
    console.log(result);
    console.log(err);
    res.send("record is updated in db table");
  });
  // res.send("record is updated in db table");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

/*

C - Create - POST 
U - Update - PUT 
R - Read - GET
D - Delete - DELETE

P0 - get
p1 - post
p2 - delete
p3 - put

keeping data save
logic performing
to make the 3 teir achitechture easy of end users

frontend - backend - database

*/
