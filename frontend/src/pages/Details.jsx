import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getExperienceById } from '../services/api';

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [experience, setExperience] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchExperience();
  }, [id]);

  const fetchExperience = async () => {
    try {
      setLoading(true);
      const data = await getExperienceById(id);
      setExperience(data);
      // Auto-select first date if available
      if (data.dateSlots && data.dateSlots.length > 0) {
        setSelectedDate(data.dateSlots[0].date);
      }
    } catch (err) {
      setError('Failed to load experience details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getAvailableSlots = () => {
    if (!experience || !selectedDate) return [];
    const dateSlot = experience.dateSlots.find(ds => ds.date === selectedDate);
    return dateSlot ? dateSlot.slots : [];
  };

  const getSelectedSlot = () => {
    const slots = getAvailableSlots();
    return slots.find(slot => slot.time === selectedTime);
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }

    const selectedSlot = getSelectedSlot();
    if (selectedSlot.available < quantity) {
      alert(`Only ${selectedSlot.available} slots available`);
      return;
    }

    // Navigate to checkout with booking details
    navigate('/checkout', {
      state: {
        experience: {
          id: experience._id,
          name: experience.name,
          price: experience.price,
          image: experience.image
        },
        date: selectedDate,
        time: selectedTime,
        quantity: quantity,
        price: experience.price * quantity
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">{error || 'Experience not found'}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const availableSlots = getAvailableSlots();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Experience Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={experience.image}
                alt={experience.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {experience.name}
                </h1>
                <p className="text-gray-600 mb-4">{experience.location}</p>
                <p className="text-gray-700 mb-6">{experience.description}</p>

                {/* Date Selection */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Choose date</h3>
                  <div className="grid grid-cols-5 gap-2">
                    {experience.dateSlots.map((dateSlot) => (
                      <button
                        key={dateSlot.date}
                        onClick={() => {
                          setSelectedDate(dateSlot.date);
                          setSelectedTime('');
                        }}
                        className={`p-3 rounded-lg border-2 text-center transition-colors ${
                          selectedDate === dateSlot.date
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="font-semibold text-sm">{dateSlot.date}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">Choose time</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot.time}
                          onClick={() => setSelectedTime(slot.time)}
                          disabled={slot.available === 0}
                          className={`p-4 rounded-lg border-2 transition-colors ${
                            slot.available === 0
                              ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                              : selectedTime === slot.time
                              ? 'border-blue-600 bg-blue-50 text-blue-600'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{slot.time}</span>
                            <span className={`text-sm ${slot.available === 0 ? 'text-red-600' : 'text-gray-600'}`}>
                              {slot.available === 0 ? 'Sold out' : `${slot.available} left`}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      All times are in IST (GMT +5:30)
                    </p>
                  </div>
                )}

                {/* About Section */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-3">About</h3>
                  <p className="text-gray-700">{experience.about}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="mb-6">
                <div className="text-sm text-gray-600 mb-1">From</div>
                <div className="text-3xl font-bold text-gray-900">₹{experience.price}</div>
                <div className="text-sm text-gray-500">per person</div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 text-center border border-gray-300 rounded-lg py-2"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="mb-6 pb-6 border-b">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Total</span>
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{experience.price * quantity}
                  </span>
                </div>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleConfirm}
                disabled={!selectedDate || !selectedTime}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  selectedDate && selectedTime
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Confirm
              </button>

              {(!selectedDate || !selectedTime) && (
                <p className="text-sm text-red-600 mt-2 text-center">
                  Please select date and time
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Details;
