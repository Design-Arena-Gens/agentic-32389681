'use client';

import { useState } from 'react';
import './globals.css';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.');
    setTimeout(() => {
      setFormStatus('');
      setFormData({ name: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">🚗 GEELY AN GIANG</div>
            <div className="header-contact">
              <div className="contact-item">
                <span>📞</span>
                <span>0939 681 703</span>
              </div>
              <div className="contact-item">
                <span>📧</span>
                <span>phuocthanh120696@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Nguyễn Phước Thành</h1>
              <p className="title">Chuyên viên kinh doanh xe Geely An Giang</p>
              <p>
                Chào mừng bạn đến với showroom Geely An Giang! Tôi là Phước Thành,
                với niềm đam mê và kinh nghiệm trong lĩnh vực ô tô, tôi cam kết mang đến
                cho quý khách hàng dịch vụ tư vấn chuyên nghiệp và tận tâm nhất.
              </p>
              <div className="hero-buttons">
                <a href="https://zalo.me/0939681703" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  💬 Chat Zalo ngay
                </a>
                <a href="tel:0939681703" className="btn btn-secondary">
                  📞 Gọi điện tư vấn
                </a>
              </div>
            </div>
            <div className="hero-image">
              <div className="car-placeholder">🚙</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <h2 className="section-title">Giới thiệu</h2>
          <p className="section-subtitle">
            Đối tác đáng tin cậy của bạn trong hành trình sở hữu xe Geely
          </p>
          <div className="about-content">
            <p>
              Với vai trò là <strong>Chuyên viên kinh doanh tại Geely An Giang</strong>,
              tôi luôn đặt sự hài lòng của khách hàng lên hàng đầu. Tôi hiểu rằng việc
              mua một chiếc xe là quyết định quan trọng, và tôi ở đây để giúp bạn tìm
              được chiếc xe Geely phù hợp nhất với nhu cầu và ngân sách của mình.
            </p>
            <p>
              Geely là thương hiệu ô tô hàng đầu Trung Quốc với công nghệ hiện đại,
              thiết kế sang trọng và giá cả cạnh tranh. Từ dòng SUV thể thao Coolray,
              Monjaro cao cấp đến EX5 điện thân thiện môi trường - chúng tôi có đầy đủ
              các dòng xe để đáp ứng mọi nhu cầu.
            </p>

            <div className="about-highlights">
              <div className="highlight-card">
                <div className="icon">🎯</div>
                <h3>Tư vấn chuyên nghiệp</h3>
                <p>Hỗ trợ tận tâm, giải đáp mọi thắc mắc</p>
              </div>
              <div className="highlight-card">
                <div className="icon">💰</div>
                <h3>Giá tốt nhất</h3>
                <p>Cam kết giá cạnh tranh và ưu đãi hấp dẫn</p>
              </div>
              <div className="highlight-card">
                <div className="icon">🚗</div>
                <h3>Trải nghiệm thực tế</h3>
                <p>Lái thử miễn phí tại showroom</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products" id="products">
        <div className="container">
          <h2 className="section-title">Sản phẩm nổi bật</h2>
          <p className="section-subtitle">
            Khám phá các dòng xe Geely được ưa chuộng nhất tại An Giang
          </p>

          <div className="products-grid">
            {/* Geely Coolray */}
            <div className="product-card">
              <div className="product-image">🚙</div>
              <div className="product-content">
                <h3>Geely Coolray</h3>
                <span className="product-badge">SUV Thể Thao</span>
                <p>
                  Mẫu SUV cỡ B thể thao, năng động với thiết kế trẻ trung hiện đại.
                  Trang bị công nghệ thông minh và động cơ turbo mạnh mẽ,
                  Coolray là lựa chọn hoàn hảo cho gia đình trẻ.
                </p>
                <div className="product-specs">
                  <div className="spec-item">
                    <strong>⚙️ Động cơ:</strong> 1.5L Turbo
                  </div>
                  <div className="spec-item">
                    <strong>💪 Công suất:</strong> 177 HP
                  </div>
                  <div className="spec-item">
                    <strong>⛽ Nhiên liệu:</strong> Xăng
                  </div>
                  <div className="spec-item">
                    <strong>💺 Chỗ ngồi:</strong> 5 chỗ
                  </div>
                </div>
              </div>
            </div>

            {/* Geely Monjaro */}
            <div className="product-card">
              <div className="product-image">🚗</div>
              <div className="product-content">
                <h3>Geely Monjaro</h3>
                <span className="product-badge">SUV Cao Cấp</span>
                <p>
                  SUV 7 chỗ hạng sang với không gian rộng rãi và tiện nghi đẳng cấp.
                  Được trang bị công nghệ an toàn tiên tiến và nội thất sang trọng,
                  Monjaro mang đến trải nghiệm lái xe đỉnh cao.
                </p>
                <div className="product-specs">
                  <div className="spec-item">
                    <strong>⚙️ Động cơ:</strong> 2.0L Turbo
                  </div>
                  <div className="spec-item">
                    <strong>💪 Công suất:</strong> 218 HP
                  </div>
                  <div className="spec-item">
                    <strong>⛽ Nhiên liệu:</strong> Xăng
                  </div>
                  <div className="spec-item">
                    <strong>💺 Chỗ ngồi:</strong> 7 chỗ
                  </div>
                </div>
              </div>
            </div>

            {/* Geely EX5 */}
            <div className="product-card">
              <div className="product-image">⚡</div>
              <div className="product-content">
                <h3>Geely EX5</h3>
                <span className="product-badge" style={{background: '#00c853'}}>Xe điện</span>
                <p>
                  SUV chạy điện 100% thân thiện với môi trường. Với tầm hoạt động
                  ấn tượng và chi phí vận hành cực thấp, EX5 là bước tiến vào
                  tương lai của ngành ô tô.
                </p>
                <div className="product-specs">
                  <div className="spec-item">
                    <strong>🔋 Pin:</strong> 60.22 kWh
                  </div>
                  <div className="spec-item">
                    <strong>📏 Quãng đường:</strong> ~400 km
                  </div>
                  <div className="spec-item">
                    <strong>⚡ Sạc nhanh:</strong> 30 phút (80%)
                  </div>
                  <div className="spec-item">
                    <strong>💺 Chỗ ngồi:</strong> 5 chỗ
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">Tư vấn & Liên hệ</h2>
          <p className="section-subtitle">
            Để lại thông tin, tôi sẽ liên hệ tư vấn chi tiết cho bạn
          </p>

          <div className="contact-content">
            {/* Contact Info */}
            <div className="contact-info">
              <h3>Thông tin liên hệ</h3>

              <div className="info-item">
                <div className="icon">👤</div>
                <div>
                  <strong>Chuyên viên tư vấn</strong>
                  <span>Nguyễn Phước Thành</span>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">📞</div>
                <div>
                  <strong>Điện thoại / Zalo</strong>
                  <span>0939 681 703</span>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">📧</div>
                <div>
                  <strong>Email</strong>
                  <span>phuocthanh120696@gmail.com</span>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">🏢</div>
                <div>
                  <strong>Showroom</strong>
                  <span>Geely An Giang</span>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">📍</div>
                <div>
                  <strong>Địa chỉ</strong>
                  <span>10/18 Trần Hưng Đạo, Mỹ Thới, An Giang</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form">
              <h3>Gửi yêu cầu tư vấn</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Họ và tên *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nhập họ tên của bạn"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Số điện thoại *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Nhập số điện thoại"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Nội dung tư vấn *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Xe bạn quan tâm, ngân sách dự kiến, thời gian muốn mua xe..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-submit">
                  Gửi yêu cầu tư vấn
                </button>

                {formStatus && (
                  <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#d4edda',
                    color: '#155724',
                    borderRadius: '10px',
                    textAlign: 'center'
                  }}>
                    {formStatus}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <h3 style={{color: 'white', marginBottom: '15px'}}>Nguyễn Phước Thành</h3>
            <p>Chuyên viên kinh doanh xe Geely An Giang</p>
            <p>📞 0939 681 703 | 📧 phuocthanh120696@gmail.com</p>
            <p>📍 10/18 Trần Hưng Đạo, Mỹ Thới, An Giang</p>

            <div className="social-links">
              <a href="https://zalo.me/0939681703" className="social-link" target="_blank" rel="noopener noreferrer">
                💬
              </a>
              <a href="tel:0939681703" className="social-link">
                📞
              </a>
              <a href="mailto:phuocthanh120696@gmail.com" className="social-link">
                📧
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Nguyễn Phước Thành - Geely An Giang. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
