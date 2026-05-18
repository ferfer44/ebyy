# Kerupuk Ikan Babulu - Website

Website untuk bisnis Kerupuk Ikan Babulu dari Babulu Darat, Penajam Paser Utara.

## Fitur
- Desain responsif dengan warna hangat yang menggugah selera
- Integrasi WhatsApp untuk pemesanan langsung
- Informasi lokasi dengan Google Maps
- Katalog produk dinamis
- API endpoint untuk produk

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Konfigurasi nomor WhatsApp di `server.js`:
```javascript
whatsappNumber: '628123456789' // Ganti dengan nomor Anda
```

3. Jalankan server:
```bash
npm start
```

Atau untuk development dengan auto-reload:
```bash
npm run dev
```

4. Buka browser di `http://localhost:3000`

## Struktur Folder
```
├── public/
│   └── css/
│       └── style.css
├── views/
│   └── index.ejs
├── server.js
├── package.json
└── README.md
```

## Kustomisasi

### Mengubah Produk
Edit array `products` di `server.js`:
```javascript
const products = [
  {
    id: 1,
    name: 'Nama Produk',
    description: 'Deskripsi produk',
    icon: '🐟',
    price: 'Rp 25.000'
  }
];
```

### Mengubah Konfigurasi
Edit object `config` di `server.js`:
```javascript
const config = {
  businessName: 'Kerupuk Ikan Babulu',
  whatsappNumber: '628123456789',
  address: 'Alamat lengkap',
  mapsUrl: 'URL Google Maps'
};
```

## Deploy

Website ini bisa di-deploy ke:
- Heroku
- Vercel
- Railway
- VPS/Cloud Server

## Teknologi
- Node.js
- Express.js
- EJS Template Engine
- CSS3
