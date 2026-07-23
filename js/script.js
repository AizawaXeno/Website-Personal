
const inputCari = document.getElementById('input-cari');
const tombolCari = document.getElementById('tombol-cari');
const daftarSaran = document.getElementById('daftar-saran');
const stateHasil = document.getElementById('state-hasil');
const stateAwal = document.getElementById('state-awal');
const stateLoading = document.getElementById('state-loading');
const stateError = document.getElementById('state-error');
const pesanError = document.getElementById('pesan-error');
const tombolUlang = document.getElementById('tombol-ulang');


const namaKota = document.getElementById('nama-kota');
const namaProvinsi = document.getElementById('nama-provinsi');
const ikonCuaca = document.getElementById('ikon-cuaca');
const nilaiSuhu = document.getElementById('nilai-suhu');
const deskripsiCuaca = document.getElementById('deskripsi-cuaca');
const nilaiKelembapan = document.getElementById('nilai-kelembapan');
const nilaiAngin = document.getElementById('nilai-angin');


const URL_API_WTTR = 'https://wttr.in';


const DAFTAR_KOTA = [
    // ===== SULAWESI SELATAN (Lengkap) =====
    { nama: 'Makassar', provinsi: 'Sulawesi Selatan' },
    { nama: 'Maros', provinsi: 'Sulawesi Selatan' },
    { nama: 'Pangkajene', provinsi: 'Sulawesi Selatan' },
    { nama: 'Barru', provinsi: 'Sulawesi Selatan' },
    { nama: 'Parepare', provinsi: 'Sulawesi Selatan' },
    { nama: 'Pinrang', provinsi: 'Sulawesi Selatan' },
    { nama: 'Sidrap', provinsi: 'Sulawesi Selatan' },
    { nama: 'Enrekang', provinsi: 'Sulawesi Selatan' },
    { nama: 'Tana Toraja', provinsi: 'Sulawesi Selatan' },
    { nama: 'Toraja Utara', provinsi: 'Sulawesi Selatan' },
    { nama: 'Luwu', provinsi: 'Sulawesi Selatan' },
    { nama: 'Luwu Timur', provinsi: 'Sulawesi Selatan' },
    { nama: 'Luwu Utara', provinsi: 'Sulawesi Selatan' },
    { nama: 'Palopo', provinsi: 'Sulawesi Selatan' },
    { nama: 'Wajo', provinsi: 'Sulawesi Selatan' },
    { nama: 'Soppeng', provinsi: 'Sulawesi Selatan' },
    { nama: 'Bone', provinsi: 'Sulawesi Selatan' },
    { nama: 'Sinjai', provinsi: 'Sulawesi Selatan' },
    { nama: 'Bulukumba', provinsi: 'Sulawesi Selatan' },
    { nama: 'Bantaeng', provinsi: 'Sulawesi Selatan' },
    { nama: 'Jeneponto', provinsi: 'Sulawesi Selatan' },
    { nama: 'Takalar', provinsi: 'Sulawesi Selatan' },
    { nama: 'Gowa', provinsi: 'Sulawesi Selatan' },
    { nama: 'Selayar', provinsi: 'Sulawesi Selatan' },

  
    { nama: 'Mamuju', provinsi: 'Sulawesi Barat' },
    { nama: 'Majene', provinsi: 'Sulawesi Barat' },
    { nama: 'Polewali Mandar', provinsi: 'Sulawesi Barat' },
    { nama: 'Mamasa', provinsi: 'Sulawesi Barat' },
    { nama: 'Palu', provinsi: 'Sulawesi Tengah' },
    { nama: 'Donggala', provinsi: 'Sulawesi Tengah' },
    { nama: 'Poso', provinsi: 'Sulawesi Tengah' },
    { nama: 'Tolitoli', provinsi: 'Sulawesi Tengah' },
    { nama: 'Buol', provinsi: 'Sulawesi Tengah' },
    { nama: 'Parigi Moutong', provinsi: 'Sulawesi Tengah' },
    { nama: 'Banggai', provinsi: 'Sulawesi Tengah' },
    { nama: 'Morowali', provinsi: 'Sulawesi Tengah' },
    { nama: 'Kendari', provinsi: 'Sulawesi Tenggara' },
    { nama: 'Baubau', provinsi: 'Sulawesi Tenggara' },
    { nama: 'Kolaka', provinsi: 'Sulawesi Tenggara' },
    { nama: 'Konawe', provinsi: 'Sulawesi Tenggara' },
    { nama: 'Muna', provinsi: 'Sulawesi Tenggara' },
    { nama: 'Buton', provinsi: 'Sulawesi Tenggara' },
    { nama: 'Manado', provinsi: 'Sulawesi Utara' },
    { nama: 'Bitung', provinsi: 'Sulawesi Utara' },
    { nama: 'Tomohon', provinsi: 'Sulawesi Utara' },
    { nama: 'Kotamobagu', provinsi: 'Sulawesi Utara' },
    { nama: 'Minahasa', provinsi: 'Sulawesi Utara' },
    { nama: 'Bolaang Mongondow', provinsi: 'Sulawesi Utara' },
    { nama: 'Sangihe', provinsi: 'Sulawesi Utara' },
    { nama: 'Talaud', provinsi: 'Sulawesi Utara' },
    { nama: 'Gorontalo', provinsi: 'Gorontalo' },
    { nama: 'Bone Bolango', provinsi: 'Gorontalo' },
    { nama: 'Boalemo', provinsi: 'Gorontalo' },
    { nama: 'Pohuwato', provinsi: 'Gorontalo' },

    { nama: 'Jakarta', provinsi: 'DKI Jakarta' },
    { nama: 'Bandung', provinsi: 'Jawa Barat' },
    { nama: 'Bogor', provinsi: 'Jawa Barat' },
    { nama: 'Bekasi', provinsi: 'Jawa Barat' },
    { nama: 'Depok', provinsi: 'Jawa Barat' },
    { nama: 'Tangerang', provinsi: 'Banten' },
    { nama: 'Serang', provinsi: 'Banten' },
    { nama: 'Cilegon', provinsi: 'Banten' },
    { nama: 'Surabaya', provinsi: 'Jawa Timur' },
    { nama: 'Malang', provinsi: 'Jawa Timur' },
    { nama: 'Sidoarjo', provinsi: 'Jawa Timur' },
    { nama: 'Gresik', provinsi: 'Jawa Timur' },
    { nama: 'Mojokerto', provinsi: 'Jawa Timur' },
    { nama: 'Kediri', provinsi: 'Jawa Timur' },
    { nama: 'Blitar', provinsi: 'Jawa Timur' },
    { nama: 'Madiun', provinsi: 'Jawa Timur' },
    { nama: 'Probolinggo', provinsi: 'Jawa Timur' },
    { nama: 'Pasuruan', provinsi: 'Jawa Timur' },
    { nama: 'Jember', provinsi: 'Jawa Timur' },
    { nama: 'Banyuwangi', provinsi: 'Jawa Timur' },
    { nama: 'Madura', provinsi: 'Jawa Timur' },
    { nama: 'Semarang', provinsi: 'Jawa Tengah' },
    { nama: 'Solo', provinsi: 'Jawa Tengah' },
    { nama: 'Magelang', provinsi: 'Jawa Tengah' },
    { nama: 'Salatiga', provinsi: 'Jawa Tengah' },
    { nama: 'Pekalongan', provinsi: 'Jawa Tengah' },
    { nama: 'Tegal', provinsi: 'Jawa Tengah' },
    { nama: 'Purwokerto', provinsi: 'Jawa Tengah' },
    { nama: 'Yogyakarta', provinsi: 'DI Yogyakarta' },
    { nama: 'Sleman', provinsi: 'DI Yogyakarta' },

    { nama: 'Medan', provinsi: 'Sumatera Utara' },
    { nama: 'Binjai', provinsi: 'Sumatera Utara' },
    { nama: 'Pematangsiantar', provinsi: 'Sumatera Utara' },
    { nama: 'Tebing Tinggi', provinsi: 'Sumatera Utara' },
    { nama: 'Sibolga', provinsi: 'Sumatera Utara' },
    { nama: 'Padang Sidempuan', provinsi: 'Sumatera Utara' },
    { nama: 'Gunungsitoli', provinsi: 'Sumatera Utara' },
    { nama: 'Palembang', provinsi: 'Sumatera Selatan' },
    { nama: 'Lubuklinggau', provinsi: 'Sumatera Selatan' },
    { nama: 'Prabumulih', provinsi: 'Sumatera Selatan' },
    { nama: 'Pagar Alam', provinsi: 'Sumatera Selatan' },
    { nama: 'Pekanbaru', provinsi: 'Riau' },
    { nama: 'Dumai', provinsi: 'Riau' },
    { nama: 'Padang', provinsi: 'Sumatera Barat' },
    { nama: 'Bukittinggi', provinsi: 'Sumatera Barat' },
    { nama: 'Payakumbuh', provinsi: 'Sumatera Barat' },
    { nama: 'Solok', provinsi: 'Sumatera Barat' },
    { nama: 'Sawahlunto', provinsi: 'Sumatera Barat' },
    { nama: 'Padang Panjang', provinsi: 'Sumatera Barat' },
    { nama: 'Banda Aceh', provinsi: 'Aceh' },
    { nama: 'Sabang', provinsi: 'Aceh' },
    { nama: 'Lhokseumawe', provinsi: 'Aceh' },
    { nama: 'Langsa', provinsi: 'Aceh' },
    { nama: 'Tanjung Pinang', provinsi: 'Kepulauan Riau' },
    { nama: 'Batam', provinsi: 'Kepulauan Riau' },
    { nama: 'Bengkulu', provinsi: 'Bengkulu' },
    { nama: 'Jambi', provinsi: 'Jambi' },
    { nama: 'Bandar Lampung', provinsi: 'Lampung' },
    { nama: 'Metro', provinsi: 'Lampung' },

    { nama: 'Pontianak', provinsi: 'Kalimantan Barat' },
    { nama: 'Singkawang', provinsi: 'Kalimantan Barat' },
    { nama: 'Banjarmasin', provinsi: 'Kalimantan Selatan' },
    { nama: 'Banjarbaru', provinsi: 'Kalimantan Selatan' },
    { nama: 'Samarinda', provinsi: 'Kalimantan Timur' },
    { nama: 'Balikpapan', provinsi: 'Kalimantan Timur' },
    { nama: 'Bontang', provinsi: 'Kalimantan Timur' },
    { nama: 'Palangka Raya', provinsi: 'Kalimantan Tengah' },
    { nama: 'Tanjung Selor', provinsi: 'Kalimantan Utara' },
    { nama: 'Tarakan', provinsi: 'Kalimantan Utara' },

    { nama: 'Denpasar', provinsi: 'Bali' },
    { nama: 'Singaraja', provinsi: 'Bali' },
    { nama: 'Mataram', provinsi: 'Nusa Tenggara Barat' },
    { nama: 'Bima', provinsi: 'Nusa Tenggara Barat' },
    { nama: 'Kupang', provinsi: 'Nusa Tenggara Timur' },
    { nama: 'Ende', provinsi: 'Nusa Tenggara Timur' },
    { nama: 'Maumere', provinsi: 'Nusa Tenggara Timur' },

    { nama: 'Ambon', provinsi: 'Maluku' },
    { nama: 'Tual', provinsi: 'Maluku' },
    { nama: 'Sofifi', provinsi: 'Maluku Utara' },
    { nama: 'Ternate', provinsi: 'Maluku Utara' },
    { nama: 'Tidore', provinsi: 'Maluku Utara' },
    { nama: 'Jayapura', provinsi: 'Papua' },
    { nama: 'Manokwari', provinsi: 'Papua Barat' },
    { nama: 'Sorong', provinsi: 'Papua Barat Daya' },
    { nama: 'Merauke', provinsi: 'Papua Selatan' },
    { nama: 'Nabire', provinsi: 'Papua Tengah' },
    { nama: 'Wamena', provinsi: 'Papua Pegunungan' }
];

const IKON_CUACA = {
    'cerah': '☀️',
    'langit cerah': '☀️',
    'cerah berawan': '⛅',
    'berawan': '☁️',
    'mendung': '☁️',
    'kabut tipis': '🌫️',
    'kabut': '🌫️',
    'hujan ringan setempat': '🌦️',
    'hujan': '🌦️',
    'hujan sedang': '🌧️',
    'hujan deras': '🌧️',
    'hujan': '🌧️',
    'guntur': '⛈️',
    'badai petir': '⛈️',
    'salju': '❄️',
    'salju ringan': '🌨️',
    'salju setempat': '🌨️',
    'badai salju': '❄️',
    'gerimis': '🌦️',
    'gerimis ringan': '🌦️',
    'membeku': '🥶',
    'panas': '🔥',
    'berangin': '💨'
};

/**
 * Ganti state tampilan
 * @param {string} state - 'awal' | 'loading' | 'error' | 'hasil'
 */
function gantiState(state) {
    stateAwal.classList.add('hidden');
    stateLoading.classList.add('hidden');
    stateError.classList.add('hidden');
    stateHasil.classList.add('hidden');

    switch (state) {
        case 'awal':
            stateAwal.classList.remove('hidden');
            break;
        case 'loading':
            stateLoading.classList.remove('hidden');
            break;
        case 'error':
            stateError.classList.remove('hidden');
            break;
        case 'hasil':
            stateHasil.classList.remove('hidden');
            break;
    }
}

