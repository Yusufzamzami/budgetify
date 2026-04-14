import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, PieChart, Shield, ArrowRight, BarChart3, Target, Sparkles, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const features = [
  { icon: BarChart3, title: 'Laporan Visual', desc: 'Grafik interaktif untuk memahami pola keuangan kamu secara instan.' },
  { icon: Target, title: 'Budget Monitoring', desc: 'Atur budget bulanan dan dapatkan peringatan saat pengeluaran melebihi batas.' },
  { icon: PieChart, title: 'Analisis Kategori', desc: 'Lihat breakdown pengeluaran berdasarkan kategori dengan pie chart.' },
  { icon: Shield, title: 'Data Aman', desc: 'Data keuanganmu terenkripsi dan hanya bisa diakses oleh kamu sendiri.' },
  { icon: TrendingUp, title: 'Trend Keuangan', desc: 'Pantau tren pendapatan dan pengeluaran dari bulan ke bulan.' },
  { icon: Sparkles, title: 'Mudah Digunakan', desc: 'Interface yang bersih dan intuitif, cocok untuk semua kalangan.' },
];

const stats = [
  { value: '10K+', label: 'Pengguna Aktif' },
  { value: 'Rp 50M+', label: 'Transaksi Tercatat' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9★', label: 'Rating Pengguna' },
];

const pricingFeatures = [
  'Unlimited transaksi',
  'Dashboard lengkap',
  'Laporan visual',
  'Budget monitoring',
  'Export data',
  'Dark mode',
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
              <Wallet className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">Budgetify</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm">Masuk</Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                Daftar Gratis
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-4 pt-20 pb-28 lg:pt-32 lg:pb-40">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Gratis untuk semua pengguna
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Kelola Keuanganmu
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Lebih Cerdas & Mudah
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
          >
            Budgetify membantu kamu mencatat, memantau, dan menganalisis pemasukan & pengeluaran
            dengan tampilan yang simpel dan laporan visual yang mudah dipahami.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeUp}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-base px-8 h-12 shadow-lg shadow-primary/25">
                Mulai Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="#features">
              <Button variant="outline" size="lg" className="text-base px-8 h-12">
                Lihat Fitur
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Semua yang kamu butuhkan
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Fitur lengkap untuk mengelola keuangan pribadimu dengan lebih baik.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 transition-colors group-hover:from-primary/20 group-hover:to-accent/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card/50 border-y border-border px-4 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Cara Menggunakan
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              3 langkah sederhana untuk mulai mengelola keuanganmu.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: '01', title: 'Daftar Akun', desc: 'Buat akun gratis dalam hitungan detik. Tidak perlu kartu kredit.' },
              { step: '02', title: 'Catat Transaksi', desc: 'Tambahkan pemasukan dan pengeluaranmu dengan mudah.' },
              { step: '03', title: 'Lihat Laporan', desc: 'Pantau kondisi keuanganmu melalui grafik dan laporan visual.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-2xl font-extrabold text-primary-foreground shadow-lg shadow-primary/20">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 py-20 lg:py-28">
        <div className="mx-auto max-w-md text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl mb-4">
              Gratis Selamanya
            </h2>
            <p className="text-muted-foreground mb-10">
              Nikmati semua fitur tanpa biaya apapun.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border-2 border-primary/30 bg-card p-8 shadow-xl shadow-primary/5"
          >
            <p className="text-sm font-medium text-primary uppercase tracking-wider">Free Plan</p>
            <p className="mt-4 text-5xl font-extrabold">Rp 0</p>
            <p className="text-muted-foreground text-sm mt-1">/bulan, selamanya</p>
            <ul className="mt-8 space-y-3 text-left">
              {pricingFeatures.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/auth">
              <Button className="w-full mt-8 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity h-12 text-base">
                Mulai Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary to-accent p-12 text-center text-primary-foreground shadow-2xl shadow-primary/20"
        >
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Siap mengontrol keuanganmu?
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Bergabung dengan ribuan pengguna yang sudah mengelola keuangan mereka dengan lebih baik menggunakan Budgetify.
          </p>
          <Link to="/auth">
            <Button size="lg" variant="secondary" className="mt-8 text-base px-8 h-12 shadow-lg">
              Daftar Gratis Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 px-4 py-10">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Wallet className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold">Budgetify</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Budgetify. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
