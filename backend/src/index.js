require('dotenv').config();
const express = require('express');
const cors = require('cors'); // <-- import cors
const app = express();
const port = process.env.PORT || 4000;

const userRoutes = require('./routes/userRoutes');
const prisma = require('./prismaClient'); // for graceful shutdown

app.use(express.json());

// Enable CORS
app.use(cors({
  origin: 'https://user-mangement-ashen.vercel.app', // allow your Next.js frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.get('/', (req, res) => res.send('Hello from backend with Controllers & Routes!'));
app.use('/users', userRoutes);

const server = app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});

// Graceful shutdown
const shutdown = async () => {
  console.log('Shutting down...');
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
