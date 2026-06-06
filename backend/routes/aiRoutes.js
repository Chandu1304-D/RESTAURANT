import express from 'express';
import Food from '../models/Food.js';
import Order from '../models/Order.js';

const router = express.Router();

// @desc    Get AI food recommendations base on past orders
// @route   GET /api/ai/recommendations
// @access  Public (Simulated)
router.get('/recommendations', async (req, res, next) => {
  try {
    // In a real application, this would pass user order history to an LLM like Gemini
    // For now, simulating the AI engine by grabbing highest rated global foods
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Get top 3 highest rated foods
    const recommendations = await Food.find({}).sort({ rating: -1 }).limit(3);
    
    // If empty DB, return some mocked up AI logic
    if (recommendations.length === 0) {
      return res.json([
        {
          name: "AI Suggests: Chef's Special Thali",
          reason: "Based on trending orders in your area",
          price: 299,
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop"
        },
        {
          name: "AI Suggests: Healthy Quinoa Salad",
          reason: "Aligns with your recent vegetarian preferences",
          price: 249,
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop"
        }
      ]);
    }

    const aiWrapped = recommendations.map(r => ({
      name: `AI Suggests: ${r.name}`,
      reason: 'Matched your flavor profile (Spicy/Savory)',
      price: r.price,
      image: r.image
    }));

    res.json(aiWrapped);
  } catch (error) {
    next(error);
  }
});

// @desc    AI Chatbot Query
// @route   POST /api/ai/chat
// @access  Public
router.post('/chat', async (req, res, next) => {
  try {
    const { message } = req.body;
    
    // Simple simulated chatbot
    let reply = "Hello! I am the Thrinethra AI assistant. I can help you with menu recommendations, reservations, and order tracking.";
    
    if (message.toLowerCase().includes('recommend') || message.toLowerCase().includes('food')) {
      reply = "Our top recommendation right now is the Hyderabadi Chicken Biryani! Would you like me to add it to your cart?";
    } else if (message.toLowerCase().includes('book') || message.toLowerCase().includes('table')) {
      reply = "You can book a table by heading over to the Reservations tab. Need help navigating there?";
    }

    res.json({ reply });
  } catch (error) {
    next(error);
  }
});

export default router;
