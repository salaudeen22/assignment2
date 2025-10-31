import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  time: {
    type: String,
    required: true
  },
  available: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
});

const dateSlotSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  slots: [slotSchema]
});

const experienceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  about: {
    type: String,
    required: true
  },
  dateSlots: [dateSlotSchema]
}, {
  timestamps: true
});

const Experience = mongoose.model('Experience', experienceSchema);

export default Experience;
