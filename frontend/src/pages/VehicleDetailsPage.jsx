import { useState, useEffect } from "react";
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from "react-router-dom";
import { vehicleAPI, bookingAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  Car,
  Truck,
  Heart,
  ArrowLeft,
  MapPin,
  Users,
  Star,
  Calendar,
  Clock,
  Phone,
  Mail,
  Shield,
  Check,
  AlertCircle,
} from "lucide-react";

const VehicleDetailsPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Search parameters
  const fromLocation = searchParams.get("from") || "";
  const toLocation = searchParams.get("to") || "";
  const journeyDate = searchParams.get("date") || "";

  // Booking form state
  const [bookingData, setBookingData] = useState({
    passengers: 1,
    returnDate: "",
    specialRequests: "",
    distance: 250, // Default distance, should be calculated based on actual route
  });

  const vehicleIcons = {
    Car: <Car className="w-6 h-6" />,
    Ambulance: <Heart className="w-6 h-6" />,
    Truck: <Truck className="w-6 h-6" />,
  };

  useEffect(() => {
    fetchVehicleDetails();
  }, [id]);

  const fetchVehicleDetails = async () => {
    try {
      setLoading(true);
      const response = await vehicleAPI.getVehicleById(id);
      setVehicle(response.data.vehicle);
    } catch (err) {
      setError("Failed to fetch vehicle details");
      console.error("Vehicle fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      navigate("/login");
      return;
    }

    try {
      setBookingLoading(true);

      const booking = {
        vehicleId: vehicle._id,
        tripDetails: {
          from: {
            city: fromLocation,
            address: fromLocation,
          },
          to: {
            city: toLocation,
            address: toLocation,
          },
          distance: bookingData.distance,
          estimatedDuration: `${Math.round(bookingData.distance / 60)}h ${
            bookingData.distance % 60
          }m`,
          journeyDate: journeyDate,
          returnDate: bookingData.returnDate || null,
        },
        passengers: bookingData.passengers,
        specialRequests: bookingData.specialRequests,
      };

      const response = await bookingAPI.createBooking(booking);

      // Success - redirect to booking confirmation
      navigate(`/bookings/${response.data.booking._id}`, {
        state: {
          message: "Booking created successfully!",
          booking: response.data.booking,
        },
      });
    } catch (err) {
      setError(err.message || "Failed to create booking");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading vehicle details...</p>
        </div>
      </div>
    );
  }

  if (error && !vehicle) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Vehicle not found
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link
            to="/search"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Back to Search
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = vehicle ? vehicle.pricePerKm * bookingData.distance : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link
              to={`/search?vehicleType=${vehicle?.vehicleType}&from=${fromLocation}&to=${toLocation}&date=${journeyDate}`}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Results</span>
            </Link>

            {currentUser && (
              <div className="text-sm text-gray-600">
                Welcome, {currentUser.name}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Vehicle Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Vehicle Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">
                        {vehicleIcons[vehicle.vehicleType]}
                      </span>
                      <h1 className="text-3xl font-bold text-gray-900">
                        {vehicle.brand} {vehicle.model}
                      </h1>
                    </div>
                  </div>
                  <span className="px-4 py-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {vehicle.vehicleType}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-3 mx-auto">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {vehicle.seats}
                    </div>
                    <div className="text-sm text-gray-600">Seats</div>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-xl mb-3 mx-auto">
                      <MapPin className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-lg font-bold text-gray-900">
                      {vehicle.location.city}
                    </div>
                    <div className="text-sm text-gray-600">Location</div>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-yellow-50 rounded-xl mb-3 mx-auto">
                      <Star className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="text-lg font-bold text-gray-900">
                      {vehicle.rating.average.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {vehicle.rating.count} reviews
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-purple-50 rounded-xl mb-3 mx-auto">
                      <Calendar className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="text-lg font-bold text-gray-900">
                      {vehicle.year}
                    </div>
                    <div className="text-sm text-gray-600">Year</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Vehicle Details
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Plate Number:</span>{" "}
                        <span className="font-medium">
                          {vehicle.plateNumber}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Color:</span>{" "}
                        <span className="font-medium">{vehicle.color}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Price per KM:</span>{" "}
                        <span className="font-medium text-blue-600">
                          ৳{vehicle.pricePerKm}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Availability:</span>
                        <span
                          className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                            vehicle.availability
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {vehicle.availability ? "Available" : "Not Available"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {vehicle.features.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Features
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {vehicle.features.map((feature, index) => (
                          <span
                            key={index}
                            className="flex items-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg"
                          >
                            <Check className="w-4 h-4 text-green-600" />
                            <span>{feature}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Driver Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <span>Driver Information</span>
              </h3>

              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-gray-600">
                    {vehicle.driver.name.charAt(0)}
                  </span>
                </div>

                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-gray-900">
                    {vehicle.driver.name}
                  </h4>
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{vehicle.driver.email}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{vehicle.driver.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Book This Vehicle
              </h3>

              {/* Trip Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Trip Summary
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">From:</span>
                    <span className="font-medium">{fromLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">To:</span>
                    <span className="font-medium">{toLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">
                      {new Date(journeyDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Distance:</span>
                    <span className="font-medium">
                      {bookingData.distance} km
                    </span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                  {error}
                </div>
              )}

              {/* Booking Form */}
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Passengers
                  </label>
                  <select
                    value={bookingData.passengers}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        passengers: parseInt(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    {[...Array(vehicle.seats)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} passenger{i + 1 > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Return Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={bookingData.returnDate}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        returnDate: e.target.value,
                      }))
                    }
                    min={journeyDate}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    value={bookingData.specialRequests}
                    onChange={(e) =>
                      setBookingData((prev) => ({
                        ...prev,
                        specialRequests: e.target.value,
                      }))
                    }
                    placeholder="Any special requirements..."
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Price Summary */}
                <div className="border-t pt-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>
                        Base Price ({bookingData.distance} km × ৳
                        {vehicle.pricePerKm})
                      </span>
                      <span>৳{totalPrice}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg border-t pt-2">
                      <span>Total</span>
                      <span className="text-blue-600">৳{totalPrice}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading || !vehicle.availability}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {bookingLoading ? "Creating Booking..." : "Book Now"}
                </button>
              </form>

              {!currentUser && (
                <p className="text-sm text-gray-600 text-center mt-4">
                  <Link to="/login" className="text-blue-600 hover:underline">
                    Login
                  </Link>{" "}
                  to book this vehicle
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailsPage;
