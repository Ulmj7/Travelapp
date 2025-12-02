import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { Search, Menu, User as UserIcon, LogOut, Phone, Instagram, Facebook, Twitter, Globe, MapPin, Star } from 'lucide-react';

import { MOCK_TRIPS, APP_NAME, SUPPORT_PHONE, SUPPORT_EMAIL } from './constants';
import { Trip, User, Booking, SearchFilters } from './types';
import { TripCard } from './components/TripCard';
import { Button } from './components/Button';
import { Modal } from './components/Modal';
import { AiAssistant } from './components/AiAssistant';
import { Dashboard } from './pages/Dashboard';

// --- COMPONENTS ---

const Header: React.FC<{ 
  user: User | null; 
  onLoginClick: () => void; 
  onLogout: () => void;
  onSearch: (q: string) => void;
}> = ({ user, onLoginClick, onLogout, onSearch }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
    navigate('/search');
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold">
            TU
          </div>
          <span className="text-xl font-bold tracking-tight text-neutral-900 hidden sm:block">{APP_NAME}</span>
        </div>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex max-w-md flex-1 mx-8 relative">
          <input
            type="text"
            placeholder="Search destination..."
            className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-2 pl-4 pr-10 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-400 hover:text-primary-600">
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center text-sm font-medium text-neutral-600 hover:text-primary-600">
            <Globe className="mr-1 h-4 w-4" /> EN
          </button>
          
          {user ? (
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
                <UserIcon className="mr-2 h-4 w-4" /> Account
              </Button>
            </div>
          ) : (
            <Button variant="primary" size="sm" onClick={onLoginClick}>
              Log In
            </Button>
          )}
          
          {/* Mobile Menu Button - simplified */}
          <button className="md:hidden p-2 text-neutral-600">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-neutral-900 text-white pt-12 pb-6">
    <div className="container mx-auto px-4">
      <div className="grid gap-8 md:grid-cols-4 mb-8">
        <div>
          <h3 className="text-lg font-bold mb-4 text-primary-500">{APP_NAME}</h3>
          <p className="text-neutral-400 text-sm">Crafting unforgettable journeys for the modern explorer.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>FAQ</li>
            <li>Contact Agency</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li className="flex items-center gap-2"><Phone className="h-3 w-3"/> {SUPPORT_PHONE}</li>
            <li>{SUPPORT_EMAIL}</li>
            <li>Ulaanbaatar, Mongolia</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <Instagram className="h-5 w-5 text-neutral-400 hover:text-primary-500 cursor-pointer" />
            <Facebook className="h-5 w-5 text-neutral-400 hover:text-primary-500 cursor-pointer" />
            <Twitter className="h-5 w-5 text-neutral-400 hover:text-primary-500 cursor-pointer" />
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-800 pt-6 text-center text-xs text-neutral-500">
        © 2024 {APP_NAME}. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- PAGES ---

const HomePage: React.FC<{ onTripClick: (id: string) => void }> = ({ onTripClick }) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero */}
      <section className="relative h-[500px] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/1920/1080?random=hero" 
            alt="Hero" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-[1px]" />
        </div>
        <div className="relative z-10 px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Discover the Unseen World</h1>
          <p className="text-lg md:text-xl mb-8 text-neutral-100 font-light">Curated adventures for those who seek more than just a destination.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => navigate('/search')}
            >
              Start Exploring
            </Button>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-neutral-900">Featured Adventures</h2>
          <Button variant="ghost" onClick={() => navigate('/search')}>View All</Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_TRIPS.map(trip => (
            <TripCard key={trip.id} trip={trip} onClick={onTripClick} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-primary-50 py-16">
         <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">Browse by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {['Adventure', 'Cultural', 'Relaxation', 'Luxury'].map((cat) => (
                  <div key={cat} onClick={() => navigate('/search')} className="cursor-pointer bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all text-center border border-transparent hover:border-primary-200 group">
                     <h3 className="font-semibold text-neutral-800 group-hover:text-primary-600">{cat}</h3>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

const SearchPage: React.FC<{ 
  filters: SearchFilters; 
  onTripClick: (id: string) => void 
}> = ({ filters, onTripClick }) => {
  // Simple client-side filtering
  const filteredTrips = MOCK_TRIPS.filter(t => 
    t.title.toLowerCase().includes(filters.query.toLowerCase()) || 
    t.location.toLowerCase().includes(filters.query.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8 min-h-[60vh]">
      <h1 className="text-2xl font-bold mb-6">Search Results {filters.query && `for "${filters.query}"`}</h1>
      {filteredTrips.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTrips.map(trip => (
            <TripCard key={trip.id} trip={trip} onClick={onTripClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-neutral-500">
          No trips found matching your criteria.
        </div>
      )}
    </div>
  );
};

const TripDetailsPage: React.FC<{ 
  user: User | null;
  onBookClick: (trip: Trip) => void; 
}> = ({ user, onBookClick }) => {
  const { pathname } = useLocation();
  const tripId = pathname.split('/').pop();
  const trip = MOCK_TRIPS.find(t => t.id === tripId);

  if (!trip) return <div>Trip not found</div>;

  return (
    <div className="bg-white min-h-screen pb-12">
      <div className="relative h-[400px]">
        <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 text-white w-full container mx-auto">
          <div className="inline-block px-3 py-1 bg-secondary-500 text-white text-xs font-bold rounded-full mb-2 uppercase tracking-wide">
            {trip.category}
          </div>
          <h1 className="text-4xl font-bold mb-2">{trip.title}</h1>
          <p className="text-lg opacity-90"><MapPin className="inline h-5 w-5 mr-1" />{trip.location}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4">About this trip</h2>
            <p className="text-neutral-600 leading-relaxed">{trip.description}</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
             <h2 className="text-xl font-bold mb-4">Highlights</h2>
             <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {trip.highlights.map((h, i) => (
                   <li key={i} className="flex items-center text-neutral-700">
                      <div className="h-2 w-2 rounded-full bg-primary-500 mr-3" />
                      {h}
                   </li>
                ))}
             </ul>
          </div>
        </div>

        <div className="lg:col-span-1">
           <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-lg border border-neutral-100">
              <div className="flex justify-between items-end mb-6">
                 <div>
                    <span className="text-sm text-neutral-500">Price per person</span>
                    <div className="text-3xl font-bold text-neutral-900">${trip.price}</div>
                 </div>
                 <div className="flex items-center text-sm font-medium text-neutral-900 bg-neutral-100 px-3 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-secondary-500 fill-secondary-500 mr-1" />
                    {trip.rating}
                 </div>
              </div>

              <div className="space-y-4 mb-6">
                 <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Select Date</label>
                    <select className="w-full rounded-lg border border-neutral-300 p-2.5 focus:ring-2 focus:ring-primary-500 focus:outline-none">
                       {trip.availableDates.map(d => <option key={d}>{d}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Travelers</label>
                    <select className="w-full rounded-lg border border-neutral-300 p-2.5 focus:ring-2 focus:ring-primary-500 focus:outline-none">
                       {[1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}
                    </select>
                 </div>
              </div>

              <Button variant="secondary" className="w-full py-3" onClick={() => onBookClick(trip)}>
                 Book Now
              </Button>
              <p className="text-center text-xs text-neutral-400 mt-4">You won't be charged yet</p>
           </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage: React.FC<{ 
  trip: Trip | null; 
  onConfirm: () => void 
}> = ({ trip, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  if (!trip) return <Navigate to="/" />;

  const handlePay = () => {
     setIsLoading(true);
     // Simulate payment processing
     setTimeout(() => {
        setIsLoading(false);
        onConfirm();
     }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8 flex items-center justify-between">
         <h1 className="text-2xl font-bold">Secure Checkout</h1>
         <div className="flex items-center gap-2 text-sm">
            <span className={`h-8 w-8 flex items-center justify-center rounded-full ${step === 1 ? 'bg-primary-600 text-white' : 'bg-green-500 text-white'}`}>1</span>
            <div className="w-12 h-1 bg-neutral-200">
               <div className={`h-full bg-primary-600 transition-all ${step === 2 ? 'w-full' : 'w-0'}`} />
            </div>
            <span className={`h-8 w-8 flex items-center justify-center rounded-full ${step === 2 ? 'bg-primary-600 text-white' : 'bg-neutral-200 text-neutral-600'}`}>2</span>
         </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
         <div className="md:col-span-2 space-y-6">
            {step === 1 ? (
               <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-lg font-bold mb-4">Traveler Information</h2>
                  <div className="grid gap-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="block text-sm font-medium mb-1">First Name</label>
                           <input type="text" className="w-full border rounded-lg p-2" defaultValue="John" />
                        </div>
                        <div>
                           <label className="block text-sm font-medium mb-1">Last Name</label>
                           <input type="text" className="w-full border rounded-lg p-2" defaultValue="Doe" />
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input type="email" className="w-full border rounded-lg p-2" defaultValue="john@example.com" />
                     </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Passport Number</label>
                        <input type="text" className="w-full border rounded-lg p-2" />
                     </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                     <Button onClick={() => setStep(2)}>Continue to Payment</Button>
                  </div>
               </div>
            ) : (
               <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-lg font-bold mb-4">Payment Method</h2>
                  <div className="space-y-3 mb-6">
                     {['Credit Card', 'PayPal', 'Bank Transfer'].map((m) => (
                        <label key={m} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-primary-500 hover:bg-primary-50">
                           <input type="radio" name="payment" className="text-primary-600 focus:ring-primary-500" defaultChecked={m === 'Credit Card'} />
                           <span className="font-medium">{m}</span>
                        </label>
                     ))}
                  </div>
                  
                  <div className="space-y-4 border-t pt-4">
                     <div>
                        <label className="block text-sm font-medium mb-1">Card Number</label>
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full border rounded-lg p-2" />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="block text-sm font-medium mb-1">Expiry</label>
                           <input type="text" placeholder="MM/YY" className="w-full border rounded-lg p-2" />
                        </div>
                        <div>
                           <label className="block text-sm font-medium mb-1">CVC</label>
                           <input type="text" placeholder="123" className="w-full border rounded-lg p-2" />
                        </div>
                     </div>
                  </div>

                  <div className="mt-6 flex justify-between">
                     <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                     <Button variant="secondary" onClick={handlePay} isLoading={isLoading}>Pay ${trip.price}</Button>
                  </div>
               </div>
            )}
         </div>

         {/* Summary */}
         <div className="md:col-span-1 h-fit">
            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200">
               <h3 className="font-bold text-neutral-900 mb-4">Order Summary</h3>
               <div className="flex gap-3 mb-4">
                  <img src={trip.image} className="w-16 h-16 rounded-lg object-cover" alt="Thumb" />
                  <div>
                     <div className="text-sm font-bold line-clamp-2">{trip.title}</div>
                     <div className="text-xs text-neutral-500">1 Traveler</div>
                  </div>
               </div>
               <div className="flex justify-between text-sm mb-2">
                  <span>Subtotal</span>
                  <span>${trip.price}</span>
               </div>
               <div className="flex justify-between text-sm mb-4">
                  <span>Taxes & Fees</span>
                  <span>$50</span>
               </div>
               <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary-600">${trip.price + 50}</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const SuccessPage: React.FC = () => {
   const navigate = useNavigate();
   return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
         <div className="text-center max-w-md">
            <div className="h-20 w-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">Booking Confirmed!</h1>
            <p className="text-neutral-600 mb-8">Thank you for booking with Travel United. A confirmation email has been sent to you.</p>
            <div className="flex gap-4 justify-center">
               <Button variant="outline" onClick={() => navigate('/dashboard')}>View Booking</Button>
               <Button onClick={() => navigate('/')}>Back Home</Button>
            </div>
         </div>
      </div>
   )
}

// --- MAIN APP COMPONENT ---

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({ query: '' });
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  // Mock Login
  const handleLogin = () => {
    setIsLoginModalOpen(false);
    // Simulate fetching user
    setUser({
      id: 'u1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      bookings: [] // Initially empty, would populate from backend
    });
  };

  const handleBookClick = (trip: Trip) => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    setSelectedTrip(trip);
    navigate('/checkout');
  };

  const handleBookingConfirmed = () => {
     // Add to mock history
     if(user && selectedTrip) {
        const newBooking: Booking = {
           id: Math.random().toString(),
           tripId: selectedTrip.id,
           tripTitle: selectedTrip.title,
           date: '2024-06-15',
           travelers: 1,
           totalPrice: selectedTrip.price + 50,
           status: 'confirmed',
           travelerDetails: {
              fullName: 'John Doe',
              nationality: 'USA',
              passportNumber: 'A12345678',
              phone: '+1234567890',
              email: user.email
           }
        };
        setUser({...user, bookings: [newBooking, ...user.bookings]});
     }
     navigate('/confirmation');
  };

  return (
    <div className="flex min-h-screen flex-col font-sans text-neutral-900">
      <Header 
        user={user} 
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogout={() => { setUser(null); navigate('/'); }}
        onSearch={(q) => setFilters({ ...filters, query: q })}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onTripClick={(id) => navigate(`/trip/${id}`)} />} />
          <Route path="/search" element={<SearchPage filters={filters} onTripClick={(id) => navigate(`/trip/${id}`)} />} />
          <Route path="/trip/:id" element={<TripDetailsPage user={user} onBookClick={handleBookClick} />} />
          <Route path="/checkout" element={user ? <CheckoutPage trip={selectedTrip} onConfirm={handleBookingConfirmed} /> : <Navigate to="/" />} />
          <Route path="/confirmation" element={<SuccessPage />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={() => setUser(null)} onNavigateHome={() => navigate('/')} /> : <Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
      
      <AiAssistant />

      <Modal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        title="Welcome Back"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700">Email</label>
            <input type="email" className="mt-1 block w-full rounded-md border border-neutral-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500" placeholder="user@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Password</label>
            <input type="password" className="mt-1 block w-full rounded-md border border-neutral-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500" placeholder="••••••••" />
          </div>
          <Button className="w-full" onClick={handleLogin}>Log In</Button>
          <div className="text-center text-sm text-neutral-500">
            <span className="cursor-pointer hover:text-primary-600">Don't have an account? Sign up</span>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}