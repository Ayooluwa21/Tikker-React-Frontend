import { useEffect, useState, useMemo } from 'react';
import EventCard from '../components/EventCard';
import EventDetailsModal from '../components/EventDetailsModal';
import EventsFilter from '../components/EventsFilter';
import { fetchEvents } from '../services/eventService';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ category: 'all', date: '', minPrice: '', maxPrice: '' });
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchEvents();
        if (!mounted) return;
        // Ensure consistent fields
        const normalized = (data || []).map((e, idx) => ({
          id: e.id ?? idx,
          title: e.title ?? 'Untitled Event',
          date: e.date ?? '',
          location: e.location ?? '',
          description: e.description ?? '',
          price: e.price ?? 0,
          category: e.category ?? 'General',
          featured: e.featured ?? false,
          image: e.image ?? null,
        }));
        setEvents(normalized);
        setFiltered(normalized);
      } catch (err) {
        console.error(err);
        setError('Failed to load events.');
        setEvents([]);
        setFiltered([]);
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  // derive categories
  const categories = useMemo(() => {
    const set = new Set(events.map((e) => e.category || 'General'));
    return Array.from(set);
  }, [events]);

  useEffect(() => {
    const apply = () => {
      let res = [...events];
      if (filters.category && filters.category !== 'all') {
        res = res.filter((e) => e.category === filters.category);
      }
      if (filters.date) {
        res = res.filter((e) => e.date === filters.date);
      }
      if (filters.minPrice) {
        const min = Number(filters.minPrice) || 0;
        res = res.filter((e) => Number(e.price) >= min);
      }
      if (filters.maxPrice) {
        const max = Number(filters.maxPrice);
        if (!Number.isNaN(max)) res = res.filter((e) => Number(e.price) <= max);
      }
      // sort by date ascending
      res.sort((a, b) => new Date(a.date) - new Date(b.date));
      setFiltered(res);
    };

    apply();
  }, [events, filters]);

  const openEventModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeEventModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-primary-600">Events</h1>
        <p className="text-gray-600 mt-2">Browse and filter upcoming events.</p>
      </div>

      <EventsFilter categories={categories} onChange={(f) => setFilters(f)} />

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="text-center">
            <div className="inline-block animate-spin">
              <div className="h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full"></div>
            </div>
            <p className="mt-4 text-gray-600 font-semibold">Loading events...</p>
          </div>
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-600">{error}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No events found for the selected filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onClick={() => openEventModal(event)}
            />
          ))}
        </div>
      )}

      <EventDetailsModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={closeEventModal}
      />
    </div>
  );
}
