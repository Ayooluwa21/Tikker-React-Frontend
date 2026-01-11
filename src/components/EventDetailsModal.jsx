import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiX, HiCalendar, HiLocationMarker, HiClock, HiTicket } from 'react-icons/hi';
import BookingConfirmationModal from './BookingConfirmationModal';
import { createBooking } from '../services/eventService';

export default function EventDetailsModal({ event, isOpen, onClose }) {
  const navigate = useNavigate();
  const [selectedTicketType, setSelectedTicketType] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!isOpen || !event) return null;

  // Sample ticket types (would come from backend)
  const ticketTypes = [
    { id: 1, name: 'General Admission', price: event.price, available: 100 },
    { id: 2, name: 'VIP', price: event.price * 1.5, available: 30 },
    { id: 3, name: 'Premium VIP', price: event.price * 2, available: 15 },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleBooking = () => {
    if (!selectedTicketType) {
      alert('Please select a ticket type');
      return;
    }
    setShowConfirmation(true);
  };

  const handleConfirmBooking = async () => {
    const ticket = ticketTypes.find((t) => t.id === selectedTicketType);
    const totalPrice = ticket.price * quantity;

    try {
      await createBooking({
        eventId: event.id,
        ticketTypeId: selectedTicketType,
        quantity,
        totalPrice,
      });

      // Reset modal state
      setSelectedTicketType(null);
      setQuantity(1);
      setShowConfirmation(false);
      onClose();

      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to complete booking');
    }
  };

  return (
    <div>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
        >
          <HiX className="w-6 h-6" />
        </button>

        {/* Event Image */}
        <div className="relative h-64 bg-primary-500 overflow-hidden">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <HiTicket className="text-white text-8xl opacity-20" />
            </div>
          )}
          {event.featured && (
            <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-bold">
              Featured
            </div>
          )}
        </div>

        {/* Event Details */}
        <div className="p-6">
          {/* Title and Description */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {event.title}
          </h1>
          <p className="text-gray-600 text-lg mb-6">{event.description}</p>

          {/* Date, Time, Location */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-start gap-3">
              <HiCalendar className="text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold text-gray-900">
                  {formatDate(event.date)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <HiClock className="text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm text-gray-500">Time</p>
                <p className="font-semibold text-gray-900">
                  {event.time || '7:00 PM'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <HiLocationMarker className="text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm text-gray-500">Venue</p>
                <p className="font-semibold text-gray-900">{event.location}</p>
              </div>
            </div>
          </div>

          {/* Ticket Selection */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Select Ticket Type
            </h2>
            <div className="space-y-3">
              {ticketTypes.map((ticket) => (
                <label
                  key={ticket.id}
                  className={`block p-4 rounded-lg border-2 cursor-pointer transition ${
                    selectedTicketType === ticket.id
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="ticket-type"
                        value={ticket.id}
                        checked={selectedTicketType === ticket.id}
                        onChange={() => setSelectedTicketType(ticket.id)}
                        className="w-4 h-4 text-primary-600"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">
                          {ticket.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {ticket.available} available
                        </p>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-primary-600">
                      ${ticket.price.toFixed(2)}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Quantity Selection */}
          {selectedTicketType && (
            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4 max-w-xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-bold"
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center px-3 py-2 border border-gray-300 rounded-lg"
                />
                <button
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Price Summary */}
          {selectedTicketType && (
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-gray-900">Total Price:</span>
                <span className="text-primary-600">
                  ${(
                    ticketTypes.find((t) => t.id === selectedTicketType)
                      .price * quantity
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Booking Button */}
          <div className="flex gap-3">
            <button
              onClick={handleBooking}
              className="flex-1 bg-primary-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-700 transition"
            >
              Book Ticket
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </div>
        </div>
      </div>

      <BookingConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        event={event}
        ticketType={ticketTypes.find((t) => t.id === selectedTicketType)}
        quantity={quantity}
        totalPrice={
          ticketTypes.find((t) => t.id === selectedTicketType)?.price * quantity || 0
        }
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}