# 🌐 Personal Portfolio - Tiara Pramita Sari

Sebuah website **personal portfolio** yang dibuat menggunakan **React.js** dan **Tailwind CSS**, menampilkan profil, keterampilan, dan portofolio karya **Tiara Pramita Sari**.  
Website ini dikembangkan sebagai implementasi tugas *Front-End Development (Slicing Figma to React)* pada mata kuliah **Pengembangan Aplikasi Web**.

[Link Drive Screenshot](https://drive.google.com/drive/folders/1jsh4cAkpEf8JIao6PXKRJZOWTyJ4qbnW?usp=drive_link)
Hasil Sreenshot dari tampilan website dan mobile view. 
---

## 🧠 Deskripsi Proyek

Website ini merupakan hasil slicing dari desain Figma **Personal Profile** dengan layout modern, clean, dan responsif.  
Tampilan utama terdiri dari:

- **Navbar** – Navigasi utama dengan desain clean dan shadow lembut.  
- **Profile Card** – Latar gradient ungu-pink dengan informasi profil utama dan tombol aksi.  
- **About Section** – Menampilkan deskripsi pribadi, bidang keahlian, dan tombol “Let’s Connect”.  
- **Skills Section** – Daftar kemampuan utama menggunakan Tailwind grid layout.  
- **Portfolio Section** – Menampilkan beberapa karya dengan gambar dari folder `assets/images`.  
- **Contact Section** – Formulir dan informasi kontak untuk kolaborasi.  
- **Footer** – Informasi hak cipta.

---

## ⚙️ Tech Stack

- ⚛️ **React.js** – Library utama untuk membangun UI.  
- 🎨 **Tailwind CSS** – Framework utility-first untuk styling.  
- 💡 **JavaScript (ES6)** – Bahasa pemrograman utama.  
- 🖼️ **Figma** – Sebagai referensi desain (UI slicing).  

---

## 📂 Struktur Folder

```
src/
├── assets/
│   └── images/
│       └── profile.webp
├── components/
│   ├── Navbar.js
│   ├── ProfileCard.js
│   ├── AboutSection.js
│   ├── SkillsSection.js
│   ├── Portfolio.js
│   ├── ContactSection.js
│   └── Footer.js
├── pages/
│   └── Home.js
├── App.js
├── index.css
└── index.js
```

---

## 🚀 Cara Menjalankan Proyek

1. **Clone repository**
   ```bash
   git clone https://github.com/username/personal-portfolio-ferdi.git
   cd personal-portfolio-ferdi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm start
   ```

4. **Buka di browser**
   ```
   http://localhost:3000
   ```

---

## 🎨 Konfigurasi Tailwind CSS

File `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: "#7755FF",
        secondary: "#FF54B0",
      },
    },
  },
  plugins: [],
};
```

File `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 📸 Tampilan Halaman

| Section | Preview |
|----------|----------|
| Navbar | Clean white background with subtle shadow |
| Profile Card | Gradient background, profile image & call-to-action buttons |
| About | Personal bio, skill tags, gradient button “Let’s Connect” with icon |
| Skills | Grid-based skill cards with icons & tool descriptions |
| Portfolio | Project cards with real images from assets folder |
| Contact | Simple contact form & personal info |
| Footer | Minimal copyright section |

---

## 🧑‍🎨 Author

**Tiara Pramita Sari**  
📍 Surabaya, Jawa Timur, Indonesia  
📧 [tiarapramitasari@gmail.com](mailto:tiarapramitasari@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/tiarapramitasari/)  

---

## 🪪 License

This project is created for educational purposes under **MIT License**.  
You are free to use, modify, and distribute it with attribution.

---

## ❤️ Credits

Desain dan konsep berdasarkan mockup Figma:  
**"Personal Profile" UI Kit – Adapted and coded by Tiara Pramita Sari.**
