const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function setupDatabase() {
  // Connect WITHOUT specifying a database first
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: process.env.DB_PORT || 3306,
  });

  console.log('✅ Connected to MySQL');

  // Create database
  await connection.query('CREATE DATABASE IF NOT EXISTS ideavault');
  console.log('✅ Database "ideavault" created');

  // Switch to it
  await connection.query('USE ideavault');

  // Create table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS ideas (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      category ENUM('App', 'Business', 'Social', 'Random', 'Other') DEFAULT 'Other',
      status ENUM('Captured', 'Exploring', 'Building', 'Done', 'Dropped') DEFAULT 'Captured',
      notes TEXT,
      date_logged DATE DEFAULT (CURRENT_DATE),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
  console.log('✅ Table "ideas" created');

  // Seed data
  const [rows] = await connection.query('SELECT COUNT(*) as count FROM ideas');
  if (rows[0].count === 0) {
    await connection.query(`
      INSERT INTO ideas (title, description, category, status, notes) VALUES
        ('AI Study Buddy', 'An app that quizzes you using spaced repetition and adapts to your learning style', 'App', 'Captured', NULL),
        ('Campus Food Co-op', 'Students share home-cooked meals instead of ordering delivery — cheaper and healthier', 'Social', 'Exploring', 'Talked to Anti-Gravity: The key challenge is trust and food safety. Maybe start with a small pilot in one hostel.'),
        ('Freelance Invoice Tool', 'Simple tool for freelancers to generate and track invoices with payment reminders', 'Business', 'Building', 'Core insight: Most freelancers use Google Docs for invoices. Beat that with one-click generation.')
    `);
    console.log('✅ Seed data inserted (3 ideas)');
  } else {
    console.log('ℹ️  Table already has data, skipping seed');
  }

  await connection.end();
  console.log('\n🎉 Database setup complete! Now run: npm run dev');
}

setupDatabase().catch((err) => {
  console.error('❌ Setup failed:', err.message);
  process.exit(1);
});
