const bcrypt =require('bcrypt');
const UserModel = require('../Models/User');
const jwt = require('jsonwebtoken');

 const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // ✅ 1. Validate input
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required',
                success: false
            });
        }

        // ✅ 2. Check existing user
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists, you can login',
                success: false
            });
        }

        // ✅ 3. Hash password BEFORE saving
        const hashedPassword = await bcrypt.hash(password, 10);

        // ✅ 4. Create user properly
        const user = new UserModel({
            name,
            email,
            password
        });

        await user.save();

        // ✅ 5. Send response
        res.status(201).json({
            message: 'User created successfully',
            success: true
        });

    } catch (error) {
        console.error(error); // 🔍 helpful for debugging

        res.status(500).json({
            message: 'Internal server error',
            success: false
        });
    }
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(403).json({ message: 'User not found', success: false });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(403).json({ message: 'Invalid credentials', success: false });
        }
        const jwtToken = jwt.sign({email:user.email, id:user._id},
                process.env.jwt_secret,
            {expiresIn:'1h'})
        res.status(200).json({ message: 'Login successful', success: true, jwtToken,email: user.email, name: user.name });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error', success: false });
    }
}

module.exports = { signup, login };