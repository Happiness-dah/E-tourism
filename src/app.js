import express, { Application, Request, Response } from 'express';
import mysql, { Connection } from 'mysql';

const app: Application = express();
const port: number = 3000;

// Create a connection to the MySQL database
const db: Connection = mysql.createConnection({
  host: 'localhost', // or your database host
  user: 'your_username',
  password: 'your_password',
  database: 'your_database_name' 
});

// Connect to the database
db.connect((err: mysql.MysqlError | null) => {
  if (err) {
    console.error('Error connecting to MySQL: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL as ID ' + db.threadId);
});

// Define an API route to get all tourist destinations
app.get('/api/destinations', (req: Request, res: Response) => {
  const sqlQuery: string = 'SELECT * FROM destinations';

  db.query(sqlQuery, (err: mysql.MysqlError | null, results: any) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching destinations');
      return;
    }
    
    // Send the query results as a JSON response
    res.json(results);
  });
});

// Start the server
app.listen(port, () => {
  console.log(`E-tourism app listening at http://localhost:${port}`);
});