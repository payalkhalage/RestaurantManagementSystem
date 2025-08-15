const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const router = express.Router();
const app = express();
const cron= require('node-cron');
const jwt = require('jsonwebtoken');







app.use(cors({ origin: 'http://localhost:4200' }));
app.use(bodyParser.json());
const db = require('./db');
const { JsonWebTokenError } = require('jsonwebtoken');




app.post('/api/signup', (req, res) => {
  const { fullName, email, password, address, phone } = req.body;


  let sql = `INSERT INTO users (fullName, email, password, address, phone, role)
               VALUES (?, ?, ?, ?, ?, 'customer')`;
  db.query(sql, [fullName, email, password, address, phone], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ success: false, message: 'Email already in use' });
      }
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }
    res.status(201).json({ success: true, message: 'User successfully registered!' });
  });
});


app.get('/', (req, res) => {
  res.send('Welcome to Restaurant API');
});

app.get('/users', (req, res) => {
  let sql = 'SELECT * FROM users';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});



app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Login attempt with email:', email);

  let sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }

    if (results.length > 0) {
      const user = results[0];
      console.log('User found:', user);

      if (password === user.password) {
        const userId = user.id;
        const token = jwt.sign({ id: user.id, role: user.role }, '6c782a4f71122b294110adca2395d14fe0479cb99a59ddc3570d2dcf8d465b91', { expiresIn: '1h' }); // Create JWT

        res.json({
          success: true,
          role: user.role,
          userId: user.id,  // Return userId in the response
          token: token      // Return the JWT token
        });
      } else {
        console.log('Invalid credentials');
        res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
    } else {
      console.log('No user found with this email');
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });
});

app.get('/api/myaccount', (req, res) => {
  const { email } = req.query;

  const sql = 'SELECT fullName, email, address, phone, role FROM users WHERE email = ?';
  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }

    if (result.length > 0) {
      const user = result[0];
      res.json({ success: true, user });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  });
});
app.put('/api/updateUser', (req, res) => {
  const { fullName, address, phone, email } = req.body;

  // Update query for the user data
  const sql = 'UPDATE users SET fullName = ?, address = ?, phone = ? WHERE email = ?';
  db.query(sql, [fullName, address, phone, email], (err, result) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }

    if (result.affectedRows > 0) {
      res.json({ success: true, message: 'User details updated successfully' });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  });
});

app.get('/api/menu', (req, res) => {
  const sql = `
      SELECT c.id AS categoryId, c.name AS categoryName, 
       d.id AS dishId, d.name AS dishName, d.image_url AS dishImage, 
       d.price AS dishPrice, d.description AS dishDescription
FROM categories c
LEFT JOIN dishes d ON c.id = d.category_id
ORDER BY c.id, d.id;

  `;
  db.query(sql, (err, results) => {
    if (err) throw err;

    // Organize the data into categories with their dishes
    const menu = {};
    results.forEach(row => {
      if (!menu[row.categoryId]) {
        menu[row.categoryId] = {
          categoryId: row.categoryId,
          categoryName: row.categoryName,
          categoryImage: row.categoryImage,
          dishes: []
        };
      }
      if (row.dishId) {
        menu[row.categoryId].dishes.push({
          dishId: row.dishId,
          dishName: row.dishName,
          dishImage: row.dishImage,
          dishPrice: row.dishPrice,
          dishDescription: row.dishDescription
        });
      }
    });

    res.json(Object.values(menu));
  });
});








app.post('/api/bookTable', (req, res) => {
  const { userId, tableId, bookingTime, duration } = req.body;

  // Validate input
  if (!userId || !tableId || !bookingTime || !duration) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  // Check if the table is available by checking its current status
  let sqlCheckAvailability = 'SELECT status FROM tables WHERE id = ?';
  db.query(sqlCheckAvailability, [tableId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }

    // If the table does not exist
    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'Table not found.' });
    }

    // Check if the table is already booked
    if (results[0].status === 'booked') {
      return res.status(400).json({ success: false, message: 'Table is already booked.' });
    }

    // Check if the table is already booked for the given time
    let sqlCheckBooking = 'SELECT * FROM bookings WHERE tableId = ? AND bookingTime = ?';
    db.query(sqlCheckBooking, [tableId, bookingTime], (err, bookingResults) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ success: false, message: 'Internal server error' });
      }

      if (bookingResults.length > 0) {
        return res.status(400).json({ success: false, message: 'Table is already booked for this time.' });
      }

      // Proceed with booking if the table is available
      let sqlInsertBooking = 'INSERT INTO bookings (userId, tableId, bookingTime, duration) VALUES (?, ?, ?, ?)';
      db.query(sqlInsertBooking, [userId, tableId, bookingTime, duration], (err) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ success: false, message: 'Booking failed' });
        }

        // Update table status to 'booked'
        let sqlUpdateTable = 'UPDATE tables SET status = ? WHERE id = ?';
        db.query(sqlUpdateTable, ['booked', tableId], (err) => {
          if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ success: false, message: 'Error updating table status' });
          }

          res.status(201).json({ success: true, message: 'Table successfully booked!' });
        });
      });
    });
  });
});


// Get available tables
app.get('/api/availableTables', (req, res) => {
  let sql = `SELECT * FROM tables WHERE status = 'available'`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Internal server error' });
    res.json(results);
  });
});

// Automatically release booked tables after the booking duration is over
cron.schedule('* * * * *', () => {
  let sql = `SELECT * FROM bookings WHERE status = 'active' AND 
             TIMESTAMPADD(MINUTE, duration, bookingTime) <= NOW()`;

  db.query(sql, (err, results) => {
    if (err) console.error('Error checking bookings:', err);

    if (results.length > 0) {
      results.forEach(booking => {
        let updateBookingSql = `UPDATE bookings SET status = 'completed' WHERE id = ?`;
        db.query(updateBookingSql, [booking.id], (err) => {
          if (err) console.error('Error updating booking status:', err);

          // Free the table
          let updateTableSql = `UPDATE tables SET status = 'available' WHERE id = ?`;
          db.query(updateTableSql, [booking.tableId], (err) => {
            if (err) console.error('Error releasing table:', err);
          });
        });
      });
    }
  });
});







app.use(bodyParser.json());

// Function to generate QR code for UPI payment



app.use('/api', router);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
