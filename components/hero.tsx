export default function Hero() {
  return (
    <section id="intro" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              ✨ Giải pháp quản lý chi tiêu thông minh
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Quản lý chi tiêu <span className="text-green-600">thông minh</span> cho sinh viên
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              SpendSmart giúp bạn kiểm soát tài chính, tiết kiệm tiền và đạt được mục tiêu tài chính của mình một cách
              dễ dàng.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg">
                Bắt đầu miễn phí
              </button>
              <button className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors font-semibold text-lg">
                Xem demo
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-gray-600 font-medium">Quản lý chi tiêu dễ dàng</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
