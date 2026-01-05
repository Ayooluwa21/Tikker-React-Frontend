import { useState } from 'react';
import { HiSearch, HiCalendar, HiLocationMarker } from 'react-icons/hi';

export default function HeroSection({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      query: searchQuery,
      date: searchDate,
      location: searchLocation,
    });
  };

  return (
    <section className="relative bg-primary-700 text-white py-20">
      <div className="container mx-auto px-4 relative z-10">
        {/* Hero Text */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Discover Amazing Events
          </h1>
          <p className="text-xl md:text-2xl text-primary-100">
            Find and book the best events in your area
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-lg shadow-2xl p-6 md:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-3">
              {/* Search Input */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  What are you looking for?
                </label>
                <div className="flex items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-300 focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500">
                  <HiSearch className="text-gray-400 text-xl" />
                  <input
                    type="text"
                    placeholder="Search events, concerts, shows..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 ml-2 bg-transparent outline-none text-gray-900 placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Date Input */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Date
                </label>
                <div className="flex items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-300 focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500">
                  <HiCalendar className="text-gray-400 text-lg" />
                  <input
                    type="date"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="flex-1 ml-2 bg-transparent outline-none text-gray-900"
                  />
                </div>
              </div>

              {/* Location Input */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Location
                </label>
                <div className="flex items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-300 focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500">
                  <HiLocationMarker className="text-gray-400 text-lg" />
                  <input
                    type="text"
                    placeholder="City or venue"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="flex-1 ml-2 bg-transparent outline-none text-gray-900 placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="md:col-span-4 sm:col-span-1">
                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-700 transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <HiSearch className="text-lg" />
                  Search Events
                </button>
              </div>
            </div>
          </form>

          {/* Quick Filters */}
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <button
              onClick={() => {
                setSearchQuery('concerts');
                handleSearch({ preventDefault: () => {} });
              }}
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full transition"
            >
              Concerts
            </button>
            <button
              onClick={() => {
                setSearchQuery('sports');
                handleSearch({ preventDefault: () => {} });
              }}
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full transition"
            >
              Sports
            </button>
            <button
              onClick={() => {
                setSearchQuery('theater');
                handleSearch({ preventDefault: () => {} });
              }}
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full transition"
            >
              Theater
            </button>
            <button
              onClick={() => {
                setSearchQuery('festivals');
                handleSearch({ preventDefault: () => {} });
              }}
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full transition"
            >
              Festivals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
