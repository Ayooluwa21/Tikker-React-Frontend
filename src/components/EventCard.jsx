import { HiCalendar, HiLocationMarker, HiTicket } from 'react-icons/hi';

export default function EventCard({ event, onClick }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105 cursor-pointer"
    >
      {/* Event Image */}
      <div className="relative h-48 bg-primary-500 overflow-hidden">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <HiTicket className="text-white text-6xl opacity-20" />
          </div>
        )}
        {event.featured && (
          <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
            Featured
          </div>
        )}
      </div>

      {/* Event Details */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
          {event.title}
        </h3>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <HiCalendar className="text-primary-600 flex-shrink-0" />
          <span>{formatDate(event.date)}</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
          <HiLocationMarker className="text-primary-600 flex-shrink-0" />
          <span className="truncate">{event.location}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {event.description}
        </p>

        {/* Price and Button */}
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-primary-600">
              ${event.price}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition font-semibold"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
