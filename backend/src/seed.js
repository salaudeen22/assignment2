import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Experience from './models/Experience.js';
import PromoCode from './models/PromoCode.js';
import connectDB from './config/db.js';

dotenv.config();

const experiences = [
  {
    name: 'Kayaking',
    location: 'Bangalore',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    about: 'Scenic routes, trained guides, and safety briefing. Minimum age 10. Helmet and Life jackets along with an expert will accompany in kayaking.',
    dateSlots: [
      {
        date: 'Oct 22',
        slots: [
          { time: '07:00 am', available: 4, total: 10 },
          { time: '09:00 am', available: 2, total: 10 },
          { time: '11:00 am', available: 5, total: 10 },
          { time: '01:00 pm', available: 0, total: 10 }
        ]
      },
      {
        date: 'Oct 23',
        slots: [
          { time: '07:00 am', available: 8, total: 10 },
          { time: '09:00 am', available: 6, total: 10 },
          { time: '11:00 am', available: 3, total: 10 },
          { time: '01:00 pm', available: 0, total: 10 }
        ]
      },
      {
        date: 'Oct 24',
        slots: [
          { time: '07:00 am', available: 10, total: 10 },
          { time: '09:00 am', available: 9, total: 10 },
          { time: '11:00 am', available: 7, total: 10 },
          { time: '01:00 pm', available: 2, total: 10 }
        ]
      },
      {
        date: 'Oct 25',
        slots: [
          { time: '07:00 am', available: 5, total: 10 },
          { time: '09:00 am', available: 4, total: 10 },
          { time: '11:00 am', available: 6, total: 10 },
          { time: '01:00 pm', available: 3, total: 10 }
        ]
      },
      {
        date: 'Oct 26',
        slots: [
          { time: '07:00 am', available: 7, total: 10 },
          { time: '09:00 am', available: 5, total: 10 },
          { time: '11:00 am', available: 8, total: 10 },
          { time: '01:00 pm', available: 4, total: 10 }
        ]
      }
    ]
  },
  {
    name: 'Nandi Hills Sunrise',
    location: 'Bangalore',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    about: 'Early morning trek to witness breathtaking sunrise views. Professional guide, breakfast included. Perfect for photography enthusiasts.',
    dateSlots: [
      {
        date: 'Oct 22',
        slots: [
          { time: '04:00 am', available: 6, total: 15 },
          { time: '04:30 am', available: 3, total: 15 }
        ]
      },
      {
        date: 'Oct 23',
        slots: [
          { time: '04:00 am', available: 10, total: 15 },
          { time: '04:30 am', available: 8, total: 15 }
        ]
      },
      {
        date: 'Oct 24',
        slots: [
          { time: '04:00 am', available: 12, total: 15 },
          { time: '04:30 am', available: 11, total: 15 }
        ]
      },
      {
        date: 'Oct 25',
        slots: [
          { time: '04:00 am', available: 5, total: 15 },
          { time: '04:30 am', available: 7, total: 15 }
        ]
      },
      {
        date: 'Oct 26',
        slots: [
          { time: '04:00 am', available: 9, total: 15 },
          { time: '04:30 am', available: 6, total: 15 }
        ]
      }
    ]
  },
  {
    name: 'Coffee Trail',
    location: 'Coorg',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800',
    about: 'Explore coffee plantations, learn about coffee processing, and taste fresh brews. Includes lunch and transportation.',
    dateSlots: [
      {
        date: 'Oct 22',
        slots: [
          { time: '08:00 am', available: 8, total: 12 },
          { time: '10:00 am', available: 5, total: 12 },
          { time: '02:00 pm', available: 3, total: 12 }
        ]
      },
      {
        date: 'Oct 23',
        slots: [
          { time: '08:00 am', available: 10, total: 12 },
          { time: '10:00 am', available: 7, total: 12 },
          { time: '02:00 pm', available: 6, total: 12 }
        ]
      },
      {
        date: 'Oct 24',
        slots: [
          { time: '08:00 am', available: 12, total: 12 },
          { time: '10:00 am', available: 9, total: 12 },
          { time: '02:00 pm', available: 4, total: 12 }
        ]
      },
      {
        date: 'Oct 25',
        slots: [
          { time: '08:00 am', available: 6, total: 12 },
          { time: '10:00 am', available: 8, total: 12 },
          { time: '02:00 pm', available: 7, total: 12 }
        ]
      },
      {
        date: 'Oct 26',
        slots: [
          { time: '08:00 am', available: 11, total: 12 },
          { time: '10:00 am', available: 10, total: 12 },
          { time: '02:00 pm', available: 5, total: 12 }
        ]
      }
    ]
  },
  {
    name: 'Boat Cruise',
    location: 'Goa',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    about: 'Relaxing boat cruise with music, dance, and dinner. Witness beautiful sunset views over the Arabian Sea.',
    dateSlots: [
      {
        date: 'Oct 22',
        slots: [
          { time: '05:00 pm', available: 20, total: 50 },
          { time: '06:00 pm', available: 15, total: 50 }
        ]
      },
      {
        date: 'Oct 23',
        slots: [
          { time: '05:00 pm', available: 30, total: 50 },
          { time: '06:00 pm', available: 25, total: 50 }
        ]
      },
      {
        date: 'Oct 24',
        slots: [
          { time: '05:00 pm', available: 40, total: 50 },
          { time: '06:00 pm', available: 35, total: 50 }
        ]
      },
      {
        date: 'Oct 25',
        slots: [
          { time: '05:00 pm', available: 18, total: 50 },
          { time: '06:00 pm', available: 22, total: 50 }
        ]
      },
      {
        date: 'Oct 26',
        slots: [
          { time: '05:00 pm', available: 28, total: 50 },
          { time: '06:00 pm', available: 20, total: 50 }
        ]
      }
    ]
  },
  {
    name: 'Bungee Jumping',
    location: 'Rishikesh',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1534880606858-29b0e8a24e8d?w=800',
    about: 'Experience the ultimate adrenaline rush with India\'s highest bungee jump. All safety equipment and professional instructors provided.',
    dateSlots: [
      {
        date: 'Oct 22',
        slots: [
          { time: '09:00 am', available: 4, total: 8 },
          { time: '11:00 am', available: 2, total: 8 },
          { time: '02:00 pm', available: 5, total: 8 },
          { time: '04:00 pm', available: 3, total: 8 }
        ]
      },
      {
        date: 'Oct 23',
        slots: [
          { time: '09:00 am', available: 6, total: 8 },
          { time: '11:00 am', available: 5, total: 8 },
          { time: '02:00 pm', available: 7, total: 8 },
          { time: '04:00 pm', available: 4, total: 8 }
        ]
      },
      {
        date: 'Oct 24',
        slots: [
          { time: '09:00 am', available: 8, total: 8 },
          { time: '11:00 am', available: 7, total: 8 },
          { time: '02:00 pm', available: 6, total: 8 },
          { time: '04:00 pm', available: 5, total: 8 }
        ]
      },
      {
        date: 'Oct 25',
        slots: [
          { time: '09:00 am', available: 3, total: 8 },
          { time: '11:00 am', available: 4, total: 8 },
          { time: '02:00 pm', available: 2, total: 8 },
          { time: '04:00 pm', available: 6, total: 8 }
        ]
      },
      {
        date: 'Oct 26',
        slots: [
          { time: '09:00 am', available: 5, total: 8 },
          { time: '11:00 am', available: 6, total: 8 },
          { time: '02:00 pm', available: 8, total: 8 },
          { time: '04:00 pm', available: 7, total: 8 }
        ]
      }
    ]
  },
  {
    name: 'Scuba Diving',
    location: 'Andaman',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    about: 'Discover the underwater world with certified PADI instructors. All equipment provided. No prior experience required.',
    dateSlots: [
      {
        date: 'Oct 22',
        slots: [
          { time: '08:00 am', available: 6, total: 10 },
          { time: '10:00 am', available: 4, total: 10 },
          { time: '12:00 pm', available: 3, total: 10 },
          { time: '02:00 pm', available: 5, total: 10 }
        ]
      },
      {
        date: 'Oct 23',
        slots: [
          { time: '08:00 am', available: 8, total: 10 },
          { time: '10:00 am', available: 7, total: 10 },
          { time: '12:00 pm', available: 6, total: 10 },
          { time: '02:00 pm', available: 9, total: 10 }
        ]
      },
      {
        date: 'Oct 24',
        slots: [
          { time: '08:00 am', available: 10, total: 10 },
          { time: '10:00 am', available: 9, total: 10 },
          { time: '12:00 pm', available: 8, total: 10 },
          { time: '02:00 pm', available: 7, total: 10 }
        ]
      },
      {
        date: 'Oct 25',
        slots: [
          { time: '08:00 am', available: 5, total: 10 },
          { time: '10:00 am', available: 6, total: 10 },
          { time: '12:00 pm', available: 4, total: 10 },
          { time: '02:00 pm', available: 8, total: 10 }
        ]
      },
      {
        date: 'Oct 26',
        slots: [
          { time: '08:00 am', available: 7, total: 10 },
          { time: '10:00 am', available: 8, total: 10 },
          { time: '12:00 pm', available: 9, total: 10 },
          { time: '02:00 pm', available: 10, total: 10 }
        ]
      }
    ]
  }
];

const promoCodes = [
  {
    code: 'SAVE10',
    discountType: 'percentage',
    discountValue: 10,
    active: true
  },
  {
    code: 'FLAT100',
    discountType: 'fixed',
    discountValue: 100,
    active: true
  },
  {
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    active: true
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Experience.deleteMany({});
    await PromoCode.deleteMany({});

    console.log('Existing data cleared');

    // Insert experiences
    const createdExperiences = await Experience.insertMany(experiences);
    console.log(`${createdExperiences.length} experiences added`);

    // Insert promo codes
    const createdPromoCodes = await PromoCode.insertMany(promoCodes);
    console.log(`${createdPromoCodes.length} promo codes added`);

    console.log('Database seeded successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
