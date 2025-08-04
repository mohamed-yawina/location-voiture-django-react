import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import CarsPage from './pages/CarsPage';
import CarDetailsPage from './pages/CarDetailsPage';
import BookingPage from './pages/BookingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ScrollToTop from './components/utils/ScrollToTop';
import AdminDashboard from './dashboard/AdminDashboard';
import Commentaires from './dashboard/Commentaires';
import ReservationPage from './dashboard/ReservationPage';
import VoituresPage from './dashboard/VoituresPage';
import Login from './pages/Login';
import { useEffect } from 'react';
import Register from './pages/Register';



// import AdminDashboardPage from './dashboard/AdminDashboard';
// import TablesPage from './dashboard/TablesPage';
// import MessagesPage from './dashboard/MessagesPage';



function App() {
  const location = useLocation();

  // Liste des routes sans Header/Footer
  const hideLayoutRoutes = ['/dashboard', '/dashboard/commentaires', '/dashboard/reservation', '/dashboard/voitures'];

  const shouldHideLayout = hideLayoutRoutes.includes(location.pathname);

   useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');

    if (sessionId) {
      fetch(`http://127.0.0.1:8000/api/verify-payment/?session_id=${sessionId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.status === 'ok') {
            console.log('✅ Paiement confirmé, email envoyé');
            // Optionnel : tu peux aussi afficher une alerte
            // alert("Votre paiement a bien été reçu !");
          } else {
            console.log('❌ Paiement non confirmé');
          }
        })
        .catch((err) => {
          console.error('Erreur de vérification de paiement :', err);
        });
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-secondary-50">
      <ScrollToTop />

      {!shouldHideLayout && <Header />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<CarsPage />} />
          <Route path="/cars/:id" element={<CarDetailsPage />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          
           <Route path="/dashboard" element={< AdminDashboard/>}>
    {/* <Route index element={<AdminDashboardPage />} /> */}
    <Route path="Commentaires" element={<Commentaires />} />
    <Route path="reservation" element={<ReservationPage />} />
    <Route path="voitures" element={<VoituresPage />} />
    {/* <Route path="messages" element={<MessagesPage />} /> */}
    
  </Route>
        </Routes>
      </main>

      {!shouldHideLayout && <Footer />}
    </div>
  );
}

export default App;
