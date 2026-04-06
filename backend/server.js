const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const User = require('./models/User');

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const taskRoutes = require('./routes/taskRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.send('Xplore API is running...');
});

// Seed Admin Function
const seedAdmin = async () => {
    try {
        const adminExists = await User.findOne({ role: 'admin' });
        if (!adminExists) {
            await User.create({
                name: 'System Admin',
                email: 'admin@xplore.com',
                password: 'adminpassword123',
                role: 'admin',
                isApproved: true
            });
            console.log('✅ Admin initialized: admin@xplore.com / adminpassword123');
        }
    } catch (error) {
        console.error('❌ Admin initialization failed:', error.message);
    }
};

// Sequential Startup
const startServer = async () => {
    try {
        console.log('⏳ Starting Xplore backend...');
        
        // 1. Connect to Database
        await connectDB();
        
        // 2. Run Seeds
        await seedAdmin();
        
        // 3. Start Listening
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
