import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

const DashboardPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const [isConnected, setIsConnected] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(0);
  const [activeUser, setActiveUser] = useState('');
  
  const [voucherData] = useState({
    username: localStorage.getItem('voucher_code') || 'KRAKEN-NOT-FOUND',
    password: localStorage.getItem('voucher_password') || '********',
    plan: localStorage.getItem('selected_plan') || 'None',
    duration: localStorage.getItem('selected_duration') || '-',
    speed: localStorage.getItem('selected_speed') || '-',
    price: localStorage.getItem('selected_price') || '0',
    status: localStorage.getItem('voucher_code') ? 'active' : 'expired',
  });

  // 1. Fungsi Penerjemah Waktu (DIPERBAIKI: Sekarang support 1d / 1w)
  const parseMikrotikTime = (timeStr) => {
    if (!timeStr) return 0;
    let seconds = 0;
    const w = timeStr.match(/(\d+)w/); // Minggu
    const d = timeStr.match(/(\d+)d/); // Hari
    const h = timeStr.match(/(\d+)h/); // Jam
    const m = timeStr.match(/(\d+)m/); // Menit
    const s = timeStr.match(/(\d+)s/); // Detik
    
    if (w) seconds += parseInt(w[1]) * 604800;
    if (d) seconds += parseInt(d[1]) * 86400;
    if (h) seconds += parseInt(h[1]) * 3600;
    if (m) seconds += parseInt(m[1]) * 60;
    if (s) seconds += parseInt(s[1]);
    
    // Fallback kalau mikrotik error cuma kirim angka
    if (!w && !d && !h && !m && !s && !isNaN(parseInt(timeStr))) {
      seconds = parseInt(timeStr);
    }
    
    return seconds;
  };

  // 2. Fungsi Ubah Detik jadi Format Keren (Contoh: "1 Hari 23:59:59")
  const formatTime = (totalSeconds) => {
    if (totalSeconds <= 0) return "00:00:00";
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600).toString().padStart(2, '0');
    const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
    
    if (d > 0) return `${d} Hari ${h}:${m}:${s}`;
    return `${h}:${m}:${s}`;
  };

  // Jam Digital Biasa (Pojok Bawah)
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 3. Penangkap URL & Penyimpan Memori (DIPERBAIKI)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const status = params.get('status');
    const timeParam = params.get('time');
    const userParam = params.get('user');

    if (status === 'connected') {
      // User baru login, hitung kapan kadaluarsanya
      const seconds = parseMikrotikTime(timeParam);
      const expiryTimestamp = Date.now() + (seconds * 1000); 
      
      // Simpan di otak browser lu biar gak ilang
      localStorage.setItem('mk_status', 'connected');
      localStorage.setItem('mk_user', userParam || '');
      localStorage.setItem('mk_expiry', expiryTimestamp.toString());
      
      setIsConnected(true);
      setActiveUser(userParam || '');
      setTimeLeftSeconds(seconds);

      // SULAP: Langsung bersihin URL di atas browser biar rapi (cuma krayonken.net/dashboard)
      window.history.replaceState(null, '', window.location.pathname);
      
    } else {
      // User buka web tanpa parameter, bongkar ingatan browser!
      const savedStatus = localStorage.getItem('mk_status');
      if (savedStatus === 'connected') {
        const expiry = parseInt(localStorage.getItem('mk_expiry'));
        const now = Date.now();
        
        // Cek apa waktunya masih ada?
        if (expiry > now) {
          setIsConnected(true);
          setActiveUser(localStorage.getItem('mk_user'));
          setTimeLeftSeconds(Math.floor((expiry - now) / 1000));
        } else {
          // Waktu beneran habis
          handleLogoutLocally();
        }
      }
    }
  }, [location]);

  // 4. Timer Hitung Mundur Real-Time Asli!
  useEffect(() => {
    if (!isConnected || timeLeftSeconds <= 0) return;

    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleLogoutLocally(); // Kalau mentok 0, otomatis logout
          return 0;
        }
        return prev - 1; // Kurangi 1 detik setiap saat
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isConnected, timeLeftSeconds]);

  const handleRenew = () => navigate('/');
  const handleSupport = () => window.open('https://wa.me/628123456789', '_blank');

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Kode berhasil disalin!');
  };

  const handleLogoutLocally = () => {
    localStorage.removeItem('mk_status');
    localStorage.removeItem('mk_user');
    localStorage.removeItem('mk_expiry');
    setIsConnected(false);
    window.location.href = "http://192.168.10.1/logout"; 
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Pesanan Berhasil! 🦑
            </h1>
            <p className="text-gray-600">Gunakan detail di bawah ini untuk login ke jaringan WiFi.</p>
          </div>

          {/* CARD BARU: Status Koneksi & Sisa Waktu */}
          {isConnected && (
            <div className="bg-gradient-to-r from-blue-500 to-primary-500 rounded-xl shadow-lg p-6 mb-8 text-white transform transition-all">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0 text-center md:text-left">
                  <h2 className="text-xl font-bold mb-1 flex items-center justify-center md:justify-start">
                    <span className="animate-pulse mr-2">🟢</span> Status: ONLINE
                  </h2>
                  <p className="text-blue-100">User aktif: <strong>{activeUser}</strong></p>
                </div>
                
                <div className="bg-white/20 px-6 py-3 rounded-lg backdrop-blur-sm text-center border border-white/30 shadow-inner">
                  <p className="text-sm text-blue-100 uppercase font-bold tracking-wider mb-1">Sisa Waktu</p>
                  <p className="text-4xl font-mono font-black tracking-widest drop-shadow-md">
                    {formatTime(timeLeftSeconds)}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 border-t border-white/20 pt-4 text-center">
                <p className="text-sm text-blue-100 mb-3">
                  Waktu berjalan mundur. Putuskan koneksi jika ingin menjeda pemakaian.
                </p>
                <button 
                  onClick={handleLogoutLocally}
                  className="bg-red-500 hover:bg-red-600 shadow-lg text-white font-bold py-3 px-8 rounded-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center mx-auto"
                >
                  <span className="mr-2">🛑</span> Putuskan Koneksi (Logout)
                </button>
              </div>
            </div>
          )}

          {/* Voucher Display Card */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8 border-2 border-primary-400">
            <div className="bg-primary-400 p-4 text-white text-center">
              <p className="text-sm uppercase tracking-widest font-bold">Voucher Package: {voucherData.plan}</p>
              <p className="text-xs text-blue-100 mt-1">
                {voucherData.speed} • {voucherData.duration} • Rp {parseInt(voucherData.price).toLocaleString('id-ID')}
              </p>
            </div>
            
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Username Field */}
              <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300 relative group text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase font-bold mb-2">Username / Kode Voucher</p>
                <p className="text-3xl font-mono font-black text-primary-400 break-all">{voucherData.username}</p>
                <button 
                  onClick={() => copyToClipboard(voucherData.username)}
                  className="mt-3 text-sm text-blue-600 font-semibold hover:underline"
                >
                  📋 Salin Username
                </button>
              </div>

              {/* Password Field */}
              <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300 text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase font-bold mb-2">Password</p>
                <p className="text-3xl font-mono font-black text-gray-800 break-all">{voucherData.password}</p>
                <button 
                  onClick={() => copyToClipboard(voucherData.password)}
                  className="mt-3 text-sm text-blue-600 font-semibold hover:underline"
                >
                  📋 Salin Password
                </button>
              </div>
            </div>

            {!isConnected && (
              <div className="bg-yellow-50 p-4 text-center border-t border-yellow-100">
                <p className="text-sm text-yellow-800">
                  <strong>Catatan:</strong> Masukkan kode di atas pada halaman login WiFi yang muncul otomatis.
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Status Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">📊</span> Status Informasi
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status Voucher:</span>
                  <span className={`font-bold ${voucherData.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                    {voucherData.status === 'active' ? 'SIAP DIGUNAKAN' : 'KADALUARSA'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Paket:</span>
                  <span className="font-semibold text-gray-800">{voucherData.plan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Kecepatan:</span>
                  <span className="font-semibold text-primary-400">{voucherData.speed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Durasi:</span>
                  <span className="font-semibold text-gray-800">{voucherData.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Harga:</span>
                  <span className="font-semibold text-gray-800">Rp {parseInt(voucherData.price).toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Waktu Sekarang:</span>
                  <span className="font-semibold">{currentTime.toLocaleTimeString('id-ID')}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">⚡</span> Aksi Cepat
              </h2>
              <div className="flex flex-col gap-3">
                <Button onClick={handleRenew} className="w-full">
                  🔄 Beli Paket Lagi
                </Button>
                <Button variant="secondary" onClick={handleSupport} className="w-full">
                  💬 Bantuan WhatsApp
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardPage;