import Reservation from '../models/Reservation.js';

// @desc    Create a new reservation
// @route   POST /api/reservations
// @access  Public (or Private depending on requirements, let's keep it public for easy booking)
export const createReservation = async (req, res, next) => {
  try {
    const { name, phone, date, time, guests, specialRequests } = req.body;

    // Optional: link to customer if logged in
    const customer = req.user ? req.user._id : undefined;

    const reservation = new Reservation({
      customer,
      name,
      phone,
      date,
      time,
      guests,
      specialRequests,
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
export const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({}).sort({ date: -1 });
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id/status
// @access  Private/Admin
export const updateReservationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      if (['Pending', 'Approved', 'Rejected'].includes(status)) {
        reservation.status = status;
        const updatedReservation = await reservation.save();
        res.json(updatedReservation);
      } else {
        res.status(400);
        throw new Error('Invalid status');
      }
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};
