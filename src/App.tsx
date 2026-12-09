
import { Headset } from 'lucide-react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import SchedulePage from './pages/SchedulePage';
import TicketsPage from './pages/TicketsPage';
import ProfilePage from './pages/ProfilePage';
import CruisePage from './pages/CruisePage';
import BookingPage from './pages/BookingPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import TicketDetailsPage from './pages/TicketDetailsPage';

import BottomNav from './components/BottomNav';

import './App.css';

export default function App() {
  return (
    <HashRouter>
      <div className="app">
        <header className="app-header">
          <div className="brand">
            ASTRA<span>MARINE</span>
          </div>

          <button
            className="support-button"
            aria-label="Поддержка"
          >
            <Headset size={23} />
          </button>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          <Route
            path="/cruise/:cruiseId"
            element={<CruisePage />}
          />

          <Route
            path="/booking/:departureId"
            element={<BookingPage />}
          />

          <Route
            path="/checkout/:departureId"
            element={<CheckoutPage />}
          />

          <Route
            path="/payment"
            element={<PaymentPage />}
          />

          <Route
            path="/order-success/:orderId"
            element={<OrderSuccessPage />}
          />

          <Route
            path="/tickets/:orderId"
            element={<TicketDetailsPage />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>

        <BottomNav />
      </div>
    </HashRouter>
  );
}
