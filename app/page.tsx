import { 
  ArrowRight, 
  Smartphone, 
  QrCode, 
  Receipt, 
  PhoneCall, 
  Gift, 
  ShoppingBag,
  PiggyBank,
  TrendingUp,
  Target,
  BarChart3,
  Users,
  Calendar,
  Shield,
  Lock,
  Fingerprint,
  CheckCircle2,
  Zap,
  Download
} from "lucide-react";

export default function Home() {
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
            <a href="#savings" className="text-gray-600 hover:text-cyan-600 transition">Savings</a>
            <a href="#business" className="text-gray-600 hover:text-cyan-600 transition">For Business</a>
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
                One app for <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">payments, savings,</span> and local commerce
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Send money instantly, pay in stores via QR, manage bills, save automatically, and unlock promotions — while helping businesses manage payments and customer data from one simple platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all">
                  <Download size={20} />
                  <span>Download App</span>
                </button>
                <button className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-cyan-500 text-cyan-600 rounded-full font-semibold text-lg hover:bg-cyan-50 transition">
                  <span>Join Waitlist</span>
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
                alt="PagoLoop App Interface"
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

      {/* Consumer Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Everything you need, in one app</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Simple, fast, and designed for your everyday financial life in Spain</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Smartphone className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Instant transfers by phone</h3>
              <p className="text-gray-600 leading-relaxed">Send money instantly to friends, family, or contacts using only their phone number. No need for long bank details.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <QrCode className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">QR payments in stores</h3>
              <p className="text-gray-600 leading-relaxed">Scan a QR code and pay quickly in shops, cafés, restaurants, and local businesses across Spain.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Receipt className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Bill payments</h3>
              <p className="text-gray-600 leading-relaxed">Pay electricity, water, telecom, gas, and other recurring bills directly inside the app. Never miss a payment.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <PhoneCall className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Mobile top-ups</h3>
              <p className="text-gray-600 leading-relaxed">Recharge prepaid mobile services instantly in just a few taps. Simple, fast, and always available.</p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Gift className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Promotions & cashback</h3>
              <p className="text-gray-600 leading-relaxed">Discover exclusive offers from restaurants, cafés, cinemas, and local businesses. Save money on what you already love.</p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <ShoppingBag className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">In-app marketplace</h3>
              <p className="text-gray-600 leading-relaxed">Buy selected products and services directly inside the app. Shop, pay, and enjoy — all in one place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Savings Section */}
      <section id="savings" className="py-24 px-6 bg-gradient-to-b from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-gray-900">Smart Savings</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Round-up active</span>
                    <div className="w-12 h-6 bg-cyan-500 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-6">
                  <div className="text-sm text-gray-600 mb-2">Total Saved</div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">€427.80</div>
                  <div className="text-sm text-cyan-600 flex items-center">
                    <TrendingUp size={16} className="mr-1" />
                    +€32.40 this month
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Goal: Summer Vacation</span>
                    <span className="text-sm font-bold text-cyan-600">85%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">€427.80 saved</span>
                    <span className="text-xs text-gray-500">€500.00 goal</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-medium text-gray-700 mb-2">Recent Round-ups</div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-lg">🍕</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Telepizza</div>
                        <div className="text-xs text-gray-500">€12.20 → €13.00</div>
                      </div>
                    </div>
                    <div className="text-cyan-600 font-semibold">+€0.80</div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <span className="text-lg">☕</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Starbucks</div>
                        <div className="text-xs text-gray-500">€3.60 → €4.00</div>
                      </div>
                    </div>
                    <div className="text-cyan-600 font-semibold">+€0.40</div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-lg">🚇</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Metro Madrid</div>
                        <div className="text-xs text-gray-500">€1.50 → €2.00</div>
                      </div>
                    </div>
                    <div className="text-cyan-600 font-semibold">+€0.50</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium">
                <PiggyBank className="inline mr-2" size={16} />
                Optional Feature
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Save money without thinking about it</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                PagoLoop's smart round-up feature helps you build savings effortlessly. Every purchase you make can automatically round up to the nearest euro, with the extra cents moved to your savings balance.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="text-cyan-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Automatic Round-ups</h4>
                    <p className="text-gray-600">Spend €3.60, round to €4.00 — the €0.40 goes straight to savings. Spend €12.20, save €0.80. Every transaction builds your fund.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="text-cyan-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Set Your Goals</h4>
                    <p className="text-gray-600">Whether it's a vacation, emergency fund, or weekend shopping, create custom savings goals and track your progress visually.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="text-cyan-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Toggle On/Off Anytime</h4>
                    <p className="text-gray-600">You're in complete control. Activate or deactivate round-ups whenever you want. No commitments, just smart savings.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
                <div className="flex items-center space-x-3 mb-3">
                  <TrendingUp className="text-cyan-600" size={24} />
                  <h4 className="font-semibold text-gray-900">Real Impact</h4>
                </div>
                <p className="text-gray-700">
                  Average users save <span className="font-bold text-cyan-600">€30-50 per month</span> without changing their spending habits. Small round-ups add up to meaningful savings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotions & Lifestyle Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">More than payments. A lifestyle upgrade.</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Because you pay through PagoLoop, you get exclusive access to promotions and offers from your favorite places — automatically integrated into your daily routine.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Promo Card 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
              <div className="h-40 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                <span className="text-6xl">🍔</span>
              </div>
              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold mb-3">FOOD</div>
                <h4 className="font-bold text-gray-900 mb-2 text-lg">2-for-1 Burger Combo</h4>
                <p className="text-gray-600 text-sm mb-4">Available at select burger chains. Valid until Sunday.</p>
                <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition">Claim Offer</button>
              </div>
            </div>

            {/* Promo Card 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
              <div className="h-40 bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center">
                <span className="text-6xl">☕</span>
              </div>
              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold mb-3">CAFÉS</div>
                <h4 className="font-bold text-gray-900 mb-2 text-lg">10% Cashback on Coffee</h4>
                <p className="text-gray-600 text-sm mb-4">At participating local cafés across Spain.</p>
                <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition">Claim Offer</button>
              </div>
            </div>

            {/* Promo Card 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
              <div className="h-40 bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                <span className="text-6xl">🎬</span>
              </div>
              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-3">ENTERTAINMENT</div>
                <h4 className="font-bold text-gray-900 mb-2 text-lg">Movie Night Discount</h4>
                <p className="text-gray-600 text-sm mb-4">€5 off any cinema ticket. Weekdays only.</p>
                <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition">Claim Offer</button>
              </div>
            </div>

            {/* Promo Card 4 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
              <div className="h-40 bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                <span className="text-6xl">🚇</span>
              </div>
              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold mb-3">TRANSPORT</div>
                <h4 className="font-bold text-gray-900 mb-2 text-lg">15% Off Metro Rides</h4>
                <p className="text-gray-600 text-sm mb-4">Save on your daily commute in Madrid & Barcelona.</p>
                <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition">Claim Offer</button>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <Gift className="mx-auto mb-6" size={48} />
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Why promotions matter</h3>
              <p className="text-xl text-cyan-50 leading-relaxed mb-8">
                Because you pay through PagoLoop, you automatically gain access to exclusive offers integrated directly into your financial routine. This isn't just about payments — it's about making your money work smarter, save more, and enjoy more of what you love.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold mb-1">200+</div>
                  <div className="text-cyan-100">Active Promotions</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">€15</div>
                  <div className="text-cyan-100">Avg. Monthly Savings</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">Daily</div>
                  <div className="text-cyan-100">New Offers Added</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SME / Business Tools Section */}
      <section id="business" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              For Businesses
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Payments, insights, and growth — all in one platform</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every payment processed through PagoLoop becomes structured business data. Get dashboards, analytics, and customer insights without paying for separate third-party software.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 mb-16">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Stat Card 1 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-cyan-400 text-sm font-medium">Total Sales Today</span>
                  <TrendingUp className="text-green-400" size={20} />
                </div>
                <div className="text-4xl font-bold text-white mb-2">€2,847</div>
                <div className="text-green-400 text-sm">+23% vs yesterday</div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-cyan-400 text-sm font-medium">Transactions</span>
                  <BarChart3 className="text-blue-400" size={20} />
                </div>
                <div className="text-4xl font-bold text-white mb-2">143</div>
                <div className="text-blue-400 text-sm">Avg. ticket: €19.90</div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-cyan-400 text-sm font-medium">Return Customers</span>
                  <Users className="text-purple-400" size={20} />
                </div>
                <div className="text-4xl font-bold text-white mb-2">68%</div>
                <div className="text-purple-400 text-sm">+12% this month</div>
              </div>
            </div>

            <div className="mt-8 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <h4 className="text-white font-semibold mb-4 flex items-center">
                <Calendar className="mr-2 text-cyan-400" size={20} />
                Peak Hours This Week
              </h4>
              <div className="grid grid-cols-7 gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                  <div key={day} className="text-center">
                    <div className="text-xs text-gray-400 mb-2">{day}</div>
                    <div className="h-24 bg-white/10 rounded-lg flex items-end justify-center p-1">
                      <div 
                        className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded" 
                        style={{height: `${40 + (i * 10)}%`}}
                      ></div>
                    </div>
                    <div className="text-xs text-white mt-2">{12 + i}:00</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Business Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <BarChart3 className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sales Dashboards</h3>
              <p className="text-gray-600">Real-time visibility into sales performance, transaction volume, and revenue trends — updated every second.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <Users className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Insights</h3>
              <p className="text-gray-600">Understand customer behavior, return rates, and preferences. Build loyalty with data-driven decisions.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <Target className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Promotion Performance</h3>
              <p className="text-gray-600">Track which promotions drive the most sales, when they perform best, and optimize your marketing strategy.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <Calendar className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Time-Based Analytics</h3>
              <p className="text-gray-600">Identify peak hours, busiest days, and seasonal trends to staff smarter and stock better.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <Receipt className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transaction Reports</h3>
              <p className="text-gray-600">Export detailed reports for accounting, tax filing, or business planning — all data organized and ready.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <QrCode className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">QR Payment Tracking</h3>
              <p className="text-gray-600">Monitor how many customers use QR payments, analyze adoption, and optimize your checkout flow.</p>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why this matters for SMEs</h3>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Instead of paying for separate analytics tools, CRM systems, or business intelligence software, PagoLoop gives you everything built-in. Because transactions pass through our ecosystem, we can process and organize them into actionable business insights — automatically.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition">
                Book a Demo for Your Business
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How PagoLoop works</h2>
            <p className="text-xl text-gray-600">Simple steps to get started, whether you're a user or a business</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* For Users */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mr-3">
                  <Smartphone className="text-white" size={20} />
                </div>
                For Users
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-cyan-600">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Download the app</h4>
                    <p className="text-gray-600">Available on iOS and Android. Sign up with your phone number in seconds.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-cyan-600">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Connect your payment method</h4>
                    <p className="text-gray-600">Link your debit card, credit card, or bank account securely.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-cyan-600">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Send money, scan QR, pay bills, and shop</h4>
                    <p className="text-gray-600">Use PagoLoop for everyday transactions — fast, simple, secure.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-cyan-600">4</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Activate round-up savings (optional)</h4>
                    <p className="text-gray-600">Turn on automatic savings and watch your balance grow effortlessly.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-cyan-600">5</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Unlock promotions automatically</h4>
                    <p className="text-gray-600">Discover exclusive offers from restaurants, cafés, cinemas, and more.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Businesses */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                  <BarChart3 className="text-white" size={20} />
                </div>
                For Businesses
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-blue-600">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Register as a merchant</h4>
                    <p className="text-gray-600">Quick onboarding process. Get verified and set up your business profile.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-blue-600">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Accept payments through PagoLoop</h4>
                    <p className="text-gray-600">Start accepting QR payments, phone transfers, and in-app purchases.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-blue-600">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Get visibility inside the app</h4>
                    <p className="text-gray-600">Your business appears in the PagoLoop ecosystem, reaching thousands of users.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-blue-600">4</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Launch promotions</h4>
                    <p className="text-gray-600">Create offers and discounts to attract new customers and boost sales.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-blue-600">5</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Track sales and insights</h4>
                    <p className="text-gray-600">Access built-in dashboards, reports, and customer analytics — all included.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Model / Value Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Value for everyone</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">PagoLoop creates a win-win ecosystem where consumers, businesses, and partners all benefit</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl border border-cyan-100">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <Smartphone className="text-cyan-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">For Consumers</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle2 className="text-cyan-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Instant transfers and payments</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-cyan-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Smart automatic savings</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-cyan-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Exclusive promotions & cashback</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-cyan-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>All-in-one financial experience</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-blue-100">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <BarChart3 className="text-blue-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">For Businesses</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle2 className="text-blue-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Modern payment processing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-blue-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Built-in analytics & dashboards</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-blue-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Customer insights included</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-blue-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Promotional tools to drive sales</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <TrendingUp className="text-purple-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">PagoLoop Platform</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle2 className="text-purple-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Merchant transaction fees</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-purple-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Marketplace commissions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-purple-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Promotional partnerships</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-purple-600 mr-2 flex-shrink-0 mt-0.5" size={18} />
                  <span>Premium business features</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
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
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Join the next generation of everyday finance in Spain</h2>
          <p className="text-xl md:text-2xl text-cyan-50 mb-12 max-w-3xl mx-auto">
            Whether you're looking to simplify payments, save smarter, or grow your business — PagoLoop is your all-in-one financial ecosystem.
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
                <li><a href="#savings" className="hover:text-cyan-400 transition">Smart Savings</a></li>
                <li><a href="#business" className="hover:text-cyan-400 transition">For Business</a></li>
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
    </div>
  );
}
