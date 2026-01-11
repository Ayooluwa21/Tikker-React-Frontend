import { useState } from 'react';
import { HiX, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi';

export default function BookingConfirmationModal({
  isOpen,
  onClose,
  event,
  ticketType,
  quantity,
  totalPrice,
  onConfirm,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleConfirmBooking = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await onConfirm();
      setSuccess(true);
      // Auto-close after 2 seconds on success
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to complete booking. Please try again.');
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-8 text-center">
          <HiCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h2>
          <p className="text-gray-600 mb-6">
            Your tickets have been successfully booked. Redirecting to dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">
            Confirm Booking
          </h2>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="text-gray-500 hover:text-gray-700 disabled:opacity-50"
          >
            <HiX className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Event Info */}
          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-1">Event</p>
            <p className="text-lg font-bold text-gray-900">{event.title}</p>
          </div>

          {/* Booking Details */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Ticket Type:</span>
              <span className="font-semibold text-gray-900">
                {ticketType.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Unit Price:</span>
              <span className="font-semibold text-gray-900">
                ${ticketType.price.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Quantity:</span>
              <span className="font-semibold text-gray-900">{quantity}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex justify-between">
              <span className="font-bold text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-primary-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <HiExclamationCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Terms Agreement */}
          <label className="flex items-start gap-3 mb-6">
            <input
              type="checkbox"
              className="w-4 h-4 text-primary-600 rounded mt-1"
              defaultChecked
            />
            <span className="text-sm text-gray-600">
              I agree to the terms and conditions. No refunds are available for
              purchased tickets.
            </span>
          </label>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleConfirmBooking}
              disabled={isLoading}
              className="flex-1 bg-primary-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : 'Confirm & Pay'}
            </button>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
