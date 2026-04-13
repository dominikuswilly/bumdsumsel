<script setup>
import { Construction, ArrowLeft, Loader2 } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
    <div class="relative mb-10">
      <div class="w-24 h-24 bg-brand-gold/10 rounded-3xl flex items-center justify-center text-brand-gold animate-bounce">
        <Construction :size="48" />
      </div>
      <div class="absolute -top-2 -right-2">
        <Loader2 :size="24" class="text-brand-gold animate-spin" />
      </div>
    </div>

    <h1 class="text-4xl md:text-5xl font-black text-slate-900 mb-6">
      Dalam Tahap <span class="text-brand-gold">Pengembangan</span>
    </h1>
    
    <p class="text-lg text-slate-600 max-w-lg mx-auto mb-10 leading-relaxed">
      Halaman ini sedang diperbarui untuk memberikan informasi yang lebih lengkap dan akurat. Kami akan segera kembali dengan fitur-fitur baru.
    </p>

    <div class="flex flex-col sm:flex-row items-center gap-4">
      <button @click="$router.back()" class="px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">
        <ArrowLeft :size="20" />
        Kembali Sebelumnya
      </button>
      <router-link to="/" class="px-8 py-4 bg-white text-brand-emerald border border-brand-emerald rounded-2xl font-bold hover:bg-brand-emerald/5 transition-all">
        Ke Halaman Utama
      </router-link>
    </div>

    <!-- Features that are coming -->
    <div class="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto opacity-50 grayscale">
      <div class="p-6 border border-dashed border-slate-300 rounded-2xl text-left">
        <div class="font-bold text-slate-800 mb-2">Peta Sebaran</div>
        <p class="text-xs text-slate-500">Visualisasi lokasi BUMD di seluruh wilayah Sumsel.</p>
      </div>
      <div class="p-6 border border-dashed border-slate-300 rounded-2xl text-left">
        <div class="font-bold text-slate-800 mb-2">Portal Rekrutmen</div>
        <p class="text-xs text-slate-500">Informasi lowongan kerja terpusat di seluruh BUMD.</p>
      </div>
      <div class="p-6 border border-dashed border-slate-300 rounded-2xl text-left">
        <div class="font-bold text-slate-800 mb-2">Data Real-time</div>
        <p class="text-xs text-slate-500">Integrasi data operasional harian secara otomatis.</p>
      </div>
    </div>
  </div>
</template>
