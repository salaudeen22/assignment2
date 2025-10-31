import { useLocation, useNavigate } from 'react-router-dom';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state;

  // Redirect if no result data
  if (!result) {
    navigate('/');
    return null;
  }

  const { success, booking, refId, message } = result;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        {success ? (
          <div className="text-center">
            {/* Success Icon */}
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Booking Confirmed!
            </h1>

            <p className="text-gray-600 mb-6">
              Your booking has been successfully confirmed.
            </p>

            {/* Booking Details */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
              <div className="mb-4">
                <p className="text-sm text-gray-600">Reference ID</p>
                <p className="text-lg font-bold text-gray-900">{refId}</p>
              </div>

              {booking && (
                <>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Experience</span>
                      <span className="text-sm font-medium text-gray-900">
                        {booking.experienceName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Date</span>
                      <span className="text-sm font-medium text-gray-900">
                        {booking.date}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Time</span>
                      <span className="text-sm font-medium text-gray-900">
                        {booking.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Quantity</span>
                      <span className="text-sm font-medium text-gray-900">
                        {booking.quantity}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Paid</span>
                      <span className="text-xl font-bold text-gray-900">
                        ₹{booking.totalAmount}
                      </span>
                    </div>
                    {booking.discount > 0 && (
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-green-600">
                          Discount Applied ({booking.promoCode})
                        </span>
                        <span className="text-xs text-green-600">
                          -₹{booking.discount}
                        </span>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <p className="text-sm text-gray-600 mb-6">
              A confirmation email has been sent to {booking?.email}
            </p>

            <button
              onClick={() => navigate('/')}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <div className="text-center">
            {/* Error Icon */}
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-10 h-10 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Booking Failed
            </h1>

            <p className="text-gray-600 mb-6">
              {message || 'Something went wrong. Please try again.'}
            </p>

            <div className="space-y-3">
              <button
                onClick={() => navigate(-1)}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={() => navigate('/')}
                className="w-full py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Result;
