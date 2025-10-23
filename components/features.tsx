export default function Features() {
  const features = [
    {
      icon: "📱",
      title: "Giao diện thân thiện",
      description: "Dễ sử dụng, không cần kiến thức kỹ thuật",
    },
    {
      icon: "📈",
      title: "Phân tích chi tiêu",
      description: "Xem rõ ràng tiền bạn đã chi tiêu cho cái gì",
    },
    {
      icon: "🎯",
      title: "Đặt mục tiêu tiết kiệm",
      description: "Lập kế hoạch và theo dõi tiến độ tiết kiệm",
    },
    {
      icon: "🔔",
      title: "Thông báo thông minh",
      description: "Nhận cảnh báo khi chi tiêu vượt quá ngân sách",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Tính năng nổi bật</h2>
          <p className="text-xl text-gray-600">Mọi thứ bạn cần để quản lý tài chính hiệu quả</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-green-50 rounded-xl hover:shadow-lg transition-shadow border border-green-100"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
