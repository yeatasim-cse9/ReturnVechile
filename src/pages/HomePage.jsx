import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import {
  Car,
  Truck,
  Heart,
  Search,
  Plus,
  LogIn,
  LogOut,
  User,
  Calendar,
  MapPin,
  Shield,
  Smartphone,
  DollarSign,
  Menu,
  X,
} from "lucide-react";

const HomePage = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [vehicleType, setVehicleType] = useState("Car");
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({
      vehicleType,
      fromLocation,
      toLocation,
      journeyDate,
    });
  };

  const vehicleIcons = {
    Car: <Car className="w-5 h-5" />,
    Ambulance: <Heart className="w-5 h-5" />,
    Truck: <Truck className="w-5 h-5" />,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/98 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-sm">
                <Car className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                ReturnVehicle
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a
                href="#"
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 px-4 py-2 rounded-lg hover:bg-blue-50"
              >
                <Search className="w-4 h-4" />
                <span className="font-medium">Search</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 px-4 py-2 rounded-lg hover:bg-blue-50"
              >
                <Plus className="w-4 h-4" />
                <span className="font-medium">Publish a ride</span>
              </a>
            </nav>

            {/* Auth Section */}
            <div className="flex items-center space-x-3">
              {currentUser ? (
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:flex items-center space-x-3 bg-gray-50 rounded-full pl-3 pr-4 py-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-800 font-medium text-sm">
                      {currentUser.displayName ||
                        currentUser.email?.split("@")[0]}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:block font-medium">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg transition-all duration-200 hover:bg-blue-50"
                  >
                    <LogIn className="w-4 h-4" />
                    <span className="font-medium">Log in</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Sign up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-100 py-4 space-y-2">
              <a
                href="#"
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Publish a ride</span>
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <div
        className="relative min-h-[90vh] bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(29, 78, 216, 0.8)), url('https://i.ibb.co/6cnyCYLc/3644592.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Hero Content */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight tracking-tight">
              Your pick of rides at{" "}
              <span className="text-yellow-300 inline-block">low prices</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light">
              No matter where you're going, by vehicle or rental, find the
              perfect ride from our wide range of destinations and routes at low
              prices.
            </p>
          </div>

          {/* Search Card */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/98 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="p-8 lg:p-10">
                {/* Vehicle Type Selector */}
                <div className="flex justify-center mb-10">
                  <div className="flex bg-gray-50 rounded-2xl p-1.5 border border-gray-200">
                    {["Car", "Ambulance", "Truck"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVehicleType(type)}
                        className={`relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 min-w-[120px] ${
                          vehicleType === type
                            ? "bg-white text-blue-600 shadow-lg scale-105 border border-blue-100"
                            : "text-gray-600 hover:text-blue-600 hover:bg-white/70"
                        }`}
                      >
                        <div className="flex items-center justify-center space-x-3">
                          <span
                            className={`transition-colors ${
                              vehicleType === type
                                ? "text-blue-600"
                                : "text-gray-400"
                            }`}
                          >
                            {vehicleIcons[type]}
                          </span>
                          <span className="text-base">{type}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Form */}
                <form onSubmit={handleSearch} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* From Location */}
                    <div className="relative group">
                      <label className="absolute -top-2 left-4 bg-white px-2 text-sm text-gray-600 font-semibold z-10">
                        Leaving from
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                          <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                        </div>
                        <input
                          type="text"
                          placeholder="Enter departure city"
                          value={fromLocation}
                          onChange={(e) => setFromLocation(e.target.value)}
                          className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 group-hover:border-gray-300 bg-white text-gray-800 font-medium placeholder-gray-400"
                          required
                        />
                      </div>
                    </div>

                    {/* To Location */}
                    <div className="relative group">
                      <label className="absolute -top-2 left-4 bg-white px-2 text-sm text-gray-600 font-semibold z-10">
                        Going to
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                          <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                        </div>
                        <input
                          type="text"
                          placeholder="Enter destination city"
                          value={toLocation}
                          onChange={(e) => setToLocation(e.target.value)}
                          className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 group-hover:border-gray-300 bg-white text-gray-800 font-medium placeholder-gray-400"
                          required
                        />
                      </div>
                    </div>

                    {/* Journey Date */}
                    <div className="relative group">
                      <label className="absolute -top-2 left-4 bg-white px-2 text-sm text-gray-600 font-semibold z-10">
                        Journey Date
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                          <Calendar className="w-4 h-4 text-blue-400" />
                        </div>
                        <input
                          type="date"
                          value={journeyDate}
                          onChange={(e) => setJourneyDate(e.target.value)}
                          className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 group-hover:border-gray-300 bg-white text-gray-800 font-medium"
                          required
                        />
                      </div>
                    </div>

                    {/* Search Button */}
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-4 px-6 rounded-xl font-bold hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 transition-all duration-200 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105 min-h-[56px]"
                      >
                        <Search className="w-5 h-5" />
                        <span className="text-base">Search</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why choose ReturnVehicle?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We make travelling safe, convenient and affordable for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="group text-center hover:transform hover:scale-105 transition-all duration-300 p-6 rounded-2xl hover:shadow-lg">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-md transition-shadow">
                <DollarSign className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                Your pick of rides at low prices
              </h3>
              <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                No matter where you're going, by vehicle or rental, find the
                perfect ride from our wide range of destinations and routes at
                low prices.
              </p>
            </div>

            <div className="group text-center hover:transform hover:scale-105 transition-all duration-300 p-6 rounded-2xl hover:shadow-lg">
              <div className="bg-gradient-to-br from-green-50 to-green-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-md transition-shadow">
                <Shield className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                Trust who you travel with
              </h3>
              <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                We take the time to get to know each of our members and drivers.
                We check reviews, profiles and IDs, so you know who you're
                travelling with.
              </p>
            </div>

            <div className="group text-center hover:transform hover:scale-105 transition-all duration-300 p-6 rounded-2xl hover:shadow-lg">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-md transition-shadow">
                <Smartphone className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                Scroll, click, tap and go!
              </h3>
              <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                Booking a ride has never been easier! Thanks to our simple app
                powered by great technology, you can book a ride close to you in
                just minutes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 py-24 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-10">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
              <Plus className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Driving in your vehicle soon?
            </h2>
            <p className="text-xl lg:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's make this your least expensive journey ever.
            </p>
          </div>

          <button className="bg-white text-blue-700 px-12 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl">
            Publish a ride
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
