import { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { bookingAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  CheckCircle,
  Car,
  Truck,
  Heart,
  MapPin,
  Calendar,
  Users,
  Phone,
  Mail,
  Clock,
  CreditCard,
  ArrowLeft,
} from "lucide-react";

const BookingConfirmationPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const { currentUser } = useAuth();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const successMessage = location.state?.message;

  const vehicleIcons = {
    Car: <Car className="w-5 h-5" />,
    Ambulance: <Heart className="w-5 h-5" />,
    Truck: <Truck className="w-5 h-5" />,
  };

  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-800",
    Confirmed: "bg-green-100 text-green-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-purple-100 text-purple-800",
    Cancelled: "bg-red-100 text-red-800",
  };

  useEffect(() => {
    fetchBookingDetails();
  }, [id]);

  const fetchBookingDetails = async () => {
    try {
      setLoading(true);
      const response = await bookingAPI.getBookingById(id);
      setBooking(response.data.booking);
    } catch (err) {
      setError("Failed to fetch booking details");
      console.error("Booking fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4">
            <CheckCircle className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Booking not found
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>

            {currentUser && (
              <div className="text-sm text-gray-600">
                Welcome, {currentUser.name}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <h3 className="text-lg font-medium text-green-800">
                  Booking Confirmed!
                </h3>
                <p className="text-green-700 mt-1">{successMessage}</p>
              </div>
            </div>
          </div>
        )}

        {/* Booking Details Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
            <div className="flex items-center justify-between text-white">
              <div>
                <h1 className="text-2xl font-bold">Booking Details</h1>
                <p className="text-blue-100 mt-1">Booking ID: {booking._id}</p>
              </div>
              <div className="text-right">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    statusColors[booking.status]
                  } bg-white bg-opacity-20`}
                >
                  {booking.status}
                </span>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Trip Information */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Trip Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm text-gray-600">From</p>
                      <p className="font-medium text-gray-900">
                        {booking.tripDetails.from.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div>
                      <p className="text-sm text-gray-600">To</p>
                      <p className="font-medium text-gray-900">
                        {booking.tripDetails.to.city}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Journey Date</p>
                      <p className="font-medium text-gray-900">
                        {new Date(
                          booking.tripDetails.journeyDate
                        ).toLocaleDateString("en-GB")}
                      </p>
                    </div>
                  </div>

                  {booking.tripDetails.returnDate && (
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Return Date</p>
                        <p className="font-medium text-gray-900">
                          {new Date(
                            booking.tripDetails.returnDate
                          ).toLocaleDateString("en-GB")}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-600">Passengers</p>
                      <p className="font-medium text-gray-900">
                        {booking.passengers} passenger
                        {booking.passengers > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="mb-8 border-t pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Vehicle Information
              </h2>
              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-blue-600">
                    {vehicleIcons[booking.vehicle.vehicleType]}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {booking.vehicle.brand} {booking.vehicle.model}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                    <div>
                      <span className="text-gray-600">Type:</span>
                      <span className="ml-2 font-medium">
                        {booking.vehicle.vehicleType}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Seats:</span>
                      <span className="ml-2 font-medium">
                        {booking.vehicle.seats}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Year:</span>
                      <span className="ml-2 font-medium">
                        {booking.vehicle.year}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Plate:</span>
                      <span className="ml-2 font-medium">
                        {booking.vehicle.plateNumber}
                      </span>
                    </div>
                  </div>

                  {booking.vehicle.features &&
                    booking.vehicle.features.length > 0 && (
                      <div className="mt-3">
                        <span className="text-gray-600 text-sm">Features:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {booking.vehicle.features
                            .slice(0, 4)
                            .map((feature, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md"
                              >
                                {feature}
                              </span>
                            ))}
                        </div>
                      </div>
                    )}
                </div>
              </div>
            </div>

            {/* Driver Information */}
            <div className="mb-8 border-t pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Driver Information
              </h2>
              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-600">
                    {booking.driver.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {booking.driver.name}
                  </h3>
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{booking.driver.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{booking.driver.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Information */}
            <div className="mb-8 border-t pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Pricing Details
              </h2>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Distance:</span>
                    <span className="font-medium">
                      {booking.tripDetails.distance} km
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Base Price:</span>
                    <span className="font-medium">
                      ৳{booking.pricing.basePrice}
                    </span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900">
                        Total Amount:
                      </span>
                      <span className="text-2xl font-bold text-blue-600">
                        ৳{booking.pricing.totalPrice}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Payment Status:</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        booking.paymentStatus === "Paid"
                          ? "bg-green-100 text-green-800"
                          : booking.paymentStatus === "Partial"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {booking.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Requests */}
            {booking.specialRequests && (
              <div className="mb-8 border-t pt-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Special Requests
                </h2>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-gray-800">{booking.specialRequests}</p>
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Booking Timeline
              </h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    Booked on{" "}
                    {new Date(booking.timeline.bookedAt).toLocaleString(
                      "en-GB"
                    )}
                  </span>
                </div>

                {booking.timeline.confirmedAt && (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Confirmed on{" "}
                      {new Date(booking.timeline.confirmedAt).toLocaleString(
                        "en-GB"
                      )}
                    </span>
                  </div>
                )}

                {booking.timeline.startedAt && (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Started on{" "}
                      {new Date(booking.timeline.startedAt).toLocaleString(
                        "en-GB"
                      )}
                    </span>
                  </div>
                )}

                {booking.timeline.completedAt && (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Completed on{" "}
                      {new Date(booking.timeline.completedAt).toLocaleString(
                        "en-GB"
                      )}
                    </span>
                  </div>
                )}

                {booking.timeline.cancelledAt && (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Cancelled on{" "}
                      {new Date(booking.timeline.cancelledAt).toLocaleString(
                        "en-GB"
                      )}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="border-t pt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/"
                  className="flex-1 bg-blue-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Book Another Ride
                </Link>

                {booking.status === "Pending" && (
                  <button
                    onClick={() => {
                      /* Cancel booking logic */
                    }}
                    className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Cancel Booking
                  </button>
                )}

                {booking.paymentStatus === "Pending" && (
                  <button
                    onClick={() => {
                      /* Payment logic */
                    }}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Pay Now</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;
