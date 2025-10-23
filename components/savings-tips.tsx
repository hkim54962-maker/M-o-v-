export default function SavingsTips() {
  const tips = [
    {
      number: "01",
      title: "Lập ngân sách hàng tháng",
      description: "Xác định thu nhập và chi tiêu hàng tháng để có kế hoạch rõ ràng",
    },
    {
      number: "02",
      title: "Theo dõi mọi khoản chi tiêu",
      description: "Ghi lại tất cả các khoản chi tiêu, dù nhỏ hay lớn",
    },
    {
      number: "03",
      title: "Sử dụng quy tắc 50/30/20",
      description: "50% nhu cầu, 30% muốn, 20% tiết kiệm",
    },
    {
      number: "04",
      title: "Tìm cách giảm chi phí",
      description: "Cắt giảm chi phí không cần thiết, tìm các lựa chọn rẻ hơn",
    },
    {
      number: "05",
      title: "Tiết kiệm tự động",
      description: "Chuyển một phần tiền vào tài khoản tiết kiệm mỗi tháng",
    },
    {
      number: "06",
      title: "Đặt mục tiêu rõ ràng",
      description: "Có mục tiêu cụ thể sẽ giúp bạn động lực tiết kiệm hơn",
    },
  ]

  return (
    <section id="tips" className="py-20 px-4 sm:px-6 lg:px-8 bg-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Mẹo tiết kiệm cho sinh viên</h2>
          <p className="text-xl text-gray-600">Những cách đơn giản để quản lý tài chính tốt hơn</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl border border-green-200 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl font-bold text-green-600 mb-4">{tip.number}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h3>
              <p className="text-gray-600">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
