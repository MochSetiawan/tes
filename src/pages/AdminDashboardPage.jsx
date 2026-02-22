import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState('');
  
  // State untuk UI
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // State untuk Data (Dari PHP & Database)
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0); // Buat nampung total duit
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // 🛡️ Cek Keamanan Login
    const isLoggedIn = localStorage.getItem('admin_logged_in');
    if (isLoggedIn !== 'true') {
      navigate('/admin/login'); 
    } else {
      setAdminName(localStorage.getItem('admin_username'));
      fetchDashboardData();
    }
  }, [navigate]);

  // Fungsi Narik Data API
  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      // 1. Tarik Data User dari Mikrotik
      const resUsers = await fetch('http://krayonken.net/api/get_users.php');
      const dataUsers = await resUsers.json();
      if (dataUsers.status === 'success') {
        setUsers(dataUsers.data || []);
      }

      // 2. Tarik Data Transaksi dari MariaDB
      const resTrx = await fetch('http://krayonken.net/api/get_transactions.php');
      const dataTrx = await resTrx.json();
      if (dataTrx.status === 'success') {
        setTransactions(dataTrx.data || []);
        setTotalIncome(dataTrx.total_income || 0);
      }
    } catch (error) {
      console.error("Gagal menarik data server:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('admin_username');
    localStorage.removeItem('admin_role');
    navigate('/admin/login');
  };

  // ------------------------------------------------------------------
  // TAMPILAN TAB: DASHBOARD UTAMA
  // ------------------------------------------------------------------
  const renderDashboard = () => (
    <>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Selamat Datang, {adminName}! 👑</h1>
      <p className="text-gray-600 mb-8 text-sm md:text-base">Ini adalah pusat kendali jaringan KrakenPot.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-blue-500">
          <h3 className="text-gray-500 text-xs md:text-sm font-bold uppercase">Total User Terdaftar</h3>
          <p className="text-2xl md:text-3xl font-black text-gray-800 mt-2">
            {users.length} <span className="text-sm font-normal text-green-500">User</span>
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-green-500">
          <h3 className="text-gray-500 text-xs md:text-sm font-bold uppercase">Pendapatan Total</h3>
          <p className="text-2xl md:text-3xl font-black text-green-600 mt-2">
            Rp {totalIncome.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-red-500">
          <h3 className="text-gray-500 text-xs md:text-sm font-bold uppercase">Status Router</h3>
          <p className="text-lg md:text-xl font-bold text-blue-600 mt-2">✅ Terhubung API</p>
        </div>
      </div>
    </>
  );

  // ------------------------------------------------------------------
  // TAMPILAN TAB: KELOLA USER (MIKROTIK)
  // ------------------------------------------------------------------
  const renderUsers = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 md:p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-bold text-gray-800">👥 Kelola User WiFi (Mikrotik)</h2>
        <button onClick={fetchDashboardData} className="bg-blue-600 text-white px-4 py-2 rounded font-bold text-sm hover:bg-blue-700">
          🔄 Refresh Data
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm">
              <th className="p-4 font-bold border-b">Username</th>
              <th className="p-4 font-bold border-b">Profil</th>
              <th className="p-4 font-bold border-b">Terpakai / Total Limit</th>
              <th className="p-4 font-bold border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? users.map((u, i) => (
              <tr key={i} className="border-b hover:bg-gray-50 text-sm">
                <td className="p-4 font-mono font-bold text-blue-600">{u.name}</td>
                <td className="p-4">{u.profile}</td>
                <td className="p-4">{u.uptime}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${u.status === 'Online' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    {u.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">Belum ada user di Mikrotik</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ------------------------------------------------------------------
  // TAMPILAN TAB: TRANSAKSI (DATABASE)
  // ------------------------------------------------------------------
  const renderTransactions = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 md:p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-bold text-gray-800">💳 Riwayat Transaksi (Database)</h2>
        <button onClick={fetchDashboardData} className="bg-gray-200 text-gray-700 px-4 py-2 rounded font-bold text-sm hover:bg-gray-300">
          🔄 Refresh
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm">
              <th className="p-4 font-bold border-b">ID Transaksi</th>
              <th className="p-4 font-bold border-b">Kode Voucher</th>
              <th className="p-4 font-bold border-b">Paket Terpilih</th>
              <th className="p-4 font-bold border-b">Harga</th>
              <th className="p-4 font-bold border-b">Tanggal Beli</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length > 0 ? transactions.map((t, i) => (
              <tr key={i} className="border-b hover:bg-gray-50 text-sm">
                <td className="p-4 font-mono text-gray-500">{t.id}</td>
                <td className="p-4 font-bold text-blue-600">{t.user}</td>
                <td className="p-4">{t.plan}</td>
                <td className="p-4 text-green-600 font-bold">Rp {t.price.toLocaleString('id-ID')}</td>
                <td className="p-4 text-gray-500">{t.date}</td>
              </tr>
            )) : (
              <tr><td colSpan="5" className="p-4 text-center text-gray-500">Belum ada transaksi sama sekali</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row font-sans">
      
      {/* HEADER MOBILE */}
      <div className="md:hidden bg-gray-900 text-white p-4 flex justify-between items-center shadow-md z-20">
        <h2 className="text-xl font-black text-blue-500">KRAKEN<span className="text-white">ADMIN</span></h2>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white focus:outline-none p-2 text-xl">
          {isSidebarOpen ? '✖️' : '🍔'} 
        </button>
      </div>

      {/* SIDEBAR NAVIGATION */}
      <div className={`
        fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0 transition duration-200 ease-in-out z-10
        w-64 bg-gray-900 text-white flex flex-col justify-between h-screen md:h-auto
      `}>
        <div className="p-6">
          <h2 className="hidden md:block text-2xl font-black mb-8 text-blue-500">KRAKEN<span className="text-white">ADMIN</span></h2>
          <ul className="space-y-3 mt-8 md:mt-0">
            <li onClick={() => {setActiveTab('dashboard'); setIsSidebarOpen(false);}} className={`font-bold p-3 rounded-lg cursor-pointer transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>📊 Dashboard</li>
            <li onClick={() => {setActiveTab('users'); setIsSidebarOpen(false);}} className={`font-bold p-3 rounded-lg cursor-pointer transition-all ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>👥 Kelola User WiFi</li>
            <li onClick={() => {setActiveTab('transactions'); setIsSidebarOpen(false);}} className={`font-bold p-3 rounded-lg cursor-pointer transition-all ${activeTab === 'transactions' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>💳 Riwayat Transaksi</li>
          </ul>
        </div>
        <div className="p-6">
          <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 p-3 rounded-lg font-bold transition-colors">🚪 Keluar (Logout)</button>
        </div>
      </div>

      {/* OVERLAY GELAP UNTUK MOBILE */}
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-0"></div>}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 p-4 md:p-10 overflow-y-auto w-full h-full relative">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="font-bold text-blue-500 text-xl animate-pulse">Sedang Menarik Data Server...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'users' && renderUsers()}
            {activeTab === 'transactions' && renderTransactions()}
          </>
        )}
      </div>
      
    </div>
  );
};

export default AdminDashboardPage;