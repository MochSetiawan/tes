import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { formatPrice } from '../data/pricing';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('qris');
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, success, failed
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds

  useEffect(() => {
    if (location.state?.selectedPlan) {
      setSelectedPlan(location.state.selectedPlan);
      // Default to monthly plan
      setSelectedDuration(location.state.selectedPlan.pricing.find(p => p.duration === '1 month'));
    } else {
      navigate('/');
    }
  }, [location, navigate]);

  useEffect(() => {
    if (paymentStatus === 'pending' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [paymentStatus, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

const handlePayment = () => {
  if (!selectedDuration) return;
  setPaymentStatus('processing');

  // Mengirim permintaan ke API PHP di Debian
  fetch('/generate_voucher.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      package: selectedPlan.name,
      speed: selectedPlan.speed,
      duration: selectedDuration.duration,
      price: selectedDuration.price,
      code: selectedDuration.code
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.status === 'success') {
      // Simpan data voucher ke memori browser
      localStorage.setItem('voucher_code', data.voucher);
      localStorage.setItem('voucher_password', data.password);
      localStorage.setItem('selected_plan', data.package);
      localStorage.setItem('selected_duration', selectedDuration.duration);
      localStorage.setItem('selected_price', String(selectedDuration.price));
      localStorage.setItem('selected_speed', selectedPlan.speed);
      
      setPaymentStatus('success');
      
      // Pindah ke Dashboard setelah 2 detik
      setTimeout(() => {
        navigate('/dashboard'); 
      }, 2000);
    } else {
      setPaymentStatus('failed');
    }
  })
  .catch(() => setPaymentStatus('failed'));
};

  const handleSelectDuration = (pricing) => {
    setSelectedDuration(pricing);
  };

  if (!selectedPlan) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            Complete Your Payment
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Side - Package Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Package Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Plan:</span>
                    <span className="font-semibold text-gray-800">{selectedPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Speed:</span>
                    <span className="font-semibold text-primary-400">{selectedPlan.speed}</span>
                  </div>
                  <div className="border-t border-gray-200 my-4"></div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 mb-2">Select Duration:</p>
                    {selectedPlan.pricing.map((pricing, index) => (
                      <button
                        key={index}
                        onClick={() => handleSelectDuration(pricing)}
                        className={`w-full p-3 rounded-lg text-left transition ${
                          selectedDuration?.duration === pricing.duration
                            ? 'bg-primary-100 border-2 border-primary-400'
                            : 'bg-gray-50 border border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-700">
                            {pricing.duration}
                            {pricing.bestValue && (
                              <span className="ml-2 text-xs bg-primary-400 text-white px-2 py-1 rounded-full">
                                Best Value
                              </span>
                            )}
                          </span>
                          <span className="font-bold text-gray-800">{formatPrice(pricing.price)}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-200 my-4"></div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-bold text-gray-800">Total:</span>
                    <span className="font-bold text-primary-400 text-2xl">
                      {selectedDuration ? formatPrice(selectedDuration.price) : '-'}
                    </span>
                  </div>
                </div>
              </div>

              {paymentStatus === 'pending' && (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4">
                  <div className="flex items-center space-x-2 text-amber-800">
                    <span className="text-2xl">⏱️</span>
                    <div>
                      <p className="font-semibold">Payment Expires In</p>
                      <p className="text-3xl font-bold">{formatTime(timeLeft)}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Side - Payment Method */}
            <div className="space-y-6">
              {(paymentStatus === 'pending' || paymentStatus === 'processing') && (
                <>
                  <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Method</h2>
                    <div className="space-y-3">
                      <button
                        onClick={() => setPaymentMethod('qris')}
                        disabled={paymentStatus === 'processing'}
                        className={`w-full p-4 rounded-lg text-left transition border-2 ${
                          paymentMethod === 'qris'
                            ? 'border-primary-400 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        } ${paymentStatus === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">📱</span>
                          <div>
                            <p className="font-semibold text-gray-800">QRIS</p>
                            <p className="text-sm text-gray-600">Instant activation</p>
                          </div>
                        </div>
                      </button>

                      <button
                        onClick={() => setPaymentMethod('bank')}
                        disabled={paymentStatus === 'processing'}
                        className={`w-full p-4 rounded-lg text-left transition border-2 ${
                          paymentMethod === 'bank'
                            ? 'border-primary-400 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        } ${paymentStatus === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">🏦</span>
                          <div>
                            <p className="font-semibold text-gray-800">Bank Transfer</p>
                            <p className="text-sm text-gray-600">Manual confirmation</p>
                          </div>
                        </div>
                      </button>

                      <button
                        onClick={() => setPaymentMethod('cash')}
                        disabled={paymentStatus === 'processing'}
                        className={`w-full p-4 rounded-lg text-left transition border-2 ${
                          paymentMethod === 'cash'
                            ? 'border-primary-400 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        } ${paymentStatus === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">💵</span>
                          <div>
                            <p className="font-semibold text-gray-800">Cash</p>
                            <p className="text-sm text-gray-600">Pay at location</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'qris' && paymentStatus === 'pending' && (
                    <div className="bg-white rounded-xl shadow-md p-6">
                      <h3 className="font-semibold text-gray-800 mb-4 text-center">Scan QR Code</h3>
                      <div className="bg-gray-100 aspect-square rounded-lg flex items-center justify-center">
                        <div className="text-center text-gray-400">
                          <div className="text-6xl mb-2">📱</div>
                          <p className="text-sm">QR Code Here</p>
                          <p className="text-xs">(Demo Mode)</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentStatus === 'processing' && (
                    <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 text-center">
                      <div className="text-5xl mb-3 animate-spin inline-block">⏳</div>
                      <p className="text-lg font-bold text-blue-800">Memproses Pembayaran...</p>
                      <p className="text-sm text-blue-600 mt-1">Mohon tunggu, sedang membuat voucher</p>
                    </div>
                  )}

                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={handlePayment}
                    disabled={!selectedDuration || paymentStatus === 'processing'}
                  >
                    {paymentStatus === 'processing' ? '⏳ Memproses...' : 'Pay Now'}
                  </Button>
                </>
              )}

              {paymentStatus === 'success' && (
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                  <div className="text-6xl mb-4">✅</div>
                  <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
                  <p className="text-gray-600 mb-6">
                    Your internet package has been activated.
                  </p>
                  <Button size="lg" onClick={() => navigate('/dashboard')} className="w-full">
                    Go to Dashboard
                  </Button>
                </div>
              )}

              {paymentStatus === 'failed' && (
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                  <div className="text-6xl mb-4">❌</div>
                  <h2 className="text-2xl font-bold text-red-600 mb-2">Payment Failed</h2>
                  <p className="text-gray-600 mb-6">
                    Something went wrong. Please try again.
                  </p>
                  <Button 
                    size="lg" 
                    onClick={() => setPaymentStatus('pending')} 
                    className="w-full"
                  >
                    Try Again
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentPage;