/**
 * Dapatkan emoji ikon dari deskripsi cuaca
 * @param {string} desc - Deskripsi cuaca
 * @returns {string} Emoji ikon
 */
function ambilIkonCuaca(desc) {
    if (!desc) return '🌡️';
    const lower = desc.toLowerCase();
    for (const [kata, ikon] of Object.entries(IKON_CUACA)) {
        if (lower.includes(kata)) return ikon;
    }
    return '🌡️';
}

/**
 * Filter kota berdasarkan input
 * @param {string} query - Kata kunci
 * @returns {Array} Array kota yang cocok
 */
function filterKota(query) {
    if (!query || query.trim().length < 1) return [];
    const q = query.toLowerCase().trim();
    const hasil = [];
    // PERULANGAN (LOOP) — for
    for (let i = 0; i < DAFTAR_KOTA.length; i++) {
        const kota = DAFTAR_KOTA[i];
        if (kota.nama.toLowerCase().includes(q)) {
            hasil.push(kota);
        }
        if (hasil.length >= 5) break; // max 5 saran
    }
    return hasil;
}

/**
 * Tampilkan daftar saran
 * @param {Array} kotaList - Array kota
 */
function tampilSaran(kotaList) {
    daftarSaran.innerHTML = '';
    if (kotaList.length === 0) {
        daftarSaran.classList.remove('aktif');
        return;
    }
  
    for (let i = 0; i < kotaList.length; i++) {
        const item = document.createElement('div');
        item.className = 'item-saran';
        item.textContent = `${kotaList[i].nama}, ${kotaList[i].provinsi}`;
   
        item.addEventListener('click', function() {
            inputCari.value = kotaList[i].nama;
            daftarSaran.classList.remove('aktif');
            ambilCuaca(kotaList[i].nama);
        });
        daftarSaran.appendChild(item);
    }
    daftarSaran.classList.add('aktif');
}


