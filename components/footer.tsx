export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="font-bold">💰</span>
              </div>
              <span className="text-xl font-bold">SpendSmart</span>
            </div>
            <p className="text-gray-400">Giải pháp quản lý chi tiêu thông minh cho sinh viên</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Sản phẩm</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Tính năng
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Giá cả
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Bảo mật
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Công ty</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Về chúng tôi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Pháp lý</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Điều khoản
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Quyền riêng tư
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Cookie
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2025 SpendSmart. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
