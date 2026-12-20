"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useLang } from "./LangContext";

type Tab = "work" | "client" | "personal";

type Project = {
  number: string;
  title: string;
  image: string;
  demoUrl: string;
  description: { EN: string; ID: string };
  tech: string[];
  features: { EN: string; ID: string }[];
};

const projects: Project[] = [
  {
    number: "01",
    title: "StockFlow Commerce",
    image: "/projects/project-01.png",
    demoUrl: "#",
    description: {
      EN: "A full-featured E-Commerce platform with product catalog, shopping cart, Midtrans payment integration, admin dashboard, and real-time inventory tracking.",
      ID: "Platform E-Commerce lengkap dengan katalog produk, keranjang belanja, integrasi pembayaran Midtrans, dashboard admin, dan pelacakan inventaris real-time.",
    },
    tech: ["Laravel", "MySQL", "Tailwind"],
    features: [
      { EN: "Product catalog", ID: "Katalog produk" },
      { EN: "Cart system", ID: "Sistem keranjang" },
      { EN: "Midtrans payment", ID: "Pembayaran Midtrans" },
      { EN: "Admin dashboard", ID: "Dashboard admin" },
      { EN: "Inventory tracking", ID: "Pelacakan inventaris" },
    ],
  },
  {
    number: "02",
    title:
      "Warehouse Monitoring System — Inventory, Stock Management & Analytics Platform",
    image: "/projects/project-14.png",
    demoUrl: "#",
    description: {
      EN: " A comprehensive full-stack warehouse management web application for real-time inventory tracking, stock movement management, demand forecasting, and automated reporting. Features include barcode/QR scanning, role-based dashboards with drag-and-drop widgets, automated email alerts for low stock and approval requests, data backup & restore, and AI-powered stockout predictions. Built with a dual-stack Laravel + React architecture for a modern, responsive, and scalable solution.",
      ID: "Aplikasi web manajemen gudang full-stack yang komprehensif untuk pelacakan inventaris real-time, manajemen pergerakan stok, peramalan permintaan, dan pelaporan otomatis. Fitur termasuk pemindaian barcode/QR, dashboard berbasis peran dengan widget drag-and-drop, email otomatis untuk peringatan stok rendah dan permintaan persetujuan, backup & restore data, serta prediksi stockout berbasis AI. Dibangun dengan arsitektur dual-stack Laravel + React untuk solusi modern, responsif, dan skalabel.",
    },
    tech: [
      "Laravel 12",
      "PHP 8.2",
      "React 18",
      "Vite 6",
      "Tailwind CSS 3",
      "Laravel sanctum",
      "Laravel Mail",
      "Laravel Reverb",
      "Laravel Storage",
      "REST API",
      "MySQL",
      "Git",
    ],
    features: [
      {
        EN: "Dashboard — Customizable drag-and-drop widgets, role-specific defaults (admin/manager/staff)",
        ID: "Dashboard — Widget drag-and-drop yang dapat disesuaikan, default spesifik peran (admin/manager/staff)",
      },
      {
        EN: "Inventory Management — Full CRUD, categories, locations, suppliers, barcode/QR generation & scanning",
        ID: "Manajemen Inventaris — CRUD lengkap, kategori, lokasi, pemasok, generasi & pemindaian barcode/QR",
      },
      {
        EN: "Stock Movements — In/out/transfer with approval workflow",
        ID: "Pergerakan Stok — In/out/transfer dengan alur kerja persetujuan",
      },
      {
        EN: "Demand Forecasting — AI-powered stockout predictions with confidence intervals",
        ID: "Peramalan Permintaan — Prediksi kehabisan stok berbasis AI dengan interval kepercayaan",
      },
      {
        EN: "Email Notifications — Low stock alerts, approval requests, daily/weekly summary reports",
        ID: "Notifikasi Email — Peringatan stok rendah, permintaan persetujuan, laporan ringkasan harian/mingguan",
      },
      {
        EN: "Data Backup — One-click full backup (DB + storage as ZIP), scheduled daily backups",
        ID: "Backup Data — Backup lengkap dengan satu klik (DB + storage sebagai ZIP), backup harian yang dijadwalkan",
      },
      {
        EN: "Role-Based Access — Admin, Manager, Staff with granular permissions",
        ID: "Akses Berbasis Peran — Admin, Manager, Staff dengan izin granular",
      },
      {
        EN: "Dark Mode — Full theme support with Tailwind class-based switching",
        ID: "Mode Gelap — Dukungan tema lengkap dengan pergantian berbasis kelas Tailwind",
      },
      {
        EN: "Responsive — Mobile-first design, works on all screen sizes",
        ID: "Responsif — Desain berbasis mobile, bekerja di semua ukuran layar",
      },
    ],
  },
  {
    number: "03",
    title: "Smart Resource Optimizer",
    image: "/projects/project-07.png",
    demoUrl: "#",
    description: {
      EN: "A web-based platform that connects restaurants/businesses with surplus food to communities in need. This application facilitates efficient food sharing through a real-time claim and verification system.",
      ID: "Platform berbasis web yang menghubungkan restoran/bisnis dengan kelebihan makanan kepada komunitas yang membutuhkan. Aplikasi ini memfasilitasi pembagian makanan yang efisien melalui sistem klaim dan verifikasi real-time.",
    },
    tech: [
      "Laravel 11",
      "Laravel Reverb",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MySQL",
      "React leaflet",
      "Vite",
    ],
    features: [
      { EN: "Manajemen user", ID: "Manajemen user" },
      { EN: "Food posting", ID: "Posting makanan" },
      { EN: "Food claiming", ID: "Klaim makanan" },
      { EN: "Real-time updates", ID: "Pembaruan real-time" },
      { EN: "Geolocation", ID: "Geolokasi" },
      { EN: "Admin dashboard", ID: "Dashboard admin" },
    ],
  },

  {
    number: "04",
    title: "TokoQ - UMKM E-Commerce Platform",
    image: "/projects/project-08.png",
    demoUrl: "#",
    description: {
      EN: "TokoQ-UMKM is an e-commerce and digital store management platform specifically designed for MSMEs (Micro, Small, and Medium Enterprises) in Indonesia.",
      ID: "TokoQ-UMKM adalah platform e-commerce dan manajemen toko digital yang dirancang khusus untuk UMKM (Usaha Mikro, Kecil, dan Menengah) di Indonesia.",
    },
    tech: ["Laravel", "Vite ", "Tailwind CSS", "Vanilla JavaScript/ES Modules"],
    features: [
      { EN: "Barcode scanning", ID: "Pemindaian barcode" },
      { EN: "Multi warehouse", ID: "Multi gudang" },
      { EN: "Stock alerts", ID: "Peringatan stok" },
      { EN: "REST API", ID: "REST API" },
    ],
  },

  {
    number: "05",
    title: "KlinikQ - Clinic Management System",
    image: "/projects/project-09.png",
    demoUrl: "#",
    description: {
      EN: "A complete clinic management application that allows clinic staff to manage patients, doctors, schedules, appointments, medical records, prescriptions, payments, and public content (articles/news). This system is built for internal clinic use with a Blade-based interface, structured API for integration, as well as notification and reporting functions.",
      ID: "Aplikasi manajemen klinik lengkap yang memungkinkan staf klinik mengelola pasien, dokter, jadwal, janji temu, rekam medis, resep, pembayaran, dan konten publik (artikel/berita). Sistem ini dibangun untuk penggunaan internal klinik dengan berbasis Blade, API terstruktur untuk integrasi, serta fungsi notifikasi dan pelaporan.",
    },
    tech: ["Laravel 12", "PHP 8.2", "Vite", "Tailwind CSS 4", "MySQL", "Git"],
    features: [
      {
        EN: "Patient Management: Patient CRUD, integrated medical records, visit history.",
        ID: "Manajemen Pasien: CRUD pasien, rekam medis terintegrasi, riwayat kunjungan.",
      },
      {
        EN: "Doctor & Service Management: Doctor profiles, specializations, service/fee configurations.",
        ID: "Manajemen Dokter & Layanan: Profil dokter, spesialisasi, konfigurasi layanan/biaya.",
      },
      {
        EN: "Scheduling and Appointments: Doctor's schedule calendar, patient appointment booking, status (confirmed/cancelled).",
        ID: "Penjadwalan dan Janji Temu: Kalender jadwal dokter, pemesanan janji temu pasien, status (dikonfirmasi/dibatalkan).",
      },
      {
        EN: "Medical Record & Prescription Form: Recording diagnosis, examination results, printing/generating prescriptions.",
        ID: "Rekam Medis & Formulir Resep: Pencatatan diagnosis, hasil pemeriksaan, pencetakan/pembuatan resep.",
      },
      {
        EN: "Notifications: In-app notifications for appointment confirmations and reminders, as well as a notification system for staff.",
        ID: "Notifikasi: Notifikasi dalam aplikasi untuk konfirmasi dan pengingat janji temu, serta sistem notifikasi untuk staf.",
      },
      {
        EN: "Content Management: Article/news module for publishing health information.",
        ID: "Manajemen Konten: Modul artikel/berita untuk menerbitkan informasi kesehatan.",
      },
      {
        EN: "Authentication & Authorization: Login, role/permission management (admin, receptionist, doctor).",
        ID: "Autentikasi & Otorisasi: Login, manajemen role/izin (admin, resepsionis, dokter).",
      },
    ],
  },

  {
    number: "06",
    title: "Faste Coffee Shop Landing Page",
    image: "/projects/project-06.png",
    demoUrl: "https://faste-coffe.vercel.app/",
    description: {
      EN: "A modern landing page for Faste Coffee Shop focused on brand storytelling, smooth scrolling interactions, and a polished mobile-first browsing experience.",
      ID: "Landing page modern untuk Faste Coffee Shop yang berfokus pada penceritaan merek, interaksi scroll yang halus, dan pengalaman browsing mobile-first yang elegan.",
    },
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lenis"],
    features: [
      { EN: "Brand storytelling", ID: "Penceritaan merek" },
      { EN: "Smooth scrolling", ID: "Scroll halus" },
      { EN: "Responsive layout", ID: "Tata letak responsif" },
      { EN: "Interactive sections", ID: "Bagian interaktif" },
    ],
  },

  {
    number: "07",
    title: "replacement practicum payment based on QRIS (POLINELA)",
    image: "/projects/project-04.png",
    demoUrl: "#",
    description: {
      EN: "Development of a substitute practicum payment application using QRIS for the Information Technology Department of Lampung State Polytechnic.",
      ID: "Pengembangan aplikasi pembayaran pengganti praktikum berbasis QRIS untuk Jurusan Teknologi Informasi Politeknik Negeri Lampung.",
    },
    tech: ["CodeIgniter", "PHP", "MySQL", "Bootstrap"],
    features: [
      { EN: "QRIS payment flow", ID: "Alur pembayaran QRIS" },
      { EN: "Practicum billing", ID: "Penagihan praktikum" },
      { EN: "Payment verification", ID: "Verifikasi pembayaran" },
      { EN: "Admin management", ID: "Manajemen admin" },
    ],
  },
  {
    number: "08",
    title: "Interactive Landing Page Home",
    image: "/projects/project-11.png",
    demoUrl: "https://landingpage-home.vercel.app/",
    description: {
      EN: "Implementation of a customer support chat system with queue management, AI chatbot automation, real-time live chat, analytics dashboard, and WhatsApp integration.",
      ID: "Porto Homes adalah landing page properti modern untuk mempromosikan penjualan atau penyewaan rumah. Menonjolkan hero visual, galeri properti, tur interaktif, dan lead capture untuk calon pembeli/penyewa dengan pengalaman performa tinggi dan navigasi mulus.",
    },
    tech: [
      "Next.js",
      "Tailwind CSS",
      "Post CSS",
      "TypeScript",
      " custom sequence/scroll components",
    ],
    features: [
      {
        EN: "Hero section with interactive call-to-action (view properties/contact)",
        ID: "Hero interaktif dengan call-to-action (lihat properti / hubungi)",
      },
      {
        EN: "Property gallery with lightbox view",
        ID: "Galeri properti responsif (foto, lightbox)",
      },
      {
        EN: "Property showcase with interactive features (e.g., 360° view, floor plans)",
        ID: "Sequence/timeline showcase unit (fitur unggulan, harga, spesifikasi)",
      },
      {
        EN: "Virtual tour / embedded video or 3D viewer",
        ID: "Virtual tour / embedded video atau 3D viewer",
      },
      {
        EN: "Lead capture form with validation and submission handling",
        ID: "Preloader & smooth scroll untuk pengalaman halus",
      },
      {
        EN: "Performance optimizations for fast loading and smooth interactions",
        ID: "Fullscreen menu navigasi untuk sections properti",
      },
      {
        EN: "Magnetic CTA and progress indicator on scroll sequence",
        ID: "Magnetic CTA dan progress indicator pada scroll sequence",
      },
    ],
  },
  {
    number: "09",
    title: "Customer Support Chat System",
    image: "/images/chat.png",
    demoUrl: "#",
    description: {
      EN: "Implementation of a customer support chat system with queue management, AI chatbot automation, real-time live chat, analytics dashboard, and WhatsApp integration.",
      ID: "Implementasi sistem chat dukungan pelanggan dengan manajemen antrian, otomasi chatbot AI, live chat real-time, dashboard analitik, dan integrasi WhatsApp.",
    },
    tech: [
      "Laravel 12",
      "PHP 8.2",
      "Tailwind CSS 4",
      "Alpine.js",
      "Laravel Reverb",
      "MySQL",
      "Gemini API",
    ],
    features: [
      { EN: "Queue management", ID: "Manajemen antrian" },
      { EN: "AI chatbot", ID: "Chatbot AI" },
      { EN: "WhatsApp integration", ID: "Integrasi WhatsApp" },
      { EN: "Realtime live chat", ID: "Live chat real-time" },
      { EN: "Analytics dashboard", ID: "Dashboard analitik" },
    ],
  },
  {
    number: "10",
    title: "Undangan Digital",
    image: "/projects/project-13.png",
    demoUrl: "https://undangan-pernikahan-orx5.vercel.app/",
    description: {
      EN: "An interactive digital wedding invitation that provides a scrollytelling experience: showcasing the couple's story, photo gallery, event schedule, location map, RSVP, and digital guestbook. Designed responsively for access via mobile and desktop, with smooth animations and a preloader.",
      ID: "Aplikasi undangan pernikahan digital interaktif yang menghadirkan pengalaman scrollytelling: memperlihatkan kisah pasangan, galeri foto, jadwal acara, peta lokasi, RSVP, dan buku tamu digital. Dirancang responsif untuk diakses lewat ponsel dan desktop, dengan animasi halus, preloader",
    },
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Next.js",
      "SequenceScroll",
      "Framer Motion",
    ],
    features: [
      {
        EN: "Preloader animation and brief Save The Date.",
        ID: "Preloader animasi dan Save The Date singkat.",
      },
      {
        EN: "Couple's story timeline with photos and text",
        ID: "Foto besar dengan nama, tanggal, dan kutipan singkat.",
      },
      {
        EN: "Event schedule with time, location, and description",
        ID: " Timeline scrollytelling yang menceritakan perjalanan pasangan.",
      },
      { EN: "Count down day", ID: "Hitungan mundur menuju hari H." },
      {
        EN: "Photo gallery with lightbox view",
        ID: "Grid + lightbox untuk melihat foto, optimasi lazy-loading.",
      },
      {
        EN: "Event details with location, time, dress code, and interactive map (Google Maps embed)",
        ID: "Lokasi, waktu, dresscode, dan peta interaktif (Google Maps embed)",
      },
      {
        EN: "RSVP form with guest name, attendance confirmation, and message",
        ID: "Kolom untuk meninggalkan pesan/ucapan yang tersimpan (atau dikirim via email/DB).",
      },
      {
        EN: "Digital guestbook showing messages from guests with name and attendance status",
        ID: "Background music yang bisa dipause/play oleh pengunjung.",
      },
      {
        EN: "Responsive design with smooth scroll animations and a romantic color scheme",
        ID: "Keyboard navigation, teks alternatif gambar, dan layout responsif.",
      },
      {
        EN: "Color/typography easily customizable for each couple.",
        ID: "Warna/typography mudah dikustom untuk setiap pasangan.",
      },
    ],
  },
  {
    number: "11",
    title: "Qbox - Photobox Pixel",
    image: "/projects/project-12.png",
    demoUrl: "https://photobox-lime.vercel.app/",
    description: {
      EN: "PhotoBox is a simple website for creating and managing creative photos with a modern and user-friendly style. Users can choose templates, add filters, and download the resulting photos directly from the browser.",
      ID: "PhotoBox adalah website sederhana untuk membuat dan mengelola foto kreatif dengan gaya modern dan mudah digunakan. Pengguna dapat memilih template, menambahkan filter, serta mengunduh hasil foto langsung dari browser.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        EN: "Photo template options or basic layout",
        ID: "Pilihan template foto atau layout dasar",
      },
      {
        EN: "Visual effects and filters for photos",
        ID: "Efek dan filter visual untuk foto",
      },
      {
        EN: "Live preview before download",
        ID: "Preview langsung sebelum unduh",
      },
      {
        EN: "Download button for result photos",
        ID: "Tombol unduh hasil foto",
      },
      {
        EN: "Responsive for desktop and mobile views",
        ID: "Responsif untuk tampilan desktop dan mobile",
      },
    ],
  },
];

