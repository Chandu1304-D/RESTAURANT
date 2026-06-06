import Food from '../models/Food.js';

// @desc    Fetch all foods
// @route   GET /api/foods
// @access  Public
export const getFoods = async (req, res, next) => {
  try {
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    // Filter by category
    const category = req.query.category ? { category: req.query.category } : {};
    
    // Filter by veg/non-veg
    const isVeg = req.query.isVeg !== undefined ? { isVeg: req.query.isVeg === 'true' } : {};

    const query = { ...keyword, ...category, ...isVeg };

    const foods = await Food.find(query);
    res.json(foods);
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single food
// @route   GET /api/foods/:id
// @access  Public
export const getFoodById = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);

    if (food) {
      res.json(food);
    } else {
      res.status(404);
      throw new Error('Food not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a food
// @route   POST /api/foods
// @access  Private/Admin
export const createFood = async (req, res, next) => {
  try {
    const food = new Food({
      name: 'Sample name',
      price: 0,
      description: 'Sample description',
      category: 'Sample category',
      image: '/images/sample.jpg',
      isVeg: true,
    });

    const createdFood = await food.save();
    res.status(201).json(createdFood);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a food
// @route   PUT /api/foods/:id
// @access  Private/Admin
export const updateFood = async (req, res, next) => {
  try {
    const { name, price, description, image, category, isVeg } = req.body;

    const food = await Food.findById(req.params.id);

    if (food) {
      food.name = name;
      food.price = price;
      food.description = description;
      food.image = image;
      food.category = category;
      food.isVeg = isVeg;

      const updatedFood = await food.save();
      res.json(updatedFood);
    } else {
      res.status(404);
      throw new Error('Food not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a food
// @route   DELETE /api/foods/:id
// @access  Private/Admin
export const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);

    if (food) {
      await Food.deleteOne({ _id: food._id });
      res.json({ message: 'Food removed' });
    } else {
      res.status(404);
      throw new Error('Food not found');
    }
  } catch (error) {
    next(error);
  }
};
