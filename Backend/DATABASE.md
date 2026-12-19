# Database Setup

This project uses MongoDB Atlas with Mongoose for database connection.

1. Install dependencies using `npm install`.
2. Create a `.env` file in the project root.
3. Add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Replace the placeholder with your MongoDB Atlas connection string.
5. Start the server:

```bash
npm run dev
```

The server connects to MongoDB before starting the application.

**Note:** Keep your `.env` file private and never upload it to GitHub.