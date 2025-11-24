import { Request, Response } from 'express';
import User from '../models/User';
import generateToken from '../utils/generateToken';
import { AuthRequest } from '../middleware/auth';

export const registerUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            res.status(400).json({ message: 'Please fill in all fields' });
            return;
        }

        // make sure user doesn't already exist
        const userExists = await User.findOne({ email });
        if (userExists) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }

        const user = await User.create({
            name,
            email,
            password
        });

        res.status(201).json({
            _id: user._id.toString(),
            name: user.name,
            email: user.email,
            token: generateToken(user._id.toString())
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            message: 'Server error',
            error: (error as Error).message
        });
    }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({ message: 'Please provide email and password' });
            return;
        }

        // need to explicitly select password since we hid it in the model
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const isPasswordMatch = await user.comparePassword(password);
        if (!isPasswordMatch) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        res.status(200).json({
            _id: user._id.toString(),
            name: user.name,
            email: user.email,
            token: generateToken(user._id.toString())
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            message: 'Server error',
            error: (error as Error).message
        });
    }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        res.status(200).json({
            _id: req.user._id.toString(),
            name: req.user.name,
            email: req.user.email,
            avatar: req.user.avatar || '',
            bio: req.user.bio || ''
        });
    } catch (error) {
        console.error('Profile error:', error);
        res.status(500).json({
            message: 'Server error',
            error: (error as Error).message
        });
    }
};
