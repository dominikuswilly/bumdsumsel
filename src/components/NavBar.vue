<script setup>
import { ShieldCheck, Info, Terminal } from 'lucide-vue-next'
</script>

<template>
  <nav class="sticky top-0 z-50 glass-card mx-4 mt-4 rounded-2xl px-6 py-4 flex items-center justify-between">
    <router-link to="/" class="flex items-center gap-3 group">
      <div class="w-10 h-10 bg-brand-emerald rounded-lg flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
        <ShieldCheck :size="24" />
      </div>
      <div class="flex flex-col">
        <span class="font-bold text-lg leading-none text-slate-800">BUMD Sumsel</span>
        <span class="text-xs text-brand-emerald font-medium uppercase tracking-wider">Portal Informasi</span>
      </div>
    </router-link>

    <div class="hidden md:flex items-center gap-6">
      <router-link to="/" class="text-sm font-semibold text-slate-600 hover:text-brand-emerald transition-colors">Beranda</router-link>
      <router-link to="/pengembangan" class="text-sm font-semibold text-slate-600 hover:text-brand-emerald transition-colors flex items-center gap-2">
        <Info :size="16" />
        Tentang
      </router-link>
      <router-link to="/pengembangan" class="px-4 py-2 bg-brand-emerald text-white rounded-xl text-sm font-bold shadow-lg hover:bg-emerald-700 transition-all flex items-center gap-2">
        <Terminal :size="16" />
        Layanan
      </router-link>
    </div>
  </nav>
</template>
