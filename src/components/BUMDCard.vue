<script setup>
import { ArrowUpRight, Building2 } from 'lucide-vue-next'

defineProps({
  company: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <router-link 
    :to="{ name: 'detail', params: { slug: company.slug } }"
    class="group block glass-card rounded-3xl p-6 hover-lift relative overflow-hidden h-full"
  >
    <!-- Background Decor -->
    <div class="absolute -right-4 -top-4 w-24 h-24 bg-brand-emerald/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
    
    <div class="relative z-10 flex flex-col h-full">
      <div class="flex items-start justify-between mb-6">
        <div class="w-14 h-14 bg-brand-emerald/10 rounded-2xl flex items-center justify-center text-brand-emerald group-hover:bg-brand-emerald group-hover:text-white transition-all duration-300">
          <img v-if="company.logo" :src="company.logo" :alt="company.nama" class="w-10 h-10 object-contain group-hover:brightness-0 group-hover:invert" />
          <Building2 v-else :size="28" />
        </div>
        <div class="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center group-hover:bg-brand-emerald group-hover:text-white group-hover:border-brand-emerald transition-all">
          <ArrowUpRight :size="18" />
        </div>
      </div>

      <div class="flex-grow">
        <span class="inline-block px-2 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded uppercase tracking-tighter mb-2">{{ company.sektor }}</span>
        <h3 class="text-lg font-bold text-slate-800 leading-tight group-hover:text-brand-emerald transition-colors line-clamp-2">
          {{ company.nama }}
        </h3>
      </div>
      
      <div class="mt-6 flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></div>
        <span class="text-xs font-semibold text-slate-500 uppercase">{{ company.status }}</span>
      </div>
    </div>
  </router-link>
</template>