// Proyek freelance: dibuat atas pesanan klien yang membayar.
const clientProjects: Project[] = [
  {
    number: "C01",
    title: "AgroSawit — Brand Website & Warehouse Monitoring Dashboard",
    image: "/projects/client-agrosawit.png",
    demoUrl: "#",
    description: {
      EN: "Brand website for AGROSAWIT NPK 12-6-32 water-soluble fertilizer, paired with an internal dashboard that monitors stock, sales, deposits, and targets across six fertilizer warehouses. Each role (head office, auditor/finance, warehouse manager) sees only what it needs.",
      ID: "Website branding pupuk larut air AGROSAWIT NPK 12-6-32, dilengkapi dashboard internal untuk memantau stok, penjualan, setoran, dan target di enam gudang pupuk. Setiap peran (manajemen pusat, auditor/finance, pengelola gudang) hanya melihat yang ia butuhkan.",
    },
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma",
      "MySQL / MariaDB",
      "Zod",
      "Recharts",
    ],
    features: [
      {
        EN: "Editorial landing page with product specs, dosage guide, partnership form, and FAQ",
        ID: "Landing page editorial dengan spesifikasi produk, panduan dosis, form kemitraan, dan FAQ",
      },
      {
        EN: "Stock & batch tracking with full movement log per warehouse",
        ID: "Pelacakan stok & batch dengan log mutasi lengkap per gudang",
      },
      {
        EN: "Stock opname, deposits with transfer proof, and verification",
        ID: "Stock opname, setoran dengan bukti transfer, dan verifikasi",
      },
      {
        EN: "Monthly targets, tiered penalties, and warehouse KPI ranking",
        ID: "Target bulanan, penalti berjenjang, dan peringkat KPI gudang",
      },
      {
        EN: "Role-based access with JWT session in httpOnly cookie",
        ID: "Hak akses berbasis peran dengan sesi JWT di cookie httpOnly",
      },
      {
        EN: "CSV export that follows the active filters, light/dark theme",
        ID: "Ekspor CSV sesuai filter aktif, tema terang/gelap",
      },
    ],
  },
  {
    number: "C02",
    title: "DPO Finance — Invoice, Receipt & Expense Management",
    image: "/projects/client-dpo-finance.png",
    demoUrl: "#",
    description: {
      EN: "Finance app for creating invoices and receipts in the company's official format, with automatic numbering and print / save to PDF straight from the browser. Purchase receipts are photographed and read by AI, then go straight into the monthly expense recap.",
      ID: "Aplikasi keuangan untuk membuat invoice dan kuitansi dengan format resmi perusahaan, nomor otomatis, serta cetak / simpan PDF langsung dari browser. Foto struk pembelian dibaca AI lalu langsung masuk ke rekap pengeluaran bulanan.",
    },
    tech: [
      "React 19",
      "Vite",
      "TypeScript",
      "Express 5",
      "MySQL / MariaDB",
      "Zod",
      "PDFKit",
      "Groq AI",
    ],
    features: [
      {
        EN: "Invoices & receipts with automatic numbering (001/F/INV/XII/2026)",
        ID: "Invoice & kuitansi dengan nomor otomatis (001/F/INV/XII/2026)",
      },
      {
        EN: "Print on company letterhead, signature, and stamp",
        ID: "Cetak dengan kop surat, tanda tangan, dan stempel perusahaan",
      },
      {
        EN: "Receipt photo scanning with AI vision, flagged for review",
        ID: "Scan foto struk dengan AI vision, ditandai \"Perlu dicek\"",
      },
      {
        EN: "Yearly dashboard: billed, paid, outstanding, and cash received",
        ID: "Dashboard tahunan: total tagihan, dibayar, sisa, dan uang diterima",
      },
      {
        EN: "Custom roles with per-menu permissions",
        ID: "Peran kustom dengan izin per menu",
      },
      {
        EN: "Activity history, 30-day trash, and database backup",
        ID: "Riwayat aktivitas, tempat sampah 30 hari, dan backup database",
      },
      {
        EN: "Excel and PDF export per month or per year",
        ID: "Ekspor Excel dan PDF per bulan atau per tahun",
      },
    ],
  },
  {
    number: "C03",
    title: "Anemia Care — Informasi Kesehatan untuk Ibu Hamil",
    image: "/projects/project-10.png",
    demoUrl: "#",
    description: {
      EN: "An educational site that provides a complete explanation about anemia in pregnant women, from causes, symptoms, complications, prevention, to ways to overcome it for the health of the mother and fetus.",
      ID: "Situs edukasi yang memberikan penjelasan lengkap tentang anemia pada ibu hamil, mulai dari penyebab, gejala, komplikasi, pencegahan, hingga cara mengatasinya demi kesehatan ibu dan janin.",
    },
    tech: ["HTML", "CSS", "Bootstrap", "Font Awesome", "PHP", "MySQL"],
    features: [
      {
        EN: "Homepage with a hero section and a summary of anemia information",
        ID: "Halaman beranda dengan hero section dan ringkasan informasi anemia",
      },
      {
        EN: "Responsive navigation for quick access to main topics",
        ID: "Navigasi responsif untuk akses cepat ke topik utama",
      },
      {
        EN: "Structured educational content: causes, symptoms, complications, prevention, and ways to overcome",
        ID: "Konten edukasi terstruktur: penyebab, tanda & gejala, komplikasi, pencegahan, dan cara mengatasi",
      },
      {
        EN: "Interactive navigation cards for easy exploration of topics",
        ID: "Kartu navigasi interaktif untuk memudahkan pengguna menjelajah topik",
      },
      {
        EN: "Important information section with health explanations and quick facts",
        ID: "Seksi informasi penting dengan penjelasan kesehatan dan fakta singkat",
      },
      {
        EN: "Mobile-friendly design with modern layout and clean visuals",
        ID: "Desain mobile-friendly dengan layout modern dan visual bersih",
      },
    ],
  },
  {
    number: "C04",
    title: "School Management System (SDN 21 Tulang Bawang Udik)",
    image: "/projects/project-02.png",
    demoUrl: "#",
    description: {
      EN: "Comprehensive school management solution handling student enrollment, attendance tracking, academic records, and a dedicated parent portal.",
      ID: "Solusi manajemen sekolah komprehensif yang menangani pendaftaran siswa, pelacakan kehadiran, catatan akademik, dan portal orang tua khusus.",
    },
    tech: ["CodeIgniter", "PHP", "MySQL", "Bootstrap"],
    features: [
      { EN: "Student system", ID: "Sistem siswa" },
      { EN: "Attendance", ID: "Kehadiran" },
      { EN: "Academic records", ID: "Catatan akademik" },
      { EN: "Parent portal", ID: "Portal orang tua" },
    ],
  },

];

