import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import VehicleDetailsPage from "./pages/VehicleDetailsPage";
import BookingConfirmationPage from "./pages/BookingConfirmationPage";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/vehicles/:id" element={<VehicleDetailsPage />} />
          <Route path="/bookings/:id" element={<BookingConfirmationPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
