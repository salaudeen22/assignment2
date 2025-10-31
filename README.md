# BookIt: Experiences & Slots

A fullstack web application for booking travel experiences with date and time slot selection. Built with the MERN stack (MongoDB, Express.js, React, Node.js) and TailwindCSS.

## 🌟 Features

- **Browse Experiences**: View a list of curated travel experiences with search functionality
- **Experience Details**: See detailed information about each experience with available dates and time slots
- **Slot Booking**: Select date, time, and quantity for booking
- **Promo Codes**: Apply discount codes at checkout (SAVE10, FLAT100, WELCOME20)
- **User Form**: Collect user information with validation
- **Booking Confirmation**: Get instant booking confirmation with reference ID
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Real-time Availability**: See real-time slot availability and sold-out status
- **Double-booking Prevention**: Transaction-based booking system prevents overbooking

## 🛠️ Tech Stack

### Frontend
- **React 19** with Vite
- **React Router DOM** for navigation
- **TailwindCSS** for styling
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **CORS** enabled for cross-origin requests
- **dotenv** for environment variables

## 📁 Project Structure

```
assignment2/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── models/
│   │   │   ├── Experience.js      # Experience schema
│   │   │   ├── Booking.js         # Booking schema
│   │   │   └── PromoCode.js       # Promo code schema
│   │   ├── controllers/
│   │   │   ├── experienceController.js
│   │   │   ├── bookingController.js
│   │   │   └── promoController.js
│   │   ├── routes/
│   │   │   ├── experienceRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   └── promoRoutes.js
│   │   ├── seed.js                # Database seeding script
│   │   └── server.js              # Express server
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Experience listing
│   │   │   ├── Details.jsx        # Experience details & slot selection
│   │   │   ├── Checkout.jsx       # User form & payment
│   │   │   └── Result.jsx         # Booking confirmation
│   │   ├── services/
│   │   │   └── api.js             # API service layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd assignment2
```

2. **Set up Backend**

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your MongoDB URI
# Example:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/bookit
# NODE_ENV=development

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

The backend server will run on `http://localhost:5000`

3. **Set up Frontend**

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file
# Example:
# VITE_API_URL=http://localhost:5000/api

# Start the frontend development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Experiences

- `GET /api/experiences` - Get all experiences
- `GET /api/experiences/:id` - Get experience by ID

### Bookings

- `POST /api/bookings` - Create a new booking
- `GET /api/bookings` - Get all bookings (optional)
- `GET /api/bookings/:refId` - Get booking by reference ID

### Promo Codes

- `POST /api/promo/validate` - Validate promo code

#### Example Request Body for Creating Booking:

```json
{
  "experienceId": "60d5ec49f1b2c8b1f8e4e1a1",
  "experienceName": "Kayaking",
  "userName": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "date": "Oct 22",
  "time": "07:00 am",
  "quantity": 2,
  "price": 999,
  "promoCode": "SAVE10",
  "discount": 199.8,
  "totalAmount": 1798.2
}
```

#### Example Request Body for Validating Promo:

```json
{
  "code": "SAVE10",
  "amount": 1999
}
```

## 🎨 Available Promo Codes

- **SAVE10** - 10% discount
- **FLAT100** - ₹100 flat discount
- **WELCOME20** - 20% discount

## 🌐 Application Flow

1. **Home Page** (`/`)
   - Browse all available experiences
   - Search experiences by name or location
   - Click "View Details" to see more information

2. **Details Page** (`/experience/:id`)
   - View experience details and description
   - Select date from available dates
   - Choose time slot (shows availability)
   - Select quantity
   - Click "Confirm" to proceed

3. **Checkout Page** (`/checkout`)
   - Review booking summary
   - Enter personal information (name, email, phone)
   - Apply promo code (optional)
   - Agree to terms and conditions
   - Click "Pay and Confirm"

4. **Result Page** (`/result`)
   - View booking confirmation with reference ID
   - See complete booking details
   - Return to home page

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookit
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 📦 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Key Features Implementation

### Double-booking Prevention
The application uses MongoDB transactions to ensure atomic operations when booking slots, preventing race conditions and overbooking.

### Form Validation
- Email format validation
- Phone number validation (10 digits)
- Required field checks
- Terms and conditions agreement

### Real-time Availability
- Shows remaining slots for each time slot
- Disables sold-out slots
- Prevents booking more than available slots

### Responsive Design
- Mobile-first approach
- Grid layouts adapt to screen size
- Touch-friendly buttons and inputs
- Optimized for all devices

## 🚢 Deployment

### Backend Deployment (Render/Railway)
1. Create account on Render or Railway
2. Create new Web Service
3. Connect your GitHub repository
4. Set environment variables
5. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Create account on Vercel or Netlify
2. Import your GitHub repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Set environment variables
6. Deploy

## 🤝 Contributing

This is a fullstack intern assignment project. Feel free to fork and customize for your own use.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a fullstack development assignment demonstrating MERN stack proficiency.

## 🐛 Known Issues / Future Improvements

- Add user authentication
- Implement payment gateway integration
- Add booking cancellation feature
- Email confirmation system
- Admin dashboard for managing experiences
- Review and rating system
- Booking history for users
- Multi-language support

## 📞 Support

For any queries or issues, please create an issue in the GitHub repository.

---

**Note**: Make sure MongoDB is running before starting the backend server. Update the `.env` files with your specific configuration before running the application.