const workProjects: Project[] = [
  {
    number: "W01",
    title: "BEST CSO — Customer Service & Operational Platform",
    image: "/images/cso.png",
    demoUrl: "#",
    description: {
      EN: "Enterprise operational & customer service portal for BEST CORPORATION SYARIAH. Manages partner handlings, power of attorney (surat kuasa), guest book check-ins, branch QR validations, interactive chatbot flows, and COA cash management mapping.",
      ID: "Portal operasional & customer service enterprise untuk BEST CORPORATION SYARIAH. Mengelola penanganan mitra, surat kuasa, buku tamu, validasi QR cabang, alur chatbot interaktif, serta pemetaan kas dan COA operasional.",
    },
    tech: ["Laravel 12", "PHP 8.2", "MySQL", "REST API", "AdminLTE", "Tailwind CSS"],
    features: [
      { EN: "Partner Handling & Power of Attorney (Surat Kuasa)", ID: "Penanganan Mitra & Alur Surat Kuasa" },
      { EN: "Branch QR Code Check-in & Guest Book System", ID: "Validasi QR Code Cabang & Buku Tamu Digital" },
      { EN: "Interactive Chatbot Flow Configuration", ID: "Konfigurasi Alur Chatbot Interaktif" },
      { EN: "COA Mapping & Cash CSO Reconciliation", ID: "Pemetaan COA & Rekonsiliasi Kas CSO" },
      { EN: "Granular Role-based Access Control", ID: "Hak Akses Pengguna Berbasis Peran" },
    ],
  },
  {
    number: "W02",
    title: "Best Arsip — Archive Vault & Document Management",
    image: "/images/arsip.png",
    demoUrl: "#",
    description: {
      EN: "Physical & digital document vault management system. Features visual hierarchy diagrams of archive cabinets and vault boxes, certificate and vehicle ownership (BPKB) tracking, local document migration tools, and rapid multi-filter live search.",
      ID: "Sistem manajemen arsip dokumen fisik dan digital terpusat. Dilengkapi diagram hierarki visual lemari & vault box, pelacakan sertifikat dan BPKB, migrasi dokumen lokal, serta pencarian instan dengan multi-filter terintegrasi.",
    },
    tech: ["Laravel 12", "PHP 8.2", "MySQL", "Bootstrap", "REST API", "Local File Storage"],
    features: [
      { EN: "Visual Cabinet & Vault Box Hierarchy Diagram", ID: "Diagram Visual Hierarki Lemari & Vault Box" },
      { EN: "Certificate & Vehicle Ownership (BPKB) Archiving", ID: "Pengarsipan Sertifikat & Dokumen Legal BPKB" },
      { EN: "Instant Live Search & Multi-Filter Query Engine", ID: "Live Search Instan & Mesin Multi-Filter" },
      { EN: "Automated Expiration Date & Document Alerts", ID: "Pelacakan Masa Berlaku & Notifikasi Otomatis" },
      { EN: "Import & Migration Tools from Legacy Archives", ID: "Alat Impor & Migrasi dari Sistem Arsip Lama" },
    ],
  },
  {
    number: "W03",
    title: "Best Finance — Financial Operations & Serial Reconciliation",
    image: "/images/finance.png",
    demoUrl: "#",
    description: {
      EN: "Internal financial management and transaction processing engine. Handles serial code exchanges and recaps, routine departmental expense allocations, supervisor petty cash tracking, bank mutation syncing, and bonus disbursements.",
      ID: "Sistem operasi keuangan internal dan pemrosesan transaksi. Mengelola penukaran dan rekapan serial produk, alokasi biaya rutin departemen, kas kecil (petty cash) supervisor, rekonsiliasi mutasi bank, dan pencairan bonus.",
    },
    tech: ["Laravel 12", "PHP 8.2", "MySQL", "REST API", "Payment Integration", "Storage"],
    features: [
      { EN: "Serial Number Exchange & Recap Tracking", ID: "Pelacakan & Rekapan Penukaran Serial Produk" },
      { EN: "Departmental Routine Expense Approvals", ID: "Pengajuan & Persetujuan Biaya Rutin Departemen" },
      { EN: "Petty Cash SPV & Transaction Ledger", ID: "Pencatatan Petty Cash SPV & Buku Kas" },
      { EN: "Bank Mutation Sync & Multi-Account Transfers", ID: "Sinkronisasi Mutasi Bank & Transfer Rekening" },
      { EN: "Audit Trails & Account Balance Logging", ID: "Audit Trail & Pencatatan Log Saldo Akun" },
    ],
  },
  {
    number: "W04",
    title: "Best Warehouse — Inventory Management & Supply Chain Platform",
    image: "/images/warehouse.png",
    demoUrl: "#",
    description: {
      EN: "Enterprise warehouse & supply chain management system for BEST CORPORATION SYARIAH. Manages multi-warehouse inventory, goods receipt (QC & box numbering), internal requests, product outbounds, stock transfers, barcode & serial tracking, and stockist transactions.",
      ID: "Sistem manajemen pergudangan & rantai pasok enterprise untuk BEST CORPORATION SYARIAH. Mengelola inventaris multi-gudang, penerimaan barang (QC & penomoran box), permintaan barang, pengeluaran stok, transfer antar-gudang, pelacakan barcode & serial, serta transaksi stokis.",
    },
    tech: ["Laravel 12", "PHP 8.2", "MySQL", "REST API", "Barcode / QR", "DomPDF / FPDF"],
    features: [
      { EN: "Multi-Warehouse Stock Management & Stocktaking (SO)", ID: "Manajemen Stok Multi-Gudang & Stock Opname (SO)" },
      { EN: "Goods Receipt with QC Inspection & Box Numbering", ID: "Penerimaan Barang dengan Inspeksi QC & Nomor Box" },
      { EN: "Product Outbound & Inter-Warehouse Transfers", ID: "Pengeluaran Barang & Transfer Antar-Gudang" },
      { EN: "Barcode Scanning & Serial Tracking Integration", ID: "Integrasi Pemindaian Barcode & Pelacakan Serial" },
      { EN: "Stockist Transactions & CPM Operational Flow", ID: "Transaksi Stokis & Alur Operasional CPM" },
    ],
  },
  {
    number: "W05",
    title: "Sekretariat — Enterprise Document & Digital E-Signature",
    image: "/images/sekretariat.png",
    demoUrl: "#",
    description: {
      EN: "Corporate secretarial and administration system. Integrates digital signatures (E-Sign) for official company documents, seminar attendee verification, consignment workflows, vendor submissions, and asset maintenance scheduling.",
      ID: "Sistem kesekretariatan dan administrasi korporat. Mengintegrasikan tanda tangan digital (E-Sign) untuk dokumen resmi perusahaan, verifikasi absensi seminar, alur konsinyasi, pengajuan vendor, dan jadwal pemeliharaan aset.",
    },
    tech: ["Laravel", "PHP", "MySQL", "FPDF / Digital Signature", "AdminLTE", "REST API"],
    features: [
      { EN: "Digital Document E-Signature & Verification", ID: "Tanda Tangan Digital (E-Sign) & Verifikasi Dokumen" },
      { EN: "Official Letter Drafting & PDF Watermarking", ID: "Penyusunan Surat Resmi & Watermark PDF" },
      { EN: "Consignment & Vendor Submission Workflows", ID: "Alur Konsinyasi & Pengajuan Mitra Vendor" },
      { EN: "Corporate Asset Maintenance Scheduling", ID: "Penjadwalan Pemeliharaan Inventaris & Aset" },
      { EN: "Event & Seminar Attendance Verification", ID: "Verifikasi Presensi & Sertifikasi Seminar" },
    ],
  },
  {
    number: "W06",
    title: "DKP — Divisi Komunikasi dan Pemasaran",
    image: "/images/dkp.png",
    demoUrl: "#",
    description: {
      EN: "Internal communication, marketing administration, and campaign management portal for BEST CORPORATION. Streamlines marketing workflows, divisional coordination, promotional assets, and internal reporting.",
      ID: "Portal komunikasi internal, administrasi pemasaran, dan manajemen kampanye untuk BEST CORPORATION. Memfasilitasi alur kerja pemasaran, koordinasi divisi, aset promosi, dan pelaporan operasional internal.",
    },
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "REST API"],
    features: [
      { EN: "Division Communications & Task Management", ID: "Manajemen Tugas & Komunikasi Divisi" },
      { EN: "Marketing Campaign Tracking & Assets", ID: "Pelacakan Kampanye & Aset Pemasaran" },
      { EN: "Internal Divisional Reporting & Analytics", ID: "Pelaporan & Analitik Internal Divisi" },
      { EN: "Secure Role-Based Authentication System", ID: "Autentikasi Aman Berbasis Peran Pengguna" },
    ],
  },
];

function ProjectModal({
  project,
  onClose,
  labels,
  lang,
}: {
  project: Project;
  onClose: () => void;
  labels: { demo: string; techStack: string; keyFeatures: string };
  lang: "EN" | "ID";
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 md:pt-24 pb-8 px-4 md:px-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111] border border-white/10"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>

        {/* Project image */}
        <div className="relative w-full aspect-video overflow-hidden rounded-t-2xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-white/30">
                {project.number}
              </span>
              <h3 className="mt-1 text-2xl md:text-3xl font-semibold text-white">
                {project.title}
              </h3>
            </div>
            <a
              href={project.demoUrl}
              target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
              rel={
                project.demoUrl.startsWith("http")
                  ? "noreferrer noopener"
                  : undefined
              }
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-widest text-white/70 hover:border-white/20 hover:bg-white/10 hover:text-white transition-all"
            >
              {labels.demo}
              <ArrowUpRight size={12} />
            </a>
          </div>

          <p className="mt-4 text-base text-white/60 leading-relaxed">
            {project.description[lang]}
          </p>

          {/* Tech stack */}
          <div className="mt-6">
            <h4 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">
              {labels.techStack}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mt-6">
            <h4 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">
              {labels.keyFeatures}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((feature) => (
                <li
                  key={feature[lang]}
                  className="flex items-center gap-2 text-sm text-white/60"
                >
                  <ArrowUpRight
                    size={12}
                    className="text-white/30 flex-shrink-0"
                  />
                  {feature[lang]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const PER_PAGE = 6;
const MOBILE_INITIAL_COUNT = 3;

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [activeTab, setActiveTab] = useState<Tab>("work");
  const [selected, setSelected] = useState<Project | null>(null);
  const [page, setPage] = useState(0);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const { lang } = useLang();

  const labels = {
    EN: {
      section: "06 / Projects",
      heading: "Featured Work",
      headingWork: "Professional Work",
      tabPersonal: "Personal Projects",
      tabWork: "Work & Maintained Systems",
      headingClient: "Freelance Work",
      tabClient: "Client Projects",
      clientBadge: "Client",
      viewDetails: "View Details",
      demo: "Demo",
      techStack: "Tech Stack",
      keyFeatures: "Key Features",
      showAll: "View All Projects",
      showLess: "Show Less",
      workBadge: "Built & Maintained for BEST CORP",
    },
    ID: {
      section: "06 / Proyek",
      heading: "Karya Unggulan",
      headingWork: "Karya Profesional",
      tabPersonal: "Proyek Personal",
      tabWork: "Sistem Kerja & Pemeliharaan",
      headingClient: "Proyek Freelance",
      tabClient: "Proyek Klien",
      clientBadge: "Klien",
      viewDetails: "Lihat Detail",
      demo: "Demo",
      techStack: "Teknologi",
      keyFeatures: "Fitur Utama",
      showAll: "Lihat Semua Proyek",
      showLess: "Tampilkan Lebih Sedikit",
      workBadge: "Dibangun & Dipelihara untuk BEST CORP",
    },
  };
  const lx = labels[lang];

  const lists: Record<Tab, Project[]> = {
    work: workProjects,
    client: clientProjects,
    personal: projects,
  };
  const currentList = lists[activeTab];
  const totalPages = Math.ceil(currentList.length / PER_PAGE);
  const paginated = currentList.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const mobileProjects = showAllMobile
    ? currentList
    : currentList.slice(0, MOBILE_INITIAL_COUNT);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setPage(0);
    setShowAllMobile(false);
  };

  return (
    <section
      ref={ref}
      id="projects"
      className="relative py-24 md:py-48 px-6 md:px-12 lg:px-24 bg-[#050505]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-sm font-mono text-white/40 tracking-widest uppercase">
              {lx.section}
            </span>
            <motion.h2
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
              className="mt-4 text-3xl md:text-5xl font-semibold text-white"
            >
              {activeTab === "work"
                ? lx.headingWork
                : activeTab === "client"
                  ? lx.headingClient
                  : lx.heading}
            </motion.h2>
          </div>

          {/* Tab Filter Switcher */}
          <div className="flex flex-wrap gap-1 p-1 rounded-2xl sm:inline-flex sm:flex-nowrap sm:rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm self-start md:self-auto">
            <button
              onClick={() => handleTabChange("work")}
              className={`relative whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-xs md:text-sm font-mono transition-all duration-300 ${
                activeTab === "work"
                  ? "text-white font-medium shadow-sm"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              {activeTab === "work" && (
                <motion.div
                  layoutId="activeTabBadge"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {lx.tabWork}
              </span>
            </button>
            <button
              onClick={() => handleTabChange("client")}
              className={`relative whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-xs md:text-sm font-mono transition-all duration-300 ${
                activeTab === "client"
                  ? "text-white font-medium shadow-sm"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              {activeTab === "client" && (
                <motion.div
                  layoutId="activeTabBadge"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{lx.tabClient}</span>
            </button>
            <button
              onClick={() => handleTabChange("personal")}
              className={`relative whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-xs md:text-sm font-mono transition-all duration-300 ${
                activeTab === "personal"
                  ? "text-white font-medium shadow-sm"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              {activeTab === "personal" && (
                <motion.div
                  layoutId="activeTabBadge"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{lx.tabPersonal}</span>
            </button>
          </div>
        </motion.div>

        {/* Mobile compact list */}
        <div className="grid grid-cols-1 gap-4 sm:hidden">
          {mobileProjects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="group cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-[#111] transition-all duration-300 hover:border-white/15"
              onClick={() => setSelected(project)}
            >
              <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="100vw"
                />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-white/30">
                        {project.number}
                      </span>
                      {activeTab === "work" && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Enterprise
                        </span>
                      )}
                      {activeTab === "client" && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                          {lx.clientBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-6 text-white">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="mt-1 flex-shrink-0 text-white/30"
                  />
                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/45">
                  {project.description[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/55"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 2 && (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/30">
                      +{project.tech.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {currentList.length > MOBILE_INITIAL_COUNT && (
          <div className="mt-8 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((current) => !current)}
              className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-medium uppercase tracking-widest text-white/70 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              {showAllMobile ? lx.showLess : lx.showAll}
            </button>
          </div>
        )}

        {/* Desktop/tablet card grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#111] border border-white/5 hover:border-white/15 transition-all duration-300"
              onClick={() => setSelected(project)}
            >
              {/* Image */}
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-xs font-mono text-white/80 uppercase tracking-widest border border-white/30 rounded-full px-4 py-2">
                    {lx.viewDetails}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-white/30">
                        {project.number}
                      </span>
                      {activeTab === "work" && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Enterprise
                        </span>
                      )}
                      {activeTab === "client" && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                          {lx.clientBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-white group-hover:text-white/80 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="flex-shrink-0 mt-1 text-white/20 group-hover:text-white/60 transition-colors"
                  />
                </div>

                <p className="mt-2 text-sm text-white/40 leading-relaxed line-clamp-2">
                  {project.description[lang]}
                </p>

                {/* Tech pills — show first 3 */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/50"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/30">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 hidden sm:flex items-center justify-center gap-3">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-white/20 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ArrowUpRight size={14} className="rotate-[225deg]" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-mono transition-all ${
                  page === i
                    ? "border-white/30 bg-white/10 text-white"
                    : "border-white/10 text-white/40 hover:border-white/20 hover:text-white/70"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-white/20 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ArrowUpRight size={14} className="rotate-45" />
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
            labels={lx}
            lang={lang}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
