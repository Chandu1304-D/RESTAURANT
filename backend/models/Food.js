import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    default: 0,
  },
  category: {
    type: String,
    required: true,
  },
  image: {
    type: String, 
    required: true,
  },
  isVeg: {
    type: Boolean,
    required: true,
    default: true,
  },
  rating: {
    type: Number,
    default: 5,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Food = mongoose.model('Food', foodSchema);
export default Food;
