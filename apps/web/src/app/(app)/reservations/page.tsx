'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTripStore, Reservation, ReservationType } from '@/store';
import { 
  Plane, Hotel, Train, Bus, Car, Ticket, Utensils, Calendar, 
  MapPin, Hash, IndianRupee, Clock, Search, ExternalLink, Plus,
  Printer, Download, X, QrCode, CheckCircle2, ShieldCheck, Sparkles,
  Info, ArrowRight, Share2, AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageTransition } from '@/components/motion/MotionPrimitives';

const TYPE_ICONS: Record<ReservationType, React.ElementType> = {
  flight: Plane,
  hotel: Hotel,
  train: Train,
  bus: Bus,
  rental: Car,
  activity: Ticket,
  restaurant: Utensils,
  event: Calendar
};

const TYPE_COLORS: Record<ReservationType, string> = {
  flight: 'bg-blue-50 text-blue-600 border-blue-200',
  hotel: 'bg-rose-50 text-rose-600 border-rose-200',
  train: 'bg-orange-50 text-orange-600 border-orange-200',
  bus: 'bg-amber-50 text-amber-600 border-amber-200',
  rental: 'bg-slate-50 text-slate-600 border-slate-200',
  activity: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  restaurant: 'bg-red-50 text-red-600 border-red-200',
  event: 'bg-indigo-50 text-indigo-600 border-indigo-200'
};

