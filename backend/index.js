import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// Sample JSON data
const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        age: 28,
        role: "Developer"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        age: 32,
        role: "Designer"
    },
    {
        id: 3,
        name: "Mike Johnson",
        email: "mike@example.com",
        age: 25,
        role: "Product Manager"
    }
];

// GET endpoint for all users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// GET endpoint for a single user by ID
app.get('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(user => user.id === id);
    
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: "User not found" });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});