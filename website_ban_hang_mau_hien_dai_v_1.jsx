export default function EcommerceWebsite() {
  const products = [
    { id: 1, name: 'Áo Thun Basic', price: '299.000đ', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800' },
    { id: 2, name: 'Giày Sneaker', price: '899.000đ', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800' },
    { id: 3, name: 'Túi Xách Mini', price: '499.000đ', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Shop Online</h1>
          <div className="hidden md:flex items-center bg-gray-100 rounded-xl px-3 py-2 w-72">
            <input
              type="text"
              placeholder="Tìm sản phẩm..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          <nav className="flex gap-6 text-sm font-medium items-center">
            <button className="bg-black text-white px-4 py-2 rounded-xl text-sm">
              Giỏ hàng (0)
            </button>
            <a href="#home">Trang chủ</a>
            <a href="#products">Sản phẩm</a>
            <a href="#about">Giới thiệu</a>
            <a href="#contact">Liên hệ</a>
          </nav>
        </div>
      </header>

      <section id="home" className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-5xl font-bold leading-tight mb-4">
            Mua sắm dễ dàng, phong cách hiện đại
          </h2>
          <p className="text-gray-600 mb-6">
            Khám phá những sản phẩm chất lượng với giá tốt và giao hàng nhanh chóng.
          </p>
          <button className="bg-black text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
            Mua ngay
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
          alt="shopping"
          className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
        />
      </section>

      <section id="products" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-8 text-center">Sản phẩm nổi bật</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition">
              <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
              <div className="p-5">
                <h4 className="font-semibold text-lg">{product.name}</h4>
                <p className="text-gray-500 mt-1">{product.price}</p>
                <button className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:opacity-90">
                  Thêm vào giỏ hàng
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Về chúng tôi</h3>
          <p className="text-gray-600 leading-relaxed">
            Chúng tôi cung cấp các sản phẩm chất lượng với trải nghiệm mua sắm đơn giản, nhanh chóng và đáng tin cậy.
          </p>
        </div>
      </section>

      <footer id="contact" className="bg-black text-white py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h4 className="text-xl font-semibold">Liên hệ</h4>
          <p className="text-gray-300 mt-2">Email: shop@email.com</p>
          <p className="text-gray-300">Hotline: 0123 456 789</p>
        </div>
      </footer>
    </div>
  );
}
