import React from 'react';
import { User, Booking } from '../types';
import { Button } from '../components/Button';
import { Calendar, MapPin, Download, User as UserIcon, LogOut } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onNavigateHome: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onNavigateHome }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">My Dashboard</h1>
          <p className="text-neutral-600">Welcome back, {user.name}</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" onClick={onNavigateHome}>Browse Trips</Button>
            <Button variant="ghost" onClick={onLogout} className="text-red-600 hover:bg-red-50 hover:text-red-700">
                <LogOut className="mr-2 h-4 w-4" /> Logout
            </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-neutral-100">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                <UserIcon className="h-10 w-10" />
              </div>
              <h2 className="text-xl font-bold text-neutral-900">{user.name}</h2>
              <p className="text-sm text-neutral-500">{user.email}</p>
            </div>
            <hr className="my-6 border-neutral-100" />
            <nav className="flex flex-col gap-2">
              <button className="flex items-center rounded-lg bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
                <Calendar className="mr-3 h-4 w-4" />
                My Bookings
              </button>
              <button className="flex items-center rounded-lg px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-50">
                <MapPin className="mr-3 h-4 w-4" />
                Wishlist
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-neutral-100">
            <h3 className="mb-6 text-xl font-bold text-neutral-900">Recent Bookings</h3>
            
            {user.bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 rounded-full bg-neutral-100 p-4">
                  <Calendar className="h-8 w-8 text-neutral-400" />
                </div>
                <h4 className="text-lg font-medium text-neutral-900">No bookings yet</h4>
                <p className="mt-1 text-neutral-500">Looks like you haven't planned a trip yet.</p>
                <Button className="mt-6" onClick={onNavigateHome}>Start Exploring</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {user.bookings.map((booking: Booking) => (
                  <div key={booking.id} className="flex flex-col md:flex-row gap-4 rounded-lg border border-neutral-200 p-4 transition-all hover:border-primary-200">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-neutral-900">{booking.tripTitle}</h4>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {booking.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-neutral-600">
                        <div className="flex items-center">
                          <Calendar className="mr-1.5 h-4 w-4 text-neutral-400" />
                          {booking.date}
                        </div>
                        <div className="flex items-center">
                          <UserIcon className="mr-1.5 h-4 w-4 text-neutral-400" />
                          {booking.travelers} Travelers
                        </div>
                      </div>
                      <div className="mt-2 text-sm font-medium text-primary-700">
                        Total: ${booking.totalPrice}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 md:flex-col md:justify-center">
                        <Button variant="outline" size="sm" className="flex-1">
                            <Download className="mr-2 h-4 w-4" /> Invoice
                        </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};