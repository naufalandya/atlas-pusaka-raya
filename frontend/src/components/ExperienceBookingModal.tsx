import React, { useState } from 'react';
import { CulturalItem, WorkshopExperience } from '../types/heritage';
import { X, Calendar, Clock, MapPin, Star, ShieldCheck, Heart, CheckCircle2, Ticket } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

interface ExperienceBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: CulturalItem;
}

export const ExperienceBookingModal: React.FC<ExperienceBookingModalProps> = ({
  isOpen,
  onClose,
  item
}) => {
  const { isDark } = useTheme();
  const [ticketCount, setTicketCount] = useState(1);
  const [selectedDate, setSelectedDate] = useState('2026-11-08');
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen || !item.workshop_experience) return null;

  const exp = item.workshop_experience;
  const totalPrice = exp.price_idr * ticketCount;
  const sanggarShare = Math.round(totalPrice * 0.88);
  const platformFee = totalPrice - sanggarShare;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      onClose();
    }, 2200);
  };

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[3000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in zoom-in-95 duration-200 border transition-colors ${
          isDark
            ? 'bg-[#0B1526]/98 border-amber-400/30 text-stone-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)]'
            : 'bg-white border-stone-200 text-stone-900'
        }`}
      >
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl transition-all cursor-pointer ${
            isDark
              ? 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 border border-white/10'
              : 'bg-stone-100 text-stone-500 hover:text-stone-900 hover:bg-stone-200'
          }`}
          title="Tutup Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
              isDark
                ? 'bg-amber-400/15 text-amber-300 border-amber-400/30'
                : 'bg-amber-50 text-amber-900 border-amber-200'
            }`}>
              Pengalaman Sanggar Terverifikasi
            </span>
            <div className="flex items-center space-x-1 text-xs text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold">{exp.rating}</span>
              <span className={isDark ? 'text-slate-400' : 'text-stone-400'}>({exp.reviews_count} ulasan)</span>
            </div>
          </div>

          <h3 className={`text-xl sm:text-2xl font-bold font-serif mt-1 ${isDark ? 'text-white' : 'text-stone-900'}`}>
            {exp.title}
          </h3>
          <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-stone-500'}`}>
            Dikelola oleh sanggar pelestari: <strong className={isDark ? 'text-amber-300' : 'text-stone-800'}>{exp.host_sanggar}</strong>
          </p>
        </div>

        {isBooked ? (
          <div className={`p-8 rounded-2xl border text-center space-y-3 ${
            isDark ? 'bg-emerald-950/40 border-emerald-500/30 text-white' : 'bg-emerald-50 border-emerald-200'
          }`}>
            <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
            <h4 className={`text-xl font-bold font-serif ${isDark ? 'text-white' : 'text-stone-900'}`}>Reservasi Berhasil Diterima!</h4>
            <p className={`text-xs leading-relaxed max-w-md mx-auto ${isDark ? 'text-emerald-200' : 'text-stone-600'}`}>
              E-ticket dan petunjuk kedatangan telah dicatat. Terima kasih telah mendukung langsung ekonomi para maestro seni daerah!
            </p>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="space-y-4">
            {/* Highlights */}
            <div className={`p-4 rounded-2xl border space-y-2 text-xs ${
              isDark ? 'bg-slate-900/70 border-white/10 text-slate-300' : 'bg-stone-50 border-stone-200 text-stone-600'
            }`}>
              <div className={`flex items-center space-x-4 ${isDark ? 'text-slate-200' : 'text-stone-700'}`}>
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Durasi: {exp.duration}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>{exp.location}</span>
                </span>
              </div>
              <p className={`italic pt-1 border-t ${
                isDark ? 'text-amber-200/90 border-white/10' : 'text-stone-700 border-stone-200'
              }`}>
                "{exp.highlight}"
              </p>
            </div>

            {/* Date and Participant Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>
                  Pilih Tanggal Kunjungan:
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 border transition-colors ${
                    isDark
                      ? 'bg-slate-900 border-white/15 text-white focus:ring-amber-400'
                      : 'bg-stone-50 border-stone-200 text-stone-900 focus:ring-stone-900 focus:bg-white'
                  }`}
                />
              </div>

              <div>
                <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>
                  Jumlah Peserta:
                </label>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                    className={`w-9 h-9 rounded-xl font-bold transition-all cursor-pointer ${
                      isDark
                        ? 'bg-slate-800 hover:bg-slate-700 text-white border border-white/10'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                    }`}
                  >
                    -
                  </button>
                  <span className={`flex-1 text-center font-bold text-sm ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {ticketCount} Orang
                  </span>
                  <button
                    type="button"
                    onClick={() => setTicketCount(ticketCount + 1)}
                    className={`w-9 h-9 rounded-xl font-bold transition-all cursor-pointer ${
                      isDark
                        ? 'bg-slate-800 hover:bg-slate-700 text-white border border-white/10'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                    }`}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Price & Social Impact Breakdown */}
            <div className={`p-4 rounded-2xl border space-y-2 ${
              isDark ? 'bg-slate-900/60 border-white/10 text-slate-300' : 'bg-stone-50 border-stone-200'
            }`}>
              <div className="flex justify-between items-center text-xs">
                <span className={isDark ? 'text-slate-400' : 'text-stone-500'}>Harga per Orang:</span>
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-stone-900'}`}>Rp {exp.price_idr.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className={isDark ? 'text-slate-400' : 'text-stone-500'}>Total Biaya ({ticketCount} Orang):</span>
                <span className={`text-lg font-black ${isDark ? 'text-amber-400' : 'text-stone-900'}`}>Rp {totalPrice.toLocaleString()}</span>
              </div>

              {/* Economic Transparency */}
              <div className={`pt-2 border-t text-[11px] space-y-1 ${
                isDark ? 'border-white/10 text-slate-300' : 'border-stone-200 text-stone-600'
              }`}>
                <div className={`flex justify-between font-medium ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                  <span>88% Mengalir Langsung ke Kas Sanggar:</span>
                  <strong className="font-bold">Rp {sanggarShare.toLocaleString()}</strong>
                </div>
                <div className={`flex justify-between text-[10px] ${isDark ? 'text-slate-500' : 'text-stone-400'}`}>
                  <span>Biaya Pemeliharaan Platform (12%):</span>
                  <span>Rp {platformFee.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className={`px-4 py-2 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                Batal
              </button>
              <button
                type="submit"
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer ${
                  isDark
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950'
                    : 'bg-stone-900 hover:bg-stone-800 text-white'
                }`}
              >
                <Ticket className={`w-3.5 h-3.5 ${isDark ? 'text-stone-950' : 'text-amber-400'}`} />
                <span>Konfirmasi Reservasi</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
