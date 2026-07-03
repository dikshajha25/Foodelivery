export const healthCheck = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Food Delivery API is Running 🚀",
        version: "1.0.0"
    });
};