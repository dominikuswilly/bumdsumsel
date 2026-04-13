<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Building2, PieChart, FileText, ExternalLink } from 'lucide-vue-next'
import { BUMD_DATA } from '../data/bumd'

const route = useRoute()
const router = useRouter()

const company = computed(() => {
  return BUMD_DATA.find(b => b.slug === route.params.slug)
})

if (!company.value) {
  router.push('/')
}
</script>

<template>
  <div v-if="company" class="pb-20">
    <!-- Header/Hero Detail -->
    <section class="bg-gradient-to-b from-brand-emerald/10 to-transparent pt-32 pb-16 px-6">
      <div class="max-w-7xl mx-auto">
        <router-link to="/" class="inline-flex items-center gap-2 text-brand-emerald font-bold mb-8 hover:-translate-x-1 transition-transform">
          <ArrowLeft :size="20" />
          Kembali ke Beranda
        </router-link>

        <div class="flex flex-col md:flex-row gap-10 items-start md:items-center">
          <div class="w-32 h-32 bg-white glass-card rounded-3xl flex items-center justify-center text-brand-emerald shadow-2xl relative overflow-hidden">
             <img v-if="company.logo" :src="company.logo" :alt="company.nama" class="w-20 h-20 object-contain z-10" />
             <div v-else class="flex flex-col items-center gap-1 z-10">
               <Building2 :size="48" />
               <span class="text-[10px] font-bold uppercase tracking-wider">No Logo</span>
             </div>
             <!-- Background water mark icon -->
             <Building2 :size="100" class="absolute -right-8 -bottom-8 text-brand-emerald/5 rotate-12" />
          </div>

          <div class="flex-grow">
            <span class="inline-block px-3 py-1 bg-brand-emerald text-white text-[10px] font-bold rounded-lg uppercase tracking-widest mb-4">{{ company.sektor }}</span>
            <h1 class="text-3xl md:text-5xl font-black text-slate-800 leading-tight mb-4">{{ company.nama }}</h1>
            <div class="flex items-center gap-4 text-slate-500 font-medium">
               <div class="flex items-center gap-2">
                 <div class="w-2 h-2 rounded-full bg-brand-emerald"></div>
                 Status: {{ company.status }}
               </div>
               <span class="text-slate-200">|</span>
               <span>BUMD Sumatera Selatan</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div class="lg:col-span-2 space-y-10">
        <!-- Deskripsi -->
        <div class="glass-card rounded-3xl p-8 md:p-10 border-slate-200/50">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
              <FileText :size="20" />
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Profil Perusahaan</h2>
          </div>
          <p class="text-slate-600 leading-loose text-lg">
            {{ company.deskripsi }}
          </p>
        </div>

        <!-- Laporan Keuangan -->
        <div class="glass-card rounded-3xl p-8 md:p-10 border-slate-200/50 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-40 h-40 bg-brand-gold/5 -translate-y-1/2 translate-x-1/2 rounded-full"></div>
          
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-brand-gold/10 rounded-xl flex items-center justify-center text-brand-gold">
              <PieChart :size="20" />
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Ikhtisar Laporan Keuangan</h2>
          </div>
          <p class="text-slate-600 leading-loose text-lg mb-8">
            {{ company.laporanKeuangan }}
          </p>
          
          <router-link to="/pengembangan" class="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
            Lihat Laporan Lengkap
            <ExternalLink :size="18" />
          </router-link>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <div class="p-8 bg-slate-900 rounded-3xl text-white shadow-2xl">
           <h3 class="text-lg font-bold mb-6 flex items-center gap-2">
             Informasi Kontak
           </h3>
           <ul class="space-y-6">
             <li class="flex flex-col gap-1">
               <span class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Alamat Kantor</span>
               <span class="text-sm font-medium leading-relaxed">Sumatera Selatan, Indonesia</span>
             </li>
             <li class="flex flex-col gap-1">
               <span class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Website Resmi</span>
               <router-link to="/pengembangan" class="text-sm font-bold text-brand-emerald hover:underline">Kunjungi Website</router-link>
             </li>
           </ul>
        </div>

        <div class="p-8 border border-slate-200 rounded-3xl">
           <h3 class="font-bold text-slate-800 mb-4">Butuh Bantuan?</h3>
           <p class="text-sm text-slate-500 leading-relaxed mb-6">
             Anda dapat menghubungi layanan informasi pusat BUMD untuk bantuan lebih lanjut terkait data ini.
           </p>
           <button class="w-full py-4 border-2 border-brand-emerald text-brand-emerald rounded-2xl font-bold hover:bg-brand-emerald hover:text-white transition-all">
             Hubungi Kami
           </button>
        </div>
      </div>
    </section>
  </div>
</template>
