import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [remainingTime, setRemainingTime] = useState('--:--:--');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // 1. Ambil link login asli Mikrotik dari URL hasil redirect
    const params = new URLSearchParams(window.location.search);
    const loginUrl = params.get('login') || 'http://192.168.10.1/login'; 

    // 2. Buat form bayangan untuk menembak data ke Mikrotik
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = loginUrl;

    const inputUser = document.createElement('input');
    inputUser.type = 'hidden';
    inputUser.name = 'username';
    inputUser.value = username; // Mengambil dari input state
    form.appendChild(inputUser);

    const inputPass = document.createElement('input');
    inputPass.type = 'hidden';
    inputPass.name = 'password';
    inputPass.value = password; // Mengambil dari input state
    form.appendChild(inputPass);

    // 3. Kirim data ke Mikrotik
    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="text-5xl">🦑</div>
            <span className="text-3xl font-bold text-gray-800">KrakenPot.net</span>
          </div>
          <p className="text-gray-600">Stable Internet Without the Drama</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username / Voucher Code
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent transition"
                placeholder="Enter username or voucher"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password (Optional)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent transition"
                placeholder="Enter password"
              />
            </div>

            <Button type="submit" size="lg" className="w-full mt-6">
              Login to Internet
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have a package?{' '}
              <Link to="/" className="text-primary-400 font-semibold hover:underline">
                Buy here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;