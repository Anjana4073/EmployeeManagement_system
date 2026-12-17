import User from '../models/User.js';

// Get User Profile
export const getUserProfile = async (req, res) => {

    try {

        // Get user ID from authenticated request
        const userId = req.user.id;

        // Find user in MongoDB
        const user = await User.findById(userId).select('-password');

        // Check whether user exists
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Send user profile
        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch profile",
            error: error.message
        });

    }
};
