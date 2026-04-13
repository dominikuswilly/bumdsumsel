<script setup>
import { Mail, Phone, MapPin } from 'lucide-vue-next'
</script>

<template>
  <footer class="mt-20 border-t border-slate-200 bg-white">
    <div class="max-w-7xl mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-8 h-8 bg-brand-emerald rounded-md flex items-center justify-center text-white">
              <ShieldCheck :size="20" />
            </div>
            <span class="font-bold text-xl text-slate-800">BUMD Sumsel</span>
          </div>
          <p class="text-slate-500 text-sm leading-relaxed max-w-md">
            Portal informasi resmi Badan Usaha Milik Daerah Provinsi Sumatera Selatan. 
            Mewujudkan transparansi dan kemudahan akses informasi bagi masyarakat dalam rangka pembangunan ekonomi daerah yang inklusif.
          </p>
        </div>

        <div>
           <h4 class="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wider">Kontak</h4>
           <ul class="space-y-3">
             <li class="flex items-center gap-3 text-sm text-slate-600">
               <MapPin :size="16" class="text-brand-emerald" />
               Palembang, Sumatera Selatan
             </li>
             <li class="flex items-center gap-3 text-sm text-slate-600">
               <Phone :size="16" class="text-brand-emerald" />
               (0711) 123456
             </li>
             <li class="flex items-center gap-3 text-sm text-slate-600">
               <Mail :size="16" class="text-brand-emerald" />
               info@bumdsumsel.go.id
             </li>
           </ul>
        </div>

        <div>
           <h4 class="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wider">Tautan Cepat</h4>
           <ul class="space-y-3">
             <li><router-link to="/" class="text-sm text-slate-600 hover:text-brand-emerald">Beranda</router-link></li>
             <li><router-link to="/pengembangan" class="text-sm text-slate-600 hover:text-brand-emerald">Laporan Tahunan</router-link></li>
             <li><router-link to="/pengembangan" class="text-sm text-slate-600 hover:text-brand-emerald">Berita & Media</router-link></li>
           </ul>
        </div>
      </div>
      
      <div class="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-xs text-slate-400">© 2026 Pemerintah Provinsi Sumatera Selatan. All Rights Reserved.</p>
        <div class="flex gap-6">
          <a href="#" class="text-xs text-slate-400 hover:text-brand-emerald">Kebijakan Privasi</a>
          <a href="#" class="text-xs text-slate-400 hover:text-brand-emerald">Syarat & Ketentuan</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
// Needed for icon in template
import { ShieldCheck } from 'lucide-vue-next'
export default {
  components: { ShieldCheck }
}
</script>
