export const metadata = {
  title: 'Nguyễn Phước Thành - Chuyên viên kinh doanh xe Geely An Giang',
  description: 'Chuyên viên tư vấn xe Geely chuyên nghiệp tại An Giang. Hỗ trợ tận tâm cho khách hàng chọn mua Geely Coolray, Geely Monjaro, Geely EX5.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
