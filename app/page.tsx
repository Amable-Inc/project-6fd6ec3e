'use client';

import { useState } from 'react';
import { 
  ArrowRight, Smartphone, QrCode, Receipt, PhoneCall, Gift, ShoppingBag, PiggyBank,
  TrendingUp, Target, BarChart3, Users, Calendar, Shield, Lock, Fingerprint,
  CheckCircle2, Zap, Download, X, Send, MapPin, Sparkles, UserPlus, DollarSign,
  Coffee, Sun, Moon, Lightbulb, Map, Share2
} from "lucide-react";

type DemoType = 'transfer' | 'qr' | 'bills' | 'topup' | 'promotions' | 'marketplace' | 'savings' | 'business' | 'insights' | 'map' | 'social' | null;

export default function Home() {
  const [activeDemo, setActiveDemo] = useState<DemoType>(null);
  const [transferAmount, setTransferAmount] = useState('25');
  const [selectedContact, setSelectedContact] = useState('Carlos');
  const [transferSent, setTransferSent] = useState(false);
  const [savingsEnabled, setSavingsEnabled] = useState(true);
  const [totalSavings, setTotalSavings] = useState(427.80);
  const [qrPaid, setQrPaid] = useState(false);
  const [activatedPromos, setActivatedPromos] = useState<string[]>([]);
  const [billPaid, setBillPaid] = useState<string | null>(null);
  const [topupCompleted, setTopupCompleted] = useState(false);

  const openDemo = (demo: DemoType) => {
    setActiveDemo(demo);
    setTransferSent(false);
    setQrPaid(false);
    setBillPaid(null);
    setTopupCompleted(false);
  };

  const closeDemo = () => setActiveDemo(null);

  const handleTransfer = () => {
    setTransferSent(true);
    setTimeout(() => setTransferSent(false), 3000);
  };

  const handleQrPayment = () => {
    setQrPaid(true);
    if (savingsEnabled) setTotalSavings(prev => prev + 0.20);
    setTimeout(() => setQrPaid(false), 3000);
  };

  const activatePromo = (promo: string) => {
    if (!activatedPromos.includes(promo)) setActivatedPromos([...activatedPromos, promo]);
  };

  const payBill = (billName: string) => {
    setBillPaid(billName);
    setTimeout(() => setBillPaid(null), 3000);
  };

  const completeTopup = () => {
    setTopupCompleted(true);
    setTimeout(() => setTopupCompleted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">PagoLoop</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-cyan-600 transition">Features</a>
            <a href="#day" className="text-gray-600 hover:text-cyan-600 transition">How It Works</a>
            <a href="#security" className="text-gray-600 hover:text-cyan-600 transition">Security</a>
          </div>
          <div className="flex items-center space-x-4">
            <button className="px-6 py-2 text-cyan-600 hover:text-cyan-700 font-medium transition">Sign In</button>
            <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-medium hover:shadow-lg transition">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-cyan-50/30 via-blue-50/20 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium">
                🇪🇸 Built for Spain
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Everything you need, <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">in one app</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                A simple financial ecosystem designed for everyday life in Spain. Send money, pay instantly, save automatically, and discover promotions while businesses gain powerful insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all">
                  <Download size={20} />
                  <span>Download App</span>
                </button>
                <button 
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-cyan-500 text-cyan-600 rounded-full font-semibold text-lg hover:bg-cyan-50 transition"
                >
                  <span>Try Interactive Demo</span>
                  <ArrowRight size={20} />
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">100K+</div>
                  <div className="text-sm text-gray-500">Early Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">5K+</div>
                  <div className="text-sm text-gray-500">Merchants</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">€50M+</div>
                  <div className="text-sm text-gray-500">Processed</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl blur-3xl opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=1600&fit=crop&q=80" 
                alt="PagoLoop App"
                className="relative rounded-3xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 px-6 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-500 mb-8 font-medium">Trusted by leading brands and merchants across Spain</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
            <div className="text-2xl font-bold text-gray-400">MERCADONA</div>
            <div className="text-2xl font-bold text-gray-400">TELEPIZZA</div>
            <div className="text-2xl font-bold text-gray-400">CORREOS</div>
            <div className="text-2xl font-bold text-gray-400">CARREFOUR</div>
            <div className="text-2xl font-bold text-gray-400">FNAC</div>
          </div>
        </div>
      </section>

      {/* Interactive Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Try our interactive features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Click any feature to see how it works. All demos are interactive and simulate real app behavior.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <button onClick={() => openDemo('transfer')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Smartphone className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Instant transfers</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Send money instantly using phone numbers</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('qr')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <QrCode className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">QR payments</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Pay in stores by scanning QR codes</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('bills')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Receipt className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Bill payments</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Manage all utility bills in one place</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('topup')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <PhoneCall className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Mobile top-ups</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Recharge your phone instantly</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('promotions')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Gift className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Promotions & cashback</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Exclusive offers and savings</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('marketplace')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <ShoppingBag className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">In-app marketplace</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Shop products and services</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('savings')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <PiggyBank className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Round-up savings</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Automatic savings with every purchase</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            <button onClick={() => openDemo('business')} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group text-left">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <BarChart3 className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Business analytics</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Real-time insights for merchants</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            {/* NEW: Smart Insights */}
            <button onClick={() => openDemo('insights')} className="bg-white p-8 rounded-2xl border-2 border-cyan-200 hover:shadow-lg transition group text-left relative overflow-hidden">
              <div className="absolute top-2 right-2 px-2 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs rounded-full font-semibold">NEW</div>
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Lightbulb className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart Insights</h3>
              <p className="text-gray-600 leading-relaxed mb-4">AI-powered spending analysis</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            {/* NEW: Discovery Map */}
            <button onClick={() => openDemo('map')} className="bg-white p-8 rounded-2xl border-2 border-cyan-200 hover:shadow-lg transition group text-left relative overflow-hidden">
              <div className="absolute top-2 right-2 px-2 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs rounded-full font-semibold">NEW</div>
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Map className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Discovery Map</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Find nearby deals and merchants</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>

            {/* NEW: Social Payments */}
            <button onClick={() => openDemo('social')} className="bg-white p-8 rounded-2xl border-2 border-cyan-200 hover:shadow-lg transition group text-left relative overflow-hidden">
              <div className="absolute top-2 right-2 px-2 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs rounded-full font-semibold">NEW</div>
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Share2 className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Social Payments</h3>
              <p className="text-gray-600 leading-relaxed mb-4">Split bills and send requests</p>
              <div className="flex items-center text-cyan-600 font-medium">Try Demo <ArrowRight size={18} className="ml-2" /></div>
            </button>
          </div>
        </div>
      </section>

{/* A Day with PagoLoop Section */}
<section id="day" className="py-24 px-6 bg-gradient-to-b from-white to-cyan-50/30">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">A day with PagoLoop</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">See how PagoLoop fits seamlessly into your everyday routine</p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Morning */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mb-6">
          <Sun className="text-orange-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">Morning</h3>
        <div className="space-y-3 text-gray-600">
          <div className="flex items-start space-x-2">
            <Coffee size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Pay for coffee with QR at your local café</p>
          </div>
          <div className="flex items-start space-x-2">
            <PiggyBank size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">€0.40 automatically added to savings</p>
          </div>
          <div className="bg-cyan-50 rounded-lg p-3 mt-4">
            <p className="text-xs font-medium text-cyan-700">€3.60 → €4.00</p>
          </div>
        </div>
      </div>

      {/* Afternoon */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center mb-6">
          <Sun className="text-cyan-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">Afternoon</h3>
        <div className="space-y-3 text-gray-600">
          <div className="flex items-start space-x-2">
            <Send size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Send €20 to a friend for lunch</p>
          </div>
          <div className="flex items-start space-x-2">
            <Zap size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Transfer arrives instantly</p>
          </div>
          <div className="bg-cyan-50 rounded-lg p-3 mt-4">
            <p className="text-xs font-medium text-cyan-700">Sent using phone number</p>
          </div>
        </div>
      </div>

      {/* Evening */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-6">
          <Moon className="text-purple-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">Evening</h3>
        <div className="space-y-3 text-gray-600">
          <div className="flex items-start space-x-2">
            <Receipt size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Pay electricity bill from home</p>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle2 size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Payment scheduled for next month</p>
          </div>
          <div className="bg-cyan-50 rounded-lg p-3 mt-4">
            <p className="text-xs font-medium text-cyan-700">Auto-pay enabled</p>
          </div>
        </div>
      </div>

      {/* Night */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
          <Sparkles className="text-indigo-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">Night</h3>
        <div className="space-y-3 text-gray-600">
          <div className="flex items-start space-x-2">
            <Gift size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Discover 20% off cinema tickets</p>
          </div>
          <div className="flex items-start space-x-2">
            <DollarSign size={18} className="text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm">Save €4 on movie night</p>
          </div>
          <div className="bg-cyan-50 rounded-lg p-3 mt-4">
            <p className="text-xs font-medium text-cyan-700">Exclusive PagoLoop deal</p>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-12 text-center">
      <div className="inline-block bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 border border-cyan-100">
        <p className="text-lg text-gray-700 max-w-2xl">
          <span className="font-semibold text-cyan-600">In just one day</span>, you've sent money, paid bills, saved automatically, and discovered promotions — all without thinking about it.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Security Section */}
      <section id="security" className="py-24 px-6 bg-gradient-to-b from-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
              <Shield className="inline mr-2" size={16} />
              Bank-Level Security
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Your money, protected</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">We take security seriously. Every transaction is encrypted, monitored, and compliant with European financial regulations.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">End-to-End Encryption</h3>
              <p className="text-gray-600">All data encrypted in transit and at rest using industry-standard protocols.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Fingerprint className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Biometric Login</h3>
              <p className="text-gray-600">Secure your account with fingerprint or face recognition technology.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Compliance Ready</h3>
              <p className="text-gray-600">Built to meet European financial regulations and data protection standards.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fraud Protection</h3>
              <p className="text-gray-600">Real-time monitoring and automated alerts protect against suspicious activity.</p>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Trusted infrastructure</h3>
              <p className="text-lg text-gray-600 mb-8">
                PagoLoop partners with leading European payment processors and banks to ensure your funds are always secure, accessible, and protected by multiple layers of security.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                <span className="px-4 py-2 bg-gray-50 rounded-lg">PSD2 Compliant</span>
                <span className="px-4 py-2 bg-gray-50 rounded-lg">GDPR Protected</span>
                <span className="px-4 py-2 bg-gray-50 rounded-lg">ISO 27001</span>
                <span className="px-4 py-2 bg-gray-50 rounded-lg">3D Secure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-cyan-600 via-blue-600 to-purple-600">
        <div className="max-w-5xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Start saving smarter with PagoLoop</h2>
          <p className="text-xl md:text-2xl text-cyan-50 mb-12 max-w-3xl mx-auto">
            Payments, promotions, savings, and business insights — all in one ecosystem designed for everyday life in Spain.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <Smartphone className="mx-auto mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-3">For Users</h3>
              <p className="text-cyan-50 mb-6">Start saving smarter with automatic round-ups, instant transfers, and exclusive promotions.</p>
              <button className="w-full px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:shadow-2xl transition">
                Download PagoLoop
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <BarChart3 className="mx-auto mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-3">For Businesses</h3>
              <p className="text-cyan-50 mb-6">Grow with integrated payments, customer insights, and promotional tools in one platform.</p>
              <button className="w-full px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:shadow-2xl transition">
                Book a Demo
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-cyan-100">
            <div className="flex items-center">
              <CheckCircle2 className="mr-2" size={20} />
              <span>Free to download</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="mr-2" size={20} />
              <span>No monthly fees for users</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="mr-2" size={20} />
              <span>Available on iOS & Android</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <span className="text-2xl font-bold text-white">PagoLoop</span>
              </div>
              <p className="text-gray-400">The financial super-app for everyday life in Spain.</p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-cyan-400 transition">Features</a></li>
                <li><a href="#day" className="hover:text-cyan-400 transition">How It Works</a></li>
                <li><a href="#security" className="hover:text-cyan-400 transition">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-cyan-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Careers</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Press Kit</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-cyan-400 transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 PagoLoop. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">Facebook</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Demo Modal - will continue in next file due to length */}
      {activeDemo && (
        <DemoModal 
          demo={activeDemo} 
          onClose={closeDemo}
          transferAmount={transferAmount}
          setTransferAmount={setTransferAmount}
          selectedContact={selectedContact}
          setSelectedContact={setSelectedContact}
          transferSent={transferSent}
          handleTransfer={handleTransfer}
          savingsEnabled={savingsEnabled}
          setSavingsEnabled={setSavingsEnabled}
          totalSavings={totalSavings}
          qrPaid={qrPaid}
          handleQrPayment={handleQrPayment}
          activatedPromos={activatedPromos}
          activatePromo={activatePromo}
          billPaid={billPaid}
          payBill={payBill}
          topupCompleted={topupCompleted}
          completeTopup={completeTopup}
        />
      )}
    </div>
  );
}

// Demo Modal Component
function DemoModal({ demo, onClose, transferAmount, setTransferAmount, selectedContact, setSelectedContact, transferSent, handleTransfer, savingsEnabled, setSavingsEnabled, totalSavings, qrPaid, handleQrPayment, activatedPromos, activatePromo, billPaid, payBill, topupCompleted, completeTopup }: any) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Demo Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
          <h3 className="text-xl font-bold text-gray-900">
            {demo === 'transfer' && 'Instant Transfer'}
            {demo === 'qr' && 'QR Payment'}
            {demo === 'bills' && 'Bill Payments'}
            {demo === 'topup' && 'Mobile Top-up'}
            {demo === 'promotions' && 'Promotions'}
            {demo === 'marketplace' && 'Marketplace'}
            {demo === 'savings' && 'Smart Savings'}
            {demo === 'business' && 'Business Dashboard'}
            {demo === 'insights' && 'Smart Insights'}
            {demo === 'map' && 'Discovery Map'}
            {demo === 'social' && 'Social Payments'}
          </h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Demo Content */}
        <div className="p-6">
          {/* Transfer Demo */}
          {demo === 'transfer' && (
            <div className="space-y-6">
              <div className="text-center text-sm text-gray-500 mb-4">Send money using phone number</div>
              
              {!transferSent ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Contact</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Carlos', 'Maria', 'Ana'].map(name => (
                        <button
                          key={name}
                          onClick={() => setSelectedContact(name)}
                          className={`p-4 rounded-xl border-2 transition ${
                            selectedContact === name 
                              ? 'border-cyan-500 bg-cyan-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                            <span className="text-white font-semibold">{name[0]}</span>
                          </div>
                          <div className="text-sm font-medium text-gray-900">{name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Amount (€)</label>
                    <input
                      type="number"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      className="w-full px-4 py-3 text-2xl font-bold text-gray-900 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <button
                    onClick={handleTransfer}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition flex items-center justify-center space-x-2"
                  >
                    <Send size={20} />
                    <span>Send €{transferAmount} to {selectedContact}</span>
                  </button>
                </>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="text-green-600" size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">Transfer Sent!</h4>
                  <p className="text-gray-600">€{transferAmount} sent to {selectedContact}</p>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-sm text-gray-500 mb-1">Transaction completed in</div>
                    <div className="text-2xl font-bold text-cyan-600">0.8 seconds</div>
                  </div>
                </div>
              )}

              <div className="border-t pt-4">
                <div className="text-sm font-medium text-gray-700 mb-3">Recent Transfers</div>
                <div className="space-y-2">
                  {[
                    { name: 'Laura', amount: '15.00', time: '2h ago' },
                    { name: 'Pedro', amount: '30.00', time: 'Yesterday' },
                  ].map((tx, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">{tx.name[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{tx.name}</div>
                          <div className="text-xs text-gray-500">{tx.time}</div>
                        </div>
                      </div>
                      <div className="text-gray-900 font-semibold">€{tx.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* QR Payment Demo */}
          {demo === 'qr' && (
            <div className="space-y-6">
              {!qrPaid ? (
                <>
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8">
                    <div className="bg-white rounded-xl p-4">
                      <div className="grid grid-cols-8 gap-1">
                        {Array.from({ length: 64 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square ${
                              Math.random() > 0.5 ? 'bg-black' : 'bg-white'
                            } rounded-sm`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="text-center mt-4 text-white text-sm">Scanning QR Code...</div>
                  </div>

                  <div className="bg-cyan-50 rounded-xl p-6 border border-cyan-100">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-2xl">☕</span>
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">Café Barcelona</div>
                        <div className="text-sm text-gray-500">Gran Via, 123</div>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-4">€6.80</div>
                    <div className="text-sm text-gray-600">
                      {savingsEnabled && (
                        <div className="flex items-center text-cyan-600 mb-2">
                          <PiggyBank size={16} className="mr-2" />
                          <span>€0.20 will be saved automatically</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleQrPayment}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition"
                  >
                    Pay €6.80
                  </button>
                </>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="text-green-600" size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">Payment Complete!</h4>
                  <p className="text-gray-600">Thank you for your purchase</p>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Amount</span>
                      <span className="font-semibold">€6.80</span>
                    </div>
                    {savingsEnabled && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Round-up saved</span>
                        <span className="font-semibold text-cyan-600">+€0.20</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Merchant</span>
                      <span className="font-semibold">Café Barcelona</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

{/* Bills Demo */}
          {demo === 'bills' && (
            <div className="space-y-4">
              <div className="text-sm text-gray-500 mb-4">Your upcoming bills</div>
              
              {[
                { name: 'Electricity', company: 'Iberdrola', amount: '42.00', due: '5 days', icon: '⚡' },
                { name: 'Water', company: 'Aguas Barcelona', amount: '18.00', due: '12 days', icon: '💧' },
                { name: 'Internet', company: 'Movistar', amount: '39.00', due: '8 days', icon: '📡' },
              ].map((bill, i) => (
                <div key={i} className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-cyan-300 transition">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                        {bill.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{bill.name}</div>
                        <div className="text-sm text-gray-500">{bill.company}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-900">€{bill.amount}</div>
                      <div className="text-xs text-gray-500">Due in {bill.due}</div>
                    </div>
                  </div>
                  {billPaid === bill.name ? (
                    <div className="w-full py-2 bg-green-100 text-green-700 rounded-lg font-medium text-center">
                      ✓ Payment Complete!
                    </div>
                  ) : (
                    <button 
                      onClick={() => payBill(bill.name)}
                      className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              ))}

              <div className="bg-cyan-50 rounded-xl p-4 border border-cyan-100 mt-6">
                <div className="flex items-center text-cyan-700">
                  <Zap size={18} className="mr-2" />
                  <span className="text-sm font-medium">Enable auto-pay for all bills</span>
                </div>
              </div>
            </div>
          )}

          {/* Top-up Demo */}
          {demo === 'topup' && (
            <div className="space-y-6">
              {!topupCompleted ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+34 600 123 456"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Operator</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Movistar', 'Vodafone', 'Orange'].map(op => (
                        <button
                          key={op}
                          className="p-3 border-2 border-gray-200 rounded-xl hover:border-cyan-500 hover:bg-cyan-50 transition"
                        >
                          <div className="font-medium text-gray-900 text-sm">{op}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['10', '20', '30'].map(amount => (
                        <button
                          key={amount}
                          className="p-4 border-2 border-gray-200 rounded-xl hover:border-cyan-500 hover:bg-cyan-50 transition"
                        >
                          <div className="text-2xl font-bold text-gray-900">€{amount}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={completeTopup}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition"
                  >
                    Recharge Now
                  </button>
                </>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="text-green-600" size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">Recharge Complete!</h4>
                  <p className="text-gray-600">Your phone has been recharged successfully</p>
                </div>
              )}
            </div>
          )}

          {/* Promotions Demo */}
          {demo === 'promotions' && (
            <div className="space-y-4">
              <div className="text-sm text-gray-500 mb-4">Available near you</div>
              
              {[
                { title: '2-for-1 Burger Combo', merchant: 'Burger King', category: 'FOOD', color: 'red', icon: '🍔' },
                { title: '20% Off Cinema Tickets', merchant: 'Cinesa Madrid', category: 'ENTERTAINMENT', color: 'purple', icon: '🎬' },
                { title: 'Free Coffee After 5', merchant: 'Starbucks', category: 'CAFÉS', color: 'amber', icon: '☕' },
                { title: '15% Off Metro Rides', merchant: 'Metro Madrid', category: 'TRANSPORT', color: 'blue', icon: '🚇' },
              ].map((promo, i) => (
                <div key={i} className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:shadow-lg transition">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="text-4xl">{promo.icon}</div>
                    <div className="flex-1">
                      <div className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold mb-2">
                        {promo.category}
                      </div>
                      <h4 className="font-bold text-gray-900 mb-1">{promo.title}</h4>
                      <p className="text-sm text-gray-600">{promo.merchant}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => activatePromo(promo.title)}
                    disabled={activatedPromos.includes(promo.title)}
                    className={`w-full py-2 rounded-lg font-medium transition ${
                      activatedPromos.includes(promo.title)
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg'
                    }`}
                  >
                    {activatedPromos.includes(promo.title) ? '✓ Activated' : 'Activate Offer'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Marketplace Demo */}
          {demo === 'marketplace' && (
            <div className="space-y-4">
              <div className="text-sm text-gray-500 mb-4">Featured products & services</div>
              
              {[
                { name: 'Concert Tickets', price: '45.00', image: '🎵' },
                { name: 'Gym Membership', price: '29.90', image: '💪' },
                { name: 'Food Delivery', price: '12.50', image: '🍕' },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-xl hover:border-cyan-300 transition">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center text-3xl">
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500">Available now</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-900">€{item.price}</div>
                    <button className="text-sm text-cyan-600 font-medium hover:text-cyan-700">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Savings Demo */}
          {demo === 'savings' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-cyan-50 rounded-xl border border-cyan-100">
                <span className="text-sm font-medium text-gray-700">Round-up Savings</span>
                <button
                  onClick={() => setSavingsEnabled(!savingsEnabled)}
                  className={`w-12 h-6 rounded-full transition ${
                    savingsEnabled ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    savingsEnabled ? 'translate-x-7' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6">
                <div className="text-sm text-gray-600 mb-2">Total Saved</div>
                <div className="text-4xl font-bold text-gray-900 mb-1">€{totalSavings.toFixed(2)}</div>
                <div className="text-sm text-cyan-600 flex items-center">
                  <TrendingUp size={16} className="mr-1" />
                  +€32.40 this month
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Goal: Summer Vacation</span>
                  <span className="text-sm font-bold text-cyan-600">85%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" style={{width: '85%'}}></div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">€{totalSavings.toFixed(2)} saved</span>
                  <span className="text-xs text-gray-500">€500.00 goal</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-medium text-gray-700">How it works</div>
                {[
                  { merchant: 'Coffee', spent: '3.60', rounded: '4.00', saved: '0.40' },
                  { merchant: 'Lunch', spent: '12.20', rounded: '13.00', saved: '0.80' },
                  { merchant: 'Groceries', spent: '24.50', rounded: '25.00', saved: '0.50' },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-medium text-gray-900">{tx.merchant}</div>
                      <div className="text-xs text-gray-500">€{tx.spent} → €{tx.rounded}</div>
                    </div>
                    <div className="text-cyan-600 font-semibold">+€{tx.saved}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Business Dashboard Demo */}
          {demo === 'business' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-100">
                  <div className="text-sm text-gray-600 mb-1">Daily Revenue</div>
                  <div className="text-2xl font-bold text-gray-900">€1,284</div>
                  <div className="text-xs text-green-600">+23% vs yesterday</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <div className="text-sm text-gray-600 mb-1">Transactions</div>
                  <div className="text-2xl font-bold text-gray-900">86</div>
                  <div className="text-xs text-gray-600">Avg: €14.90</div>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Peak Hours Today</h4>
                <div className="grid grid-cols-8 gap-1">
                  {[40, 55, 70, 85, 95, 88, 75, 60].map((height, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-full h-20 flex items-end">
                        <div 
                          className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t"
                          style={{height: `${height}%`}}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{9+i}h</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Top Products</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Café con leche', sales: 45, revenue: '135' },
                    { name: 'Croissant', sales: 32, revenue: '64' },
                    { name: 'Sandwich', sales: 28, revenue: '168' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.sales} sold</div>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">€{item.revenue}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Smart Insights Demo (NEW) */}
          {demo === 'insights' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
                <div className="flex items-center space-x-3 mb-4">
                  <Lightbulb className="text-cyan-600" size={24} />
                  <h4 className="font-semibold text-gray-900">Your Spending Insights</h4>
                </div>
                <p className="text-gray-700 text-sm">
                  Based on your activity this month, here's what we noticed:
                </p>
              </div>

              <div className="space-y-3">
                <div className="bg-white border-2 border-orange-200 rounded-xl p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      🍽️
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Restaurant Spending</div>
                      <div className="text-sm text-gray-600">You spent €82 this week</div>
                    </div>
                  </div>
                  <div className="text-xs text-orange-600 bg-orange-50 rounded-lg p-2">
                    💡 That's 15% more than usual. Consider using meal promotions!
                  </div>
                </div>

                <div className="bg-white border-2 border-green-200 rounded-xl p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      💰
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Savings from Promotions</div>
                      <div className="text-sm text-gray-600">You saved €27 this month</div>
                    </div>
                  </div>
                  <div className="text-xs text-green-600 bg-green-50 rounded-lg p-2">
                    ✨ Great job! You're using promotions effectively
                  </div>
                </div>

                <div className="bg-white border-2 border-cyan-200 rounded-xl p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                      🐷
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Round-up Savings</div>
                      <div className="text-sm text-gray-600">€14 saved automatically</div>
                    </div>
                  </div>
                  <div className="text-xs text-cyan-600 bg-cyan-50 rounded-lg p-2">
                    📈 On track to save €168 this year without effort!
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Spending by Category</h4>
                <div className="space-y-3">
                  {[
                    { category: 'Food & Dining', amount: 120, percent: 35 },
                    { category: 'Transport', amount: 45, percent: 13 },
                    { category: 'Entertainment', amount: 38, percent: 11 },
                    { category: 'Shopping', amount: 65, percent: 19 },
                  ].map((cat, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{cat.category}</span>
                        <span className="text-sm font-bold text-gray-900">€{cat.amount}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                          style={{width: `${cat.percent * 2.5}%`}}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Discovery Map Demo (NEW) */}
          {demo === 'map' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-64 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">🗺️ Interactive Map</div>
                </div>
                
                {/* Map Pins */}
                <div className="absolute top-8 left-12 animate-bounce">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    🍔
                  </div>
                </div>
                <div className="absolute top-20 right-16 animate-bounce" style={{animationDelay: '0.2s'}}>
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    🎬
                  </div>
                </div>
                <div className="absolute bottom-12 left-20 animate-bounce" style={{animationDelay: '0.4s'}}>
                  <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    ☕
                  </div>
                </div>
                <div className="absolute bottom-16 right-12 animate-bounce" style={{animationDelay: '0.6s'}}>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    🚇
                  </div>
                </div>

                {/* User Location */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 bg-cyan-500 rounded-full border-4 border-white shadow-lg" />
                </div>
              </div>

              <div className="text-sm text-gray-500 mb-2">Nearby deals (within 500m)</div>

              <div className="space-y-3">
                {[
                  { name: 'Burger King', offer: '2-for-1 burgers', distance: '120m', icon: '🍔' },
                  { name: 'Cinesa', offer: '20% off tickets', distance: '350m', icon: '🎬' },
                  { name: 'Starbucks', offer: 'Free pastry', distance: '80m', icon: '☕' },
                  { name: 'Metro Station', offer: '15% off rides', distance: '200m', icon: '🚇' },
                ].map((place, i) => (
                  <div key={i} className="flex items-center space-x-3 p-4 bg-white border-2 border-gray-200 rounded-xl hover:shadow-lg transition">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                      {place.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{place.name}</div>
                      <div className="text-sm text-gray-600">{place.offer}</div>
                      <div className="text-xs text-gray-500 flex items-center mt-1">
                        <MapPin size={12} className="mr-1" />
                        {place.distance} away
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg text-sm font-medium hover:shadow-lg transition">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Social Payments Demo (NEW) */}
          {demo === 'social' && (
            <div className="space-y-6">
              <div className="text-sm text-gray-500 mb-4">Recent activity</div>

              <div className="space-y-3">
                {[
                  { name: 'Carlos', action: 'paid', recipient: 'Ana', amount: '12.00', reason: 'dinner', time: '2h ago' },
                  { name: 'Laura', action: 'paid', recipient: 'you', amount: '5.00', reason: 'coffee', time: '5h ago' },
                  { name: 'You', action: 'paid', recipient: 'Pedro', amount: '7.80', reason: 'Café Central', time: 'Yesterday' },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">{tx.name[0]}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm">
                        <span className="font-semibold text-gray-900">{tx.name}</span>
                        <span className="text-gray-600"> {tx.action} </span>
                        <span className="font-semibold text-gray-900">{tx.recipient}</span>
                      </div>
                      <div className="text-xs text-gray-500">{tx.reason} • {tx.time}</div>
                    </div>
                    <div className="text-sm font-semibold text-gray-900">€{tx.amount}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
                <div className="flex items-center space-x-3 mb-4">
                  <Users className="text-cyan-600" size={24} />
                  <h4 className="font-semibold text-gray-900">Split Bill</h4>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Total Amount</label>
                    <input
                      type="number"
                      defaultValue="60"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Split Between</label>
                    <div className="flex space-x-2">
                      {['You', 'Carlos', 'Ana'].map(name => (
                        <div key={name} className="flex-1 p-2 bg-white border-2 border-cyan-200 rounded-lg text-center">
                          <div className="text-sm font-medium text-gray-900">{name}</div>
                          <div className="text-lg font-bold text-cyan-600">€20</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition">
                  Send Payment Requests
                </button>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <UserPlus size={18} className="mr-2 text-cyan-600" />
                  Quick Send
                </h4>
                <div className="flex space-x-3 overflow-x-auto pb-2">
                  {['Carlos', 'Maria', 'Ana', 'Pedro', 'Laura'].map(name => (
                    <button key={name} className="flex-shrink-0 text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mb-1">
                        <span className="text-white font-semibold">{name[0]}</span>
                      </div>
                      <div className="text-xs text-gray-600">{name}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
