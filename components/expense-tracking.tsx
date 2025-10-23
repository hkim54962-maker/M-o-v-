export default function ExpenseTracking() {
  const categories = [
    { name: "Ăn uống", percentage: 35, color: "bg-green-500" },
    { name: "Giao thông", percentage: 20, color: "bg-green-400" },
    { name: "Giáo dục", percentage: 25, color: "bg-green-600" },
    { name: "Giải trí", percentage: 15, color: "bg-green-300" },
    { name: "Khác", percentage: 5, color: "bg-green-200" },
  ]

  return (
    <section id="tracking" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Theo dõi chi tiêu <span className="text-green-600">theo danh mục</span>
              </h2>
              <p className="text-xl text-gray-600">
                Xem rõ ràng bạn đã chi tiêu bao nhiêu cho mỗi danh mục và tìm cơ hội tiết kiệm
              </p>
            </div>

            <div className="space-y-4">
              {categories.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-900">{category.name}</span>
                    <span className="text-green-600 font-bold">{category.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`${category.color} h-3 rounded-full transition-all`}
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-gray-600 font-medium">Biểu đồ chi tiêu chi tiết</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