/**
 * Ambil data cuaca dari wttr.in
 * @param {string} kota - Nama kota
 */
async function ambilCuaca(kota) {

    if (!kota || kota.trim() === '') {
        tampilError('Ketik nama kota dulu ya! Contoh: Makassar, Jakarta, Surabaya...');
        return;
    }

    gantiState('loading');

    try {
        const encoded = encodeURIComponent(kota.trim());
        // Tambah ",Indonesia" biar gak nyasar ke luar negeri!
        const url = `${URL_API_WTTR}/${encoded},Indonesia?format=j1&lang=id`;

        const response = await fetch(url, {
            method: 'GET',
            headers: { 'Accept': 'application/json' }
        });

        // KONDISI (if) — cek status response
        if (!response.ok) {
            throw new Error(`Gagal ambil data. Status: ${response.status}`);
        }

        const data = await response.json();

        // KONDISI (if) — validasi data
        if (!data || !data.current_condition || data.current_condition.length === 0) {
            throw new Error('Data cuaca gak tersedia buat kota ini.');
        }

        tampilCuaca(data, kota);

    } catch (error) {
        console.error('Error:', error);
        // KONDISI (if) — bedain tipe error
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            tampilError('Gak bisa connect ke server! Cek koneksi internet kamu.');
        } else if (error.message.includes('404')) {
            tampilError(`Kota "${kota}" gak ditemukan! Coba kota lain.`);
        } else {
            tampilError(error.message || 'Error gak dikenal. Coba lagi nanti!');
        }
    }
}

/**
 * Tampilkan data cuaca ke halaman
 * @param {Object} data - Data dari wttr.in
 * @param {string} kota - Nama kota
 */
function tampilCuaca(data, kota) {
    const current = data.current_condition[0];
    const area = data.nearest_area && data.nearest_area[0];
    const areaName = area && area.areaName && area.areaName[0] && area.areaName[0].value;
    const region = area && area.region && area.region[0] && area.region[0].value;
    const country = area && area.country && area.country[0] && area.country[0].value;

  
    namaKota.textContent = areaName || kota;
    namaProvinsi.textContent = region ? `${region}, ${country || 'Indonesia'}` : (country || 'Indonesia');

    const suhu = current.temp_C || '-';
    nilaiSuhu.textContent = suhu;

    const desc = (current.weatherDesc && current.weatherDesc[0] && current.weatherDesc[0].value) || '-';
    deskripsiCuaca.textContent = desc;

    ikonCuaca.textContent = ambilIkonCuaca(desc);

    const hum = current.humidity || '-';
    nilaiKelembapan.textContent = hum !== '-' ? `${hum}%` : '--%';

    const wind = current.windspeedKmph || '-';
    nilaiAngin.textContent = wind !== '-' ? `${wind} km/j` : '-- km/j';

    gantiState('hasil');
}

/**
 * Tampilkan pesan error
 * @param {string} msg - Pesan error
 */
function tampilError(msg) {
    pesanError.textContent = msg;
    gantiState('error');
}




tombolCari.addEventListener('click', function() {
    const kota = inputCari.value;
    daftarSaran.classList.remove('aktif');
    ambilCuaca(kota);
});


inputCari.addEventListener('keypress', function(event) {

    if (event.key === 'Enter') {
        event.preventDefault();
        daftarSaran.classList.remove('aktif');
        ambilCuaca(inputCari.value);
    }
});


inputCari.addEventListener('input', function() {
    const query = this.value;
    const hasil = filterKota(query);
    tampilSaran(hasil);
});


document.addEventListener('click', function(event) {
    if (!event.target.closest('.kotak-cari')) {
        daftarSaran.classList.remove('aktif');
    }
});


tombolUlang.addEventListener('click', function() {
    ambilCuaca(inputCari.value);
});


const toggleDaftar = document.getElementById('toggle-daftar');
const isiDaftarKota = document.getElementById('isi-daftar-kota');
const gridKota = document.getElementById('grid-kota');


function kategorikanKota() {
    const kategori = {
        'Sulawesi Selatan': [],
        'Sulawesi Lainnya': [],
        'Pulau Jawa': [],
        'Sumatera': [],
        'Kalimantan': [],
        'Nusa Tenggara & Bali': [],
        'Maluku & Papua': []
    };

    for (let i = 0; i < DAFTAR_KOTA.length; i++) {
        const kota = DAFTAR_KOTA[i];
        const prov = kota.provinsi;
        if (prov === 'Sulawesi Selatan') kategori['Sulawesi Selatan'].push(kota);
        else if (prov.includes('Sulawesi') || prov === 'Gorontalo') kategori['Sulawesi Lainnya'].push(kota);
        else if (prov.includes('Jawa') || prov === 'DKI Jakarta' || prov === 'DI Yogyakarta' || prov === 'Banten') kategori['Pulau Jawa'].push(kota);
        else if (prov.includes('Sumatera') || prov === 'Aceh' || prov === 'Riau' || prov === 'Kepulauan Riau' || prov === 'Lampung') kategori['Sumatera'].push(kota);
        else if (prov.includes('Kalimantan')) kategori['Kalimantan'].push(kota);
        else if (prov.includes('Nusa') || prov === 'Bali') kategori['Nusa Tenggara & Bali'].push(kota);
        else kategori['Maluku & Papua'].push(kota);
    }
    return kategori;
}

function renderGridKota() {
    gridKota.innerHTML = '';
    const kategori = kategorikanKota();

    for (const [namaKat, kotaList] of Object.entries(kategori)) {
        if (kotaList.length === 0) continue;

  
        const labelKat = document.createElement('div');
        labelKat.className = 'kategori-kota';
        labelKat.textContent = `▸ ${namaKat.toUpperCase()}`;
        gridKota.appendChild(labelKat);

  
        for (let i = 0; i < kotaList.length; i++) {
            const item = document.createElement('div');
            item.className = 'item-kota-grid';
            item.textContent = kotaList[i].nama;
            item.title = `${kotaList[i].nama}, ${kotaList[i].provinsi}`;
           
            item.addEventListener('click', function() {
                inputCari.value = kotaList[i].nama;
                isiDaftarKota.classList.add('hidden');
                toggleDaftar.textContent = '📋 LIHAT DAFTAR KOTA 📋';
                ambilCuaca(kotaList[i].nama);
            });
            gridKota.appendChild(item);
        }
    }
}


toggleDaftar.addEventListener('click', function() {
    if (isiDaftarKota.classList.contains('hidden')) {
        renderGridKota();
        isiDaftarKota.classList.remove('hidden');
        toggleDaftar.textContent = '✖ TUTUP DAFTAR ✖';
    } else {
        isiDaftarKota.classList.add('hidden');
        toggleDaftar.textContent = '📋 LIHAT DAFTAR KOTA 📋';
    }
});


gantiState('awal');
console.log('🎮 Weathernow siap! Cari cuaca kota di Indonesia!');
console.log('📡 Sumber data: wttr.in');

