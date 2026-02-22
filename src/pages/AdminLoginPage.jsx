import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      // Nembak ke API PHP yang barusan lu bikin
      const response = await fetch('http://krayonken.net/api/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.status === 'success') {
        // Kalau berhasil, simpan sesi admin di memori browser
        localStorage.setItem('admin_logged_in', 'true');
        localStorage.setItem('admin_username', data.data.username);
        localStorage.setItem('admin_role', data.data.role);
        
        alert(data.message); // Muncul pop-up "Selamat datang, Bos!"
        
        // Lempar ke halaman Admin Dashboard (yang bakal kita bikin abis ini)
        navigate('/admin/dashboard'); 
      } else {
        // Kalau salah password
        setErrorMsg(data.message);
      }
    } catch (error) {
      setErrorMsg('Gagal terhubung ke server database.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-blue-500">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-gray-800">KRAKEN<span className="text-blue-500">ADMIN</span></h1>
          <p className="text-sm text-gray-500 mt-2">Masuk ke Panel Kendali Jaringan</p>
        </div>

        {errorMsg && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 mb-6 rounded text-sm font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Username Admin</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              placeholder="Masukkan username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full text-white font-bold py-3 rounded-lg transition-all ${isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'}`}
          >
            {isLoading ? 'Mengecek Data...' : 'Masuk ke Panel 🚀'}
          </button>
        </form>
        
        <div className="mt-6 text-center text-xs text-gray-400">
          <p>Area terbatas. Hanya untuk administrator jaringan.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;