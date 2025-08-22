import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { vehicleAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  Car,
  Truck,
  Heart,
  MapPin,
  Users,
  Star,
  Calendar,
  ArrowLeft,
  Filter,
} from "lucide-react";
import AutocompleteInput from "../components/AutocompleteInput";
import { bangladeshCities } from "../data/cities";

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    vehicleType: searchParams.get("vehicleType") || "",
    city: searchParams.get("from") || "",
    minPrice: "",
    maxPrice: "",
    seats: "",
  });

  // Search parameters
  const fromLocation = searchParams.get("from") || "";
  const toLocation = searchParams.get("to") || "";
  const journeyDate = searchParams.get("date") || "";

  const vehicleIcons = {
    Car: <Car className="w-5 h-5" />,
    Ambulance: <Heart className="w-5 h-5" />,
    Truck: <Truck className="w-5 h-5" />,
  };

  useEffect(() => {
    fetchVehicles();
  }, [searchParams]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const params = {
        vehicleType: filters.vehicleType,
        city: filters.city || fromLocation, // Use filter city or search from location
      };

      const response = await vehicleAPI.getAllVehicles(params);
      setVehicles(response.data.vehicles);
      setError("");
    } catch (err) {
      setError("Failed to fetch vehicles");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const applyFilters = () => {
    fetchVehicles();
  };

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (filters.minPrice && vehicle.pricePerKm < parseFloat(filters.minPrice))
      return false;
    if (filters.maxPrice && vehicle.pricePerKm > parseFloat(filters.maxPrice))
      return false;
    if (filters.seats && vehicle.seats < parseInt(filters.seats)) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching vehicles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Search</span>
              </Link>
              <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-bold text-gray-900">
                  Search Results
                </h1>
              </div>
            </div>

            {currentUser && (
              <div className="text-sm text-gray-600">
                Welcome, {currentUser.name}
              </div>
            )}
          </div>

          {/* Search Summary */}
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>
                  <strong>From:</strong> {fromLocation || "Any location"}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>
                  <strong>To:</strong> {toLocation || "Any destination"}
                </span>
              </div>
              {journeyDate && (
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>
                    <strong>Date:</strong>{" "}
                    {new Date(journeyDate).toLocaleDateString()}
                  </span>
                </div>
              )}
              <div className="flex items-center space-x-2">
                {vehicleIcons[filters.vehicleType] && (
                  <>
                    {vehicleIcons[filters.vehicleType]}
                    <span>
                      <strong>Type:</strong> {filters.vehicleType}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </h3>

              <div className="space-y-6">
                {/* Vehicle Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehicle Type
                  </label>
                  <select
                    value={filters.vehicleType}
                    onChange={(e) =>
                      handleFilterChange("vehicleType", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Types</option>
                    <option value="Car">Car</option>
                    <option value="Ambulance">Ambulance</option>
                    <option value="Truck">Truck</option>
                  </select>
                </div>

                {/* City Filter with Autocomplete */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Filter by City
                  </label>
                  <AutocompleteInput
                    placeholder="Enter city name"
                    value={filters.city}
                    onChange={(value) => handleFilterChange("city", value)}
                    suggestions={bangladeshCities}
                    icon={MapPin}
                    iconColor="text-gray-400"
                  />
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price per KM (BDT)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) =>
                        handleFilterChange("minPrice", e.target.value)
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) =>
                        handleFilterChange("maxPrice", e.target.value)
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Minimum Seats */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Seats
                  </label>
                  <select
                    value={filters.seats}
                    onChange={(e) =>
                      handleFilterChange("seats", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Any</option>
                    <option value="2">2+</option>
                    <option value="4">4+</option>
                    <option value="6">6+</option>
                    <option value="8">8+</option>
                  </select>
                </div>

                <button
                  onClick={applyFilters}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Apply Filters
                </button>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setFilters({
                      vehicleType: "",
                      city: "",
                      minPrice: "",
                      maxPrice: "",
                      seats: "",
                    });
                    fetchVehicles();
                  }}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {filteredVehicles.length} vehicle
                {filteredVehicles.length !== 1 ? "s" : ""} found
              </h2>
              {filters.city && (
                <p className="text-gray-600 mt-1">
                  Filtered by: {filters.city}
                </p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <div className="space-y-6">
              {filteredVehicles.map((vehicle) => (
                <div
                  key={vehicle._id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-blue-600">
                              {vehicleIcons[vehicle.vehicleType]}
                            </span>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {vehicle.brand} {vehicle.model}
                            </h3>
                          </div>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                            {vehicle.vehicleType}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                              vehicle.availability
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {vehicle.availability ? "Available" : "Unavailable"}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>{vehicle.seats} seats</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{vehicle.location.city}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Star className="w-4 h-4" />
                            <span>
                              {vehicle.rating.average.toFixed(1)} (
                              {vehicle.rating.count} reviews)
                            </span>
                          </div>
                          <div className="text-gray-600">
                            <span className="font-medium">
                              {vehicle.plateNumber}
                            </span>
                          </div>
                        </div>

                        {vehicle.features.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {vehicle.features
                              .slice(0, 3)
                              .map((feature, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                                >
                                  {feature}
                                </span>
                              ))}
                            {vehicle.features.length > 3 && (
                              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                                +{vehicle.features.length - 3} more
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>Driver: {vehicle.driver?.name}</span>
                          <span>•</span>
                          <span>Year: {vehicle.year}</span>
                          <span>•</span>
                          <span>Color: {vehicle.color}</span>
                        </div>
                      </div>

                      <div className="mt-4 sm:mt-0 sm:ml-6 text-center">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                          ৳{vehicle.pricePerKm}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">per km</div>

                        <Link
                          to={`/vehicles/${vehicle._id}?from=${fromLocation}&to=${toLocation}&date=${journeyDate}`}
                          className={`inline-block w-full sm:w-auto px-6 py-3 rounded-lg font-medium transition-colors text-center ${
                            vehicle.availability
                              ? "bg-blue-600 text-white hover:bg-blue-700"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                          onClick={
                            !vehicle.availability
                              ? (e) => e.preventDefault()
                              : undefined
                          }
                        >
                          {vehicle.availability ? "Book Now" : "Unavailable"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredVehicles.length === 0 && !loading && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Car className="w-16 h-16 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No vehicles found
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search criteria or filters.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/"
                      className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Start New Search
                    </Link>
                    <button
                      onClick={() => {
                        setFilters({
                          vehicleType: "",
                          city: "",
                          minPrice: "",
                          maxPrice: "",
                          seats: "",
                        });
                        fetchVehicles();
                      }}
                      className="inline-block bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