export default function ReservationsPage() {
  const { reservations, trips, addReservation } = useTripStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');
  
  // Modals state
  const [selectedTicket, setSelectedTicket] = useState<Reservation | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Booking Form State
  const [newType, setNewType] = useState<ReservationType>('train');
  const [newTitle, setNewTitle] = useState('');
  const [newProvider, setNewProvider] = useState('Southern Railway');
  const [newPnr, setNewPnr] = useState(`PNR-SR${Math.floor(100000 + Math.random() * 900000)}`);
  const [newDate, setNewDate] = useState('2026-12-05T08:00');
  const [newPrice, setNewPrice] = useState('1250');
  const [newNotes, setNewNotes] = useState('');

  // Seed real India-wide reservations if empty or contains old mocks
  React.useEffect(() => {
    const hasOldMock = reservations.some(r => r.title.includes('Kochi') || r.title.includes('Delhi'));
    if (reservations.length === 0 || hasOldMock) {
      const realTnBookings: Reservation[] = [
        {
          id: 'res_tn_train',
          tripId: 'tn_trip_ooty',
          type: 'train',
          title: 'Nilgiri Mountain Railway (Toy Train) - Heritage Steam Service',
          provider: 'Southern Railway / UNESCO Heritage',
          bookingReference: 'PNR-SR882941',
          status: 'confirmed',
          startDate: '2026-11-22T07:10:00Z',
          endDate: '2026-11-22T12:00:00Z',
          price: 320,
          currency: 'INR',
          notes: 'Coach FC1, Window seats 4A & 4B. Route: Mettupalayam (MTP) to Udhagamandalam (UAM).'
        },
        {
          id: 'res_tn_hotel_savoy',
          tripId: 'tn_trip_ooty',
          type: 'hotel',
          title: 'Savoy - IHCL SeleQtions, Ooty',
          provider: 'Taj Hotels Group',
          bookingReference: 'BK-SAVOY-9021',
          status: 'confirmed',
          startDate: '2026-11-22T14:00:00Z',
          endDate: '2026-11-25T11:00:00Z',
          price: 28500,
          currency: 'INR',
          notes: 'Heritage Fireplace Cottage Suite. Complimentary English high tea and breakfast.'
        },
        {
          id: 'res_tn_hotel_bangala',
          tripId: 'tn_trip_chettinad',
          type: 'hotel',
          title: 'The Bangala Heritage Mansion, Karaikudi',
          provider: 'Chettinad Heritage Trust',
          bookingReference: 'BK-BNG-4412',
          status: 'confirmed',
          startDate: '2026-12-02T13:00:00Z',
          endDate: '2026-12-04T11:00:00Z',
          price: 18400,
          currency: 'INR',
          notes: 'Includes traditional 7-course Chettinad banana leaf feast and Athangudi tile artisan visit.'
        },
        {
          id: 'res_tn_activity_coracle',
          tripId: 'tn_trip_ooty',
          type: 'activity',
          title: 'Hogenakkal Kaveri Gorge Coracle Boat Safari',
          provider: 'Tamil Nadu Tourism (TTDC)',
          bookingReference: 'TNDCT-HOG-781',
          status: 'confirmed',
          startDate: '2026-11-24T09:30:00Z',
          price: 1500,
          currency: 'INR',
          notes: 'Private bamboo coracle through river mist canyon with licensed oarsman and life jackets.'
        },
        {
          id: 'res_tn_activity_safari',
          tripId: 'tn_trip_ooty',
          type: 'activity',
          title: 'Avalanche Lake & Upper Bhavani Forest Eco-Safari',
          provider: 'Nilgiris Biosphere Forest Reserve',
          bookingReference: 'TN-FD-AVL-904',
          status: 'confirmed',
          startDate: '2026-11-23T08:00:00Z',
          price: 1800,
          currency: 'INR',
          notes: '4WD Forest Department eco-van permit with certified naturalist guide.'
        }
      ];

      if (hasOldMock) {
        useTripStore.setState({ reservations: realTnBookings });
      } else {
        realTnBookings.forEach(b => useTripStore.getState().addReservation(b));
      }
    }
  }, [reservations.length]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error('Booking title is required');
      return;
    }

    const priceNum = parseFloat(newPrice) || 0;
    const newRes: Reservation = {
      id: `res_custom_${Date.now()}`,
      tripId: trips[0]?.id || 'tn_trip_ooty',
      type: newType,
      title: newTitle.trim(),
      provider: newProvider.trim() || 'Verified Provider',
      bookingReference: newPnr.trim() || `REF-${Date.now().toString().slice(-6)}`,
      status: 'confirmed',
      startDate: new Date(newDate).toISOString(),
      price: priceNum,
      currency: 'INR',
      notes: newNotes.trim() || 'Confirmed digital reservation.'
    };

    addReservation(newRes);
    toast.success('Reservation Added!', {
      description: `Added ${newRes.title} (${newRes.bookingReference}).`
    });

    setNewTitle('');
    setNewNotes('');
    setShowAddModal(false);
  };

  const filteredReservations = reservations.filter(r => {
    const matchesSearch = 
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.bookingReference.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedTypeFilter === 'all' || r.type === selectedTypeFilter;
    return matchesSearch && matchesType;
  }).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const totalSpentOnBookings = reservations.reduce((sum, r) => sum + (r.price || 0), 0);

  return (
    <PageTransition className="min-h-screen bg-[#F6F8FC] py-6 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <PageBanner
          eyebrow="Confirmed Bookings & Digital Passes"
          eyebrowIcon={<Ticket className="w-3.5 h-3.5 text-cyan-400" />}
          title="Reservations & E-Tickets"
          subtitle="Your official hub for India-wide train tickets, heritage hotel stays, and forest permits."
          theme="reservations"
          metrics={[
            { label: 'Passes', value: reservations.length, accent: 'cyan' },
            { label: 'Value', value: `₹${totalSpentOnBookings.toLocaleString('en-IN')}`, accent: 'amber' },
          ]}
          action={
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#050B16] px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Booking</span>
            </button>
          }
        />

        {/* Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Confirmed Passes</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{reservations.length}</div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Booking Value</span>
            <div className="text-2xl font-black text-slate-900 mt-1">₹{totalSpentOnBookings.toLocaleString('en-IN')}</div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Heritage Railways</span>
            <div className="text-2xl font-black text-emerald-600 mt-1">
              {reservations.filter(r => r.type === 'train').length}
            </div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</span>
            <div className="text-2xl font-black text-blue-600 mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>100% Valid</span>
            </div>
          </div>
        </div>

        {/* Toolbar & Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto scrollbar-hide">
            {[
              { id: 'all', label: 'All Passes' },
              { id: 'train', label: 'Trains' },
              { id: 'hotel', label: 'Hotels' },
              { id: 'activity', label: 'Permits & Safaris' },
              { id: 'flight', label: 'Flights' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTypeFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 ${
                  selectedTypeFilter === tab.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search PNR, hotel, train name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredReservations.map((res, idx) => {
              const Icon = TYPE_ICONS[res.type] || Ticket;
              const trip = trips.find(t => t.id === res.tripId);
              
              return (
                <motion.div
                  key={`${res.id}-${idx}`}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setSelectedTicket(res)}
                  className="bg-white p-5 sm:p-6 rounded-3xl shadow-xs border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col md:flex-row gap-5 md:items-center relative overflow-hidden cursor-pointer group"
                >
                  {/* Left: Type Icon & Date */}
                  <div className="flex items-center gap-4 min-w-[200px]">
                    <div className={`w-13 h-13 rounded-2xl flex items-center justify-center border shadow-xs shrink-0 ${TYPE_COLORS[res.type] || 'bg-slate-50 text-slate-600'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {new Date(res.startDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-indigo-500" />
                        {new Date(res.startDate).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>

                  {/* Middle: Details */}
                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {res.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {res.status}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500 font-medium">{res.provider}</div>
                    
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-slate-600">
                      <div className="flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 font-mono">
                        <Hash className="w-3 h-3 text-slate-400" />
                        <span>{res.bookingReference}</span>
                      </div>
                      {trip && (
                        <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                          <MapPin className="w-3 h-3" />
                          <span>{trip.title}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Price & Pass Button */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 shrink-0">
                    <div className="text-left md:text-right">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pass Value</div>
                      <div className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-0.5">
                        <IndianRupee className="w-4 h-4" />
                        {typeof res.price === 'number' ? res.price.toLocaleString('en-IN') : '0'}
                      </div>
                    </div>
                    <button 
                      className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl font-bold text-xs transition-colors"
                      title="View Digital Boarding Pass"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>View Pass</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredReservations.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-slate-200/80 p-8">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                <Ticket className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-1">No bookings found</h3>
              <p className="text-slate-500 text-xs sm:text-sm max-w-sm mb-4">
                Try adjusting your search terms or add a new travel reservation.
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs"
              >
                + Add Booking
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ─── MODAL: DIGITAL BOARDING PASS / E-TICKET ─── */}
      <AnimatePresence>
        {selectedTicket && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            >
              {/* Pass Header */}
              <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 p-6 text-white relative">
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Verified Travel Document • India</span>
                </div>

                <h3 className="text-xl font-black">{selectedTicket.title}</h3>
                <p className="text-xs text-white/70 mt-1">{selectedTicket.provider}</p>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-white/60 text-[10px] block">PNR REFERENCE</span>
                    <span className="font-mono font-black text-amber-300 text-sm">{selectedTicket.bookingReference}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white/60 text-[10px] block">STATUS</span>
                    <span className="font-black text-emerald-400 uppercase text-xs">CONFIRMED ✓</span>
                  </div>
                </div>
              </div>

              {/* Perforation Cut Effect */}
              <div className="relative h-6 bg-slate-100 flex items-center justify-between px-[-12px]">
                <div className="w-6 h-6 rounded-full bg-black/70 -ml-3" />
                <div className="flex-1 border-t-2 border-dashed border-slate-300 mx-2" />
                <div className="w-6 h-6 rounded-full bg-black/70 -mr-3" />
              </div>

              {/* Pass Body */}
              <div className="p-6 space-y-5 bg-white">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold block mb-0.5">DATE & DEPARTURE</span>
                    <span className="font-black text-slate-900 text-sm">
                      {new Date(selectedTicket.startDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="text-slate-500 block text-[11px] mt-0.5">
                      {new Date(selectedTicket.startDate).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 font-bold block mb-0.5">PRIMARY PASSENGER</span>
                    <span className="font-black text-slate-900 text-sm">Arun Kumar + Team</span>
                    <span className="text-slate-500 block text-[11px] mt-0.5">Adult (General Quota)</span>
                  </div>
                </div>

                {selectedTicket.notes && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <span className="font-bold text-slate-700 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-indigo-600" />
                      Seat & Reservation Particulars:
                    </span>
                    <p className="text-slate-600 leading-relaxed">{selectedTicket.notes}</p>
                  </div>
                )}

                {/* Simulated QR Code & Barcode */}
                <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white p-1 rounded-xl flex items-center justify-center shrink-0">
                      <QrCode className="w-12 h-12 text-slate-900" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">SCAN AT GATE / CHECK-IN</span>
                      <span className="text-xs font-mono font-bold text-indigo-300">VALID FOR ENTRY</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">TOTAL FARE</span>
                    <span className="font-black text-base text-amber-400">
                      ₹{typeof selectedTicket.price === 'number' ? selectedTicket.price.toLocaleString('en-IN') : '0'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => {
                      if (typeof window !== 'undefined') window.print();
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Voucher</span>
                  </button>

                  <button
                    onClick={() => {
                      toast.success('Digital Pass downloaded to phone wallet!');
                      setSelectedTicket(null);
                    }}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Offline Pass</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── MODAL: ADD RESERVATION ─── */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-black text-slate-900 text-lg">Add Travel Reservation</h3>
                <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Type</label>
                    <select
                      value={newType}
                      onChange={(e) => setNewType(e.target.value as ReservationType)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500 focus:outline-hidden"
                    >
                      <option value="train">Train (IRCTC)</option>
                      <option value="hotel">Hotel / Heritage Stay</option>
                      <option value="activity">Safari & Permit</option>
                      <option value="flight">Flight</option>
                      <option value="bus">Bus (TNSTC / KPN)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">PNR / Ref #</label>
                    <input
                      type="text"
                      required
                      value={newPnr}
                      onChange={(e) => setNewPnr(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Booking Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Madurai Tejas Express / Taj Savoy Cottage"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Provider</label>
                    <input
                      type="text"
                      placeholder="e.g. Southern Railway"
                      value={newProvider}
                      onChange={(e) => setNewProvider(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 1500"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Coach / Room / Seat Notes</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Coach C2, Seat 45, Window side"
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
