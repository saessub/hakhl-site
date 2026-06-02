# SULTAN DÖNER - Premium Döner Restaurant Website

🥙 **Lezzetin Altın Standardı**

Premium, ultra-lüks bir döner restoranı için tasarlanmış, Next.js 14, Tailwind CSS ve Framer Motion ile geliştirilmiş modern bir web sitesi.

## ✨ Özellikler

### 🎨 Tasarım
- **Premium Dark Theme**: Siyah (#0A0A0A), Altın (#D4AF37) ve Turuncu (#FF6B00) renk paleti
- **Sinematik Hero Bölümü**: Video arka plan ve özel buhar animasyonu
- **Responsive Design**: Tüm cihazlarda mükemmel görünüm
- **Smooth Animations**: Framer Motion ile akıcı geçişler

### 🛎️ Fonksiyonlar
- **Dinamik Menü**: Kategorilere göre filtreleme ile interaktif menü
- **Online Sipariş Sistemi**: Sepet yönetimi ve teslimat/alıp gitme seçenekleri
- **Rezervasyon Sistemi**: Tarih, saat ve kişi sayısı seçimi ile masa rezervasyonu
- **Hakkımızda Bölümü**: Restoran hikayesi ve özellikler
- **İletişim Bilgileri**: Adres, telefon, çalışma saatleri

### 🎯 Kullanıcı Deneyimi
- **Sticky Navbar**: Scroll'da değişen şeffaf/glass efektli menü
- **Hover Efektleri**: Tüm interaktif elementlerde smooth geçişler
- **Loading States**: Form gönderiminde görsel geri bildirim
- **Mobile Menu**: Responsive mobil navigasyon

## 🛠️ Teknoloji Stack

- **Framework**: Next.js 16.2.7 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Fonts**: Cormorant Garamond (Serif), Inter (Sans-serif)

## 📁 Proje Yapısı

```
premium-doner/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global stiller ve tema
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Ana sayfa
│   └── components/
│       ├── Navbar.tsx           # Navigasyon bar
│       ├── Hero.tsx             # Hero bölümü
│       ├── SteamEffect.tsx      # Buhar animasyonu
│       ├── MenuSection.tsx      # Menü bölümü
│       ├── CartDrawer.tsx       # Sepet çekmecesi
│       ├── ReservationSection.tsx # Rezervasyon formu
│       ├── AboutSection.tsx     # Hakkımızda bölümü
│       └── Footer.tsx           # Footer
├── public/                      # Statik dosyalar
└── package.json
```

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Kurulum

1. **Bağımlılıkları yükle:**
```bash
npm install
```

2. **Development server'ı başlat:**
```bash
npm run dev
```

3. **Tarayıcıda aç:**
```
http://localhost:3000
```

### Build (Production)

```bash
npm run build
npm start
```

## 🌐 Deployment

### Vercel (Önerilen)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Build çıktısını netlify drop ile deploy et
```

### Manuel Deployment
1. `npm run build` ile production build al
2. `.next` klasörünü ve `public` klasörünü sunucuya yükle
3. Node.js ile `npm start` komutunu çalıştır

## 🎨 Özelleştirme

### Renkleri Değiştirme
`src/app/globals.css` dosyasındaki CSS değişkenlerini güncelleyin:

```css
:root {
  --background: #0A0A0A;
  --gold: #D4AF37;
  --orange: #FF6B00;
  /* ... */
}
```

### Menü Öğelerini Güncelleme
`src/components/MenuSection.tsx` dosyasındaki `menuItems` array'ini düzenleyin.

### Video Arka Plan
`src/components/Hero.tsx` dosyasında video elementini aktif edin:

```tsx
<video autoPlay loop muted playsInline className="w-full h-full object-cover">
  <source src="/hero-video.mp4" type="video/mp4" />
</video>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔧 Geliştirme İpuçları

### Yeni Bölüm Ekleme
1. `src/components/` altında yeni bir component oluştur
2. Component'i `src/app/page.tsx`'te import et ve kullan
3. Gerekirse yeni bir section ID ekle (örn: `#gallery`)

### Animasyon Ekleme
Framer Motion'ın `motion` component'lerini kullanarak smooth animasyonlar ekle:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  {/* İçerik */}
</motion.div>
```

## 📞 İletişim

- **Telefon**: +90 212 123 45 67
- **Email**: info@sultandoner.com
- **Adres**: Nişantaşı, Valikonağı Cad. No:123, 34360 İstanbul

## 📄 Lisans

Bu proje özel bir restoran için geliştirilmiştir. Tüm hakları saklıdır.

---

**SULTAN DÖNER** - Geleneksel lezzetleri modern sunumla buluşturan eşsiz bir gastronomi deneyimi. 🥙✨