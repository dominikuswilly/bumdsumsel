<script setup>
import { ref, computed } from 'vue'
import { Search, Filter } from 'lucide-vue-next'
import Hero from '../components/Hero.vue'
import BUMDCard from '../components/BUMDCard.vue'
import { BUMD_DATA } from '../data/bumd'

const searchQuery = ref('')
const selectedSektor = ref('Semua')

const sectors = computed(() => {
  const s = new Set(BUMD_DATA.map(b => b.sektor))
  return ['Semua', ...Array.from(s)]
})

const filteredBUMD = computed(() => {
  return BUMD_DATA.filter(company => {
    const matchesSearch = company.nama.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                         company.sektor.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesSektor = selectedSektor.value === 'Semua' || company.sektor === selectedSektor.value
    return matchesSearch && matchesSektor
  })
})
</script>

<template>
  <div class="pb-20">
    <Hero />

    <section id="daftar-bumd" class="max-w-7xl mx-auto px-6 mt-10">
      <!-- Search & Filter Bar -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div class="relative w-full md:w-96">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Cari nama perusahaan atau sektor..."
            class="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-emerald/20 focus:border-brand-emerald transition-all shadow-sm"
          />
        </div>

        <div class="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          <button 
            v-for="sektor in sectors" 
            :key="sektor"
            @click="selectedSektor = sektor"
            :class="[
              'px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all border',
              selectedSektor === sektor 
                ? 'bg-brand-emerald text-white border-brand-emerald shadow-lg shadow-brand-emerald/20' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-emerald/50'
            ]"
          >
            {{ sektor }}
          </button>
        </div>
      </div>

      <!-- Grid -->
      <div v-if="filteredBUMD.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <BUMDCard v-for="company in filteredBUMD" :key="company.id" :company="company" />
      </div>

      <!-- Empty State -->
      <div v-else class="py-20 text-center">
        <div class="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-400">
          <Search :size="40" />
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">Pencarian Tidak Ditemukan</h3>
        <p class="text-slate-500">Coba gunakan kata kunci lain atau reset filter sektor.</p>
        <button @click="searchQuery = ''; selectedSektor = 'Semua'" class="mt-6 text-brand-emerald font-bold hover:underline">Reset Semua</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
