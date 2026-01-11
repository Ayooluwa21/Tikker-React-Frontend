import { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import EventCard from '../components/EventCard';
import EventDetailsModal from '../components/EventDetailsModal';
import { HiSparkles, HiArrowRight } from 'react-icons/hi';

const mockEvents = [
            {
              id: 1,
              title: 'Summer Music Festival',
              date: '2026-06-15',
              location: 'Central Park, NYC',
              description: 'An incredible outdoor music festival featuring top artists.',
              price: 45,
              featured: true,
              image: null,
            },
            {
              id: 2,
              title: 'Tech Conference 2026',
              date: '2026-03-20',
              location: 'San Francisco, CA',
              description: 'The biggest tech conference of the year with industry leaders.',
              price: 99,
              featured: true,
              image: null,
            },
            {
              id: 3,
              title: 'Broadway Show',
              date: '2026-02-28',
              location: 'Times Square, NYC',
              description: 'Experience the magic of Broadway live on stage.',
              price: 75,
              featured: false,
              image: null,
            },
            {
              id: 4,
              title: 'Jazz Night',
              date: '2026-02-14',
              location: 'Blue Note Jazz Club, NYC',
              description: 'An intimate evening of live jazz with renowned musicians.',
              price: 55,
              featured: false,
              image: null,
            },
            {
              id: 5,
              title: 'Food & Wine Expo',
              date: '2026-04-10',
              location: 'Miami Convention Center, FL',
              description: 'Taste cuisines from around the world with wine pairings.',
              price: 65,
              featured: false,
              image: null,
            },
            {
              id: 6,
              title: 'Sports Championship',
              date: '2026-05-05',
              location: 'Staples Center, LA',
              description: 'Watch the championship finals of your favorite sport.',
              price: 120,
              featured: false,
              image: null,
            },
            {
              id: 7,
              title: 'Art Exhibition',
              date: '2026-03-01',
              location: 'MoMA, NYC',
              description: 'Contemporary art exhibition featuring emerging artists.',
              price: 25,
              featured: false,
              image: null,
            },
            {
              id: 8,
              title: 'Comedy Night',
              date: '2026-02-20',
              location: 'Comedy Cellar, NYC',
              description: 'Laugh out loud with world-class comedians.',
              price: 35,
              featured: false,
              image: null,
            },
          ];

export default function Home() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        setEvents(mockEvents);
        setFilteredEvents(mockEvents);
      } catch (err) {
        console.error('Error loading events:', err);
        setEvents(mockEvents);
        setFilteredEvents(mockEvents);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const handleSearch = (searchParams) => {
    const filtered = events.filter((event) => {
      const matchesQuery =
        searchParams.query === '' ||
        event.title.toLowerCase().includes(searchParams.query.toLowerCase()) ||
        event.description
          .toLowerCase()
          .includes(searchParams.query.toLowerCase());

      const matchesDate =
        searchParams.date === '' ||
        event.date === searchParams.date;

      const matchesLocation =
        searchParams.location === '' ||
        event.location
          .toLowerCase()
          .includes(searchParams.location.toLowerCase());

      return matchesQuery && matchesDate && matchesLocation;
    });

    setFilteredEvents(filtered);
  };

  const featuredEvents = events.filter((event) => event.featured);
  const upcomingEvents = filteredEvents.sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const openEventModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeEventModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div>
      <HeroSection onSearch={handleSearch} />

      {featuredEvents.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div>
        <div className="flex items-center gap-3 mb-12">
          <HiSparkles className="text-primary-600 text-3xl" />
          <h2 className="text-4xl font-bold text-gray-900">
            Featured Events
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredEvents.map((event) => (
            <div
              key={event.id}
              className="transform hover:scale-105 transition"
            >
              <EventCard
                event={event}
                onClick={() => openEventModal(event)}
              />
            </div>
          ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              Upcoming Events
            </h2>
            <p className="text-gray-600 text-lg">
              Browse all available events and find something you love
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="text-center">
                <div className="inline-block animate-spin">
                  <div className="h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full"></div>
                </div>
                <p className="mt-4 text-gray-600 font-semibold">
                  Loading events...
                </p>
              </div>
            </div>
          ) : upcomingEvents.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={() => openEventModal(event)}
                  />
                ))}
              </div>

              {upcomingEvents.length > 8 && (
                <div className="text-center mt-12">
                  <button className="bg-primary-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-700 transition inline-flex items-center gap-2">
                    View All Events
                    <HiArrowRight />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg mb-4">
                No events found matching your search.
              </p>
              <button
                onClick={() =>
                  handleSearch({ query: '', date: '', location: '' })
                }
                className="bg-primary-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-700 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <EventDetailsModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={closeEventModal}
      />
    </div>
  );
}