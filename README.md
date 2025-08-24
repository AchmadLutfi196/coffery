# Arapa Cafe - Website Cafe dengan Payment Gateway

Aplikasi web cafe lengkap dengan fitur menu, pemesanan, pembayaran (Midtrans), dan dashboard admin.

## Fitur Utama

### 🌟 Fitur Customer
- **Homepage yang menarik** dengan informasi cafe
- **Menu interaktif** dengan kategorisasi (Coffee, Tea, Pastries, Sandwiches, Salads, Snacks)
- **Sistem keranjang belanja** dengan penghitungan otomatis
- **Formulir pemesanan** dengan pilihan dine-in, takeaway, delivery
- **Payment gateway** terintegrasi dengan Midtrans
- **Konfirmasi pesanan** dengan detail lengkap

### 🔧 Fitur Admin  
- **Dashboard admin** dengan statistik real-time
- **Manajemen kategori** (CRUD operations)
- **Manajemen menu** (CRUD operations)
- **Manajemen pesanan** dengan update status
- **Laporan penjualan** dan item populer

### 💳 Payment Integration
- Integrasi dengan **Midtrans Payment Gateway**
- Support multiple payment methods:
  - Credit/Debit Card
  - Bank Transfer
  - Cash (untuk dine-in/takeaway)

## Teknologi yang Digunakan

### Backend
- **Laravel 12** - PHP Framework
- **Inertia.js** - Modern monolith
- **SQLite** - Database (bisa diubah ke MySQL/PostgreSQL)
- **Laravel Eloquent** - ORM

### Frontend
- **React 19** - UI Framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool

### Payment
- **Midtrans PHP SDK** - Payment gateway integration

## Struktur Database

### Tables:
1. **categories** - Kategori menu (Coffee, Tea, etc.)
2. **menu_items** - Item menu dengan harga dan deskripsi
3. **orders** - Data pesanan customer
4. **order_items** - Detail item dalam pesanan
5. **users** - Admin users

## Quick Start

### 1. Install Dependencies
```bash
# PHP dependencies
composer install

# Node dependencies
npm install
```

### 2. Setup Environment
```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Setup database
php artisan migrate --seed
```

### 3. Build Assets
```bash
npm run build
```

### 4. Start Server
```bash
php artisan serve
```

### 5. Access Application
- **Customer Site**: http://127.0.0.1:8000
- **Admin Dashboard**: http://127.0.0.1:8000/login
  - Default admin: admin@arapacafe.com

## Konfigurasi Midtrans

Untuk mengaktifkan payment gateway Midtrans:

### 1. Daftar di Midtrans
- Buat akun di [midtrans.com](https://midtrans.com)
- Dapatkan Server Key dan Client Key

### 2. Install Midtrans SDK
```bash
composer require midtrans/midtrans-php
```

### 3. Environment Variables
Tambahkan ke `.env`:
```env
MIDTRANS_SERVER_KEY=your_server_key
MIDTRANS_CLIENT_KEY=your_client_key
MIDTRANS_IS_PRODUCTION=false
```

### 4. Uncomment Midtrans Code
Uncomment kode Midtrans di `PaymentController.php` untuk mengaktifkan integrasi.

## Sample Data

Aplikasi sudah dilengkapi dengan sample data:
- 6 kategori menu (Coffee, Tea, Pastries, dll.)
- 20+ item menu dengan harga
- 1 admin user

## File Structure

```
app/
├── Http/Controllers/
│   ├── MenuController.php          # Menu display
│   ├── OrderController.php         # Order management
│   ├── PaymentController.php       # Payment processing
│   └── Admin/
│       ├── AdminController.php     # Dashboard
│       ├── CategoryController.php  # Category CRUD
│       └── MenuItemController.php  # Menu CRUD
├── Models/
│   ├── Category.php               # Category model
│   ├── MenuItem.php               # Menu item model
│   ├── Order.php                  # Order model
│   └── OrderItem.php              # Order item model

resources/js/pages/
├── Welcome.tsx                    # Homepage
├── Menu/
│   └── Index.tsx                  # Menu display
├── Order/
│   └── Cart.tsx                   # Shopping cart
├── Payment/
│   ├── Show.tsx                   # Payment form
│   └── Success.tsx                # Success page
└── Admin/
    ├── Dashboard.tsx              # Admin dashboard
    └── Categories/
        └── Index.tsx              # Category management
```

## API Routes

### Public Routes
- `GET /` - Homepage
- `GET /menu` - Menu display
- `GET /cart` - Shopping cart
- `POST /orders` - Create order
- `GET /payment/{order}` - Payment page
- `POST /payment/{order}` - Process payment

### Admin Routes (Protected)
- `GET /admin/dashboard` - Admin dashboard
- `GET /admin/orders` - Order management
- `Resource /admin/categories` - Category CRUD
- `Resource /admin/menu-items` - Menu CRUD

## Customization

### 1. Styling
Ubah tema warna di `tailwind.config.js`:
```js
colors: {
  primary: {
    50: '#fff7ed',
    600: '#ea580c',
    // ... amber colors
  }
}
```

### 2. Menu Categories
Tambah kategori baru di `CategorySeeder.php`

### 3. Payment Methods
Tambah payment method di `PaymentController.php`

### 4. Order Status
Ubah status pesanan di migration `orders` table

## Production Deployment

### 1. Environment
```env
APP_ENV=production
APP_DEBUG=false
```

### 2. Database
Ubah ke MySQL/PostgreSQL untuk production:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=arapacafe
```

### 3. Asset Optimization
```bash
npm run build
php artisan config:cache
php artisan route:cache
```

## Troubleshooting

### Common Issues:

1. **Build errors**: Pastikan Node.js v18+ dan npm dependencies terinstall
2. **Database errors**: Jalankan `php artisan migrate:fresh --seed`
3. **Permission errors**: Set permission 755 untuk `storage/` dan `bootstrap/cache/`
4. **Midtrans errors**: Periksa Server Key dan environment setting

## Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open Pull Request

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

## Support

Untuk pertanyaan atau dukungan:
- Email: support@arapacafe.com
- Issues: [GitHub Issues](link-to-issues)

---

**Arapa Cafe** - Built with ❤️ using Laravel + React + Midtrans
# coffery
