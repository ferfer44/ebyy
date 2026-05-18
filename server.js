const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS sebagai template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Data produk
const products = [
  {
    id: 1,
    name: 'Kerupuk Ikan Original',
    description: 'Rasa ikan asli, renyah dan gurih',
    icon: '🐟',
    price: 'Rp 25.000'
  },
  {
    id: 2,
    name: 'Kerupuk Ikan Pedas',
    description: 'Dengan sentuhan cabai pilihan',
    icon: '🌶️',
    price: 'Rp 27.000'
  },
  {
    id: 3,
    name: 'Kerupuk Ikan Bawang',
    description: 'Aroma bawang yang menggugah selera',
    icon: '🧄',
    price: 'Rp 26.000'
  }
];

// Konfigurasi
const config = {
  businessName: 'Kerupuk Ikan Babulu',
  tagline: 'Renyah, Gurih, Asli dari Pesisir Babulu Laut',
  whatsappNumber: '62XXXXXXXXXXX',
  address: 'RT. 09, Babulu Darat, Penajam Paser Utara, Kalimantan Timur',
  mapsUrl: 'https://maps.google.com/?q=Babulu+Darat+RT+09+Penajam+Paser+Utara'
};

// Routes
app.get('/', (req, res) => {
  res.render('index', { products, config });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📱 Kerupuk Ikan Babulu - Website siap digunakan!`);
});
