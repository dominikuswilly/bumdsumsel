<script setup>
import { Globe, ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="relative pt-20 pb-16 px-6 overflow-hidden">
    <!-- Background Accents -->
    <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-brand-gold/5 blur-[120px] rounded-full"></div>
    <div class="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-brand-emerald/5 blur-[100px] rounded-full"></div>

    <div class="max-w-4xl mx-auto text-center relative z-10">
      <div class="inline-flex items-center gap-2 px-4 py-2 bg-brand-emerald/10 text-brand-emerald rounded-full text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in">
        <Globe :size="14" />
        Provinsi Sumatera Selatan
      </div>
      
      <h1 class="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
        Portal Informasi <br />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-emerald-500">BUMD Sumsel</span>
      </h1>
      
      <p class="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
        Akses data komprehensif, laporan keuangan, dan profil seluruh Badan Usaha Milik Daerah Sumatera Selatan dalam satu platform terintegrasi.
      </p>
      
      <div class="flex flex-wrap items-center justify-center gap-4">
        <a href="#daftar-bumd" class="px-8 py-4 bg-brand-emerald text-white font-bold rounded-2xl shadow-xl shadow-brand-emerald/20 hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
          Lihat Daftar BUMD
          <ArrowRight :size="20" />
        </a>
        <router-link to="/pengembangan" class="px-8 py-4 bg-white text-slate-700 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all">
          Laporan Keuangan
        </router-link>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 pt-10 border-t border-slate-100">
        <div>
          <div class="text-3xl font-black text-slate-800">11</div>
          <div class="text-sm font-semibold text-slate-500 uppercase">Perusahaan</div>
        </div>
        <div>
          <div class="text-3xl font-black text-slate-800">100%</div>
          <div class="text-sm font-semibold text-slate-500 uppercase">Traspansi</div>
        </div>
        <div class="hidden md:block">
          <div class="text-3xl font-black text-slate-800">2026</div>
          <div class="text-sm font-semibold text-slate-500 uppercase">Target Digitalisasi</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.8s ease-out forwards;
}
</style>
