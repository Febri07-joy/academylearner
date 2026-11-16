// Paket 1 FJIS — 160 soal untuk tujuh subtes.
// PU, PPU, PK, dan PM memakai paket stimulus kontekstual yang diperbarui; PBM, LBI, dan LBE dipertahankan.
// Kunci dan pembahasan disimpan pada setiap soal.
export const SNBT_TRYOUT_DATA = {
  "pu": {
    "name": "Penalaran Umum",
    "count": 30,
    "minutes": 30,
    "note": "Pola, kesimpulan logis, evaluasi argumen, dan penalaran berbasis data.",
    "questions": [
      {
        "topic": "Evaluasi klaim kausal",
        "difficulty": "Sulit",
        "stimulus": "Perpustakaan Kota menjalankan program jam buka malam selama delapan pekan di dua kawasan. Di Kawasan A, jumlah kunjungan malam naik dari rata-rata 84 menjadi 126 per pekan setelah program dibuka. Di Kawasan B, yang belum menerima program, jumlah kunjungan pada jam yang sama berubah dari 80 menjadi 91. Pada periode itu, A juga menerima tambahan koleksi baru dan promosi sekolah, sedangkan B tidak. Pengelola menyatakan jam malam menyebabkan seluruh kenaikan. Tim evaluasi mengingatkan bahwa perbandingan sebelum-sesudah saja belum memisahkan pengaruh jam layanan, koleksi, promosi, dan perbedaan karakter pengunjung. Mereka mengusulkan pencatatan peminjaman, survei kebutuhan, dan perbandingan beberapa pekan tambahan.",
        "q": "Perubahan di Kawasan B paling berguna untuk …",
        "choices": [
          "membuktikan semua kenaikan A berasal dari koleksi baru",
          "memberi gambaran perubahan yang mungkin terjadi tanpa program, meski kedua kawasan belum tentu setara",
          "menghapus kebutuhan data sebelum program",
          "menunjukkan promosi tidak memengaruhi kunjungan",
          "membuktikan jam malam menurunkan peminjaman"
        ],
        "answer": 1,
        "explain": "Kawasan B memberi pembanding atas perubahan umum selama periode yang sama. Namun perbedaan karakter kawasan dan faktor tambahan di A tetap membuatnya bukan pembanding sempurna."
      },
      {
        "topic": "Perbandingan kuantitatif",
        "difficulty": "Sulit",
        "stimulus": "Perpustakaan Kota menjalankan program jam buka malam selama delapan pekan di dua kawasan. Di Kawasan A, jumlah kunjungan malam naik dari rata-rata 84 menjadi 126 per pekan setelah program dibuka. Di Kawasan B, yang belum menerima program, jumlah kunjungan pada jam yang sama berubah dari 80 menjadi 91. Pada periode itu, A juga menerima tambahan koleksi baru dan promosi sekolah, sedangkan B tidak. Pengelola menyatakan jam malam menyebabkan seluruh kenaikan. Tim evaluasi mengingatkan bahwa perbandingan sebelum-sesudah saja belum memisahkan pengaruh jam layanan, koleksi, promosi, dan perbedaan karakter pengunjung. Mereka mengusulkan pencatatan peminjaman, survei kebutuhan, dan perbandingan beberapa pekan tambahan.",
        "q": "Kenaikan relatif kunjungan di A dibandingkan nilai awalnya adalah …",
        "choices": [
          "35%",
          "42%",
          "50%",
          "55%",
          "66%"
        ],
        "answer": 2,
        "explain": "Kenaikannya 126−84=42 kunjungan. Dibanding nilai awal 84, persentasenya 42/84×100%=50%."
      },
      {
        "topic": "Menguji penjelasan alternatif",
        "difficulty": "Sulit",
        "stimulus": "Perpustakaan Kota menjalankan program jam buka malam selama delapan pekan di dua kawasan. Di Kawasan A, jumlah kunjungan malam naik dari rata-rata 84 menjadi 126 per pekan setelah program dibuka. Di Kawasan B, yang belum menerima program, jumlah kunjungan pada jam yang sama berubah dari 80 menjadi 91. Pada periode itu, A juga menerima tambahan koleksi baru dan promosi sekolah, sedangkan B tidak. Pengelola menyatakan jam malam menyebabkan seluruh kenaikan. Tim evaluasi mengingatkan bahwa perbandingan sebelum-sesudah saja belum memisahkan pengaruh jam layanan, koleksi, promosi, dan perbedaan karakter pengunjung. Mereka mengusulkan pencatatan peminjaman, survei kebutuhan, dan perbandingan beberapa pekan tambahan.",
        "q": "Data tambahan yang paling membantu memisahkan pengaruh jam malam dari promosi dan koleksi adalah …",
        "choices": [
          "jumlah kursi perpustakaan pada hari pertama",
          "perbandingan beberapa cabang dengan waktu pembukaan berbeda tetapi promosi dan koleksi sebanding",
          "jumlah komentar media sosial setelah program",
          "daftar buku terlaris di seluruh kota",
          "jumlah petugas yang menyukai program"
        ],
        "answer": 1,
        "explain": "Desain pembanding yang menahan faktor lain tetap sebanding membantu mengisolasi dampak jam layanan. Komentar dan popularitas tidak mengendalikan faktor perancu."
      },
      {
        "topic": "Kesimpulan hati-hati",
        "difficulty": "Sulit",
        "stimulus": "Perpustakaan Kota menjalankan program jam buka malam selama delapan pekan di dua kawasan. Di Kawasan A, jumlah kunjungan malam naik dari rata-rata 84 menjadi 126 per pekan setelah program dibuka. Di Kawasan B, yang belum menerima program, jumlah kunjungan pada jam yang sama berubah dari 80 menjadi 91. Pada periode itu, A juga menerima tambahan koleksi baru dan promosi sekolah, sedangkan B tidak. Pengelola menyatakan jam malam menyebabkan seluruh kenaikan. Tim evaluasi mengingatkan bahwa perbandingan sebelum-sesudah saja belum memisahkan pengaruh jam layanan, koleksi, promosi, dan perbedaan karakter pengunjung. Mereka mengusulkan pencatatan peminjaman, survei kebutuhan, dan perbandingan beberapa pekan tambahan.",
        "q": "Simpulan yang paling kuat berdasarkan informasi yang tersedia adalah …",
        "choices": [
          "program pasti menjadi satu-satunya penyebab kenaikan",
          "kunjungan A meningkat setelah program, tetapi penyebab kenaikannya belum dapat dipastikan",
          "Kawasan B membuktikan program tidak efektif",
          "koleksi baru tidak memiliki hubungan dengan kunjungan",
          "seluruh warga kota membutuhkan layanan malam"
        ],
        "answer": 1,
        "explain": "Data menunjukkan urutan waktu dan perubahan yang terjadi, tetapi ada faktor lain yang berubah bersamaan. Karena itu, simpulan kausal tunggal terlalu jauh."
      },
      {
        "topic": "Informasi lanjutan",
        "difficulty": "Sulit",
        "stimulus": "Perpustakaan Kota menjalankan program jam buka malam selama delapan pekan di dua kawasan. Di Kawasan A, jumlah kunjungan malam naik dari rata-rata 84 menjadi 126 per pekan setelah program dibuka. Di Kawasan B, yang belum menerima program, jumlah kunjungan pada jam yang sama berubah dari 80 menjadi 91. Pada periode itu, A juga menerima tambahan koleksi baru dan promosi sekolah, sedangkan B tidak. Pengelola menyatakan jam malam menyebabkan seluruh kenaikan. Tim evaluasi mengingatkan bahwa perbandingan sebelum-sesudah saja belum memisahkan pengaruh jam layanan, koleksi, promosi, dan perbedaan karakter pengunjung. Mereka mengusulkan pencatatan peminjaman, survei kebutuhan, dan perbandingan beberapa pekan tambahan.",
        "q": "Jika tujuan evaluasi adalah mengetahui apakah lebih banyak pengunjung benar-benar meminjam buku, indikator paling relevan adalah …",
        "choices": [
          "jumlah unggahan promosi",
          "jumlah peminjaman per pengunjung dan per periode",
          "luas bangunan",
          "jumlah judul koleksi tanpa data penggunaan",
          "lama perjalanan petugas"
        ],
        "answer": 1,
        "explain": "Kunjungan tidak otomatis berarti pemanfaatan koleksi. Rasio peminjaman per pengunjung mengukur perubahan perilaku yang dituju secara lebih langsung."
      },
      {
        "topic": "Menguji generalisasi",
        "difficulty": "Sulit",
        "stimulus": "Dinas pertanian menguji sistem irigasi pada empat petak yang lahannya hampir sama. Petak P memakai jadwal tetap dan menghasilkan 5,2 ton per hektare dengan penggunaan air 4.000 meter kubik. Petak Q menggunakan sensor kelembapan; hasilnya 5,6 ton dengan air 3.500 meter kubik. Petak R juga memakai sensor, tetapi operator terlambat memperbaiki katup bocor; hasilnya 5,1 ton dan air 4.100 meter kubik. Petak S memakai jadwal tetap, tetapi menerima pupuk tambahan yang tidak diterima petak lain; hasilnya 5,8 ton. Kepala dinas menyebut sensor selalu meningkatkan hasil dan menghemat air. Catatan teknis menunjukkan jenis tanah sedikit berbeda dan satu musim tanam belum cukup untuk mewakili variasi cuaca.",
        "q": "Petak yang paling langsung melemahkan klaim “sensor selalu menghemat air” adalah …",
        "choices": [
          "P",
          "Q",
          "R",
          "S",
          "tidak ada"
        ],
        "answer": 2,
        "explain": "Petak R menggunakan sensor tetapi memakai 4.100 meter kubik, lebih banyak daripada P yang memakai jadwal tetap. Kebocoran menjadi faktor penting yang perlu ditelaah."
      },
      {
        "topic": "Mengenali faktor perancu",
        "difficulty": "Sulit",
        "stimulus": "Dinas pertanian menguji sistem irigasi pada empat petak yang lahannya hampir sama. Petak P memakai jadwal tetap dan menghasilkan 5,2 ton per hektare dengan penggunaan air 4.000 meter kubik. Petak Q menggunakan sensor kelembapan; hasilnya 5,6 ton dengan air 3.500 meter kubik. Petak R juga memakai sensor, tetapi operator terlambat memperbaiki katup bocor; hasilnya 5,1 ton dan air 4.100 meter kubik. Petak S memakai jadwal tetap, tetapi menerima pupuk tambahan yang tidak diterima petak lain; hasilnya 5,8 ton. Kepala dinas menyebut sensor selalu meningkatkan hasil dan menghemat air. Catatan teknis menunjukkan jenis tanah sedikit berbeda dan satu musim tanam belum cukup untuk mewakili variasi cuaca.",
        "q": "Perbandingan hasil S dengan P tidak dapat mengisolasi dampak jadwal karena …",
        "choices": [
          "keduanya memakai jadwal tetap",
          "S menerima pupuk tambahan yang tidak diterima P",
          "hasil P ditulis dalam ton",
          "penggunaan air selalu sama",
          "sensor tidak digunakan di S"
        ],
        "answer": 1,
        "explain": "Pupuk tambahan berbeda bersamaan dengan petak yang dibandingkan. Perbedaan hasil dapat dipengaruhi pupuk, bukan hanya sistem irigasi."
      },
      {
        "topic": "Membaca rasio",
        "difficulty": "Sulit",
        "stimulus": "Dinas pertanian menguji sistem irigasi pada empat petak yang lahannya hampir sama. Petak P memakai jadwal tetap dan menghasilkan 5,2 ton per hektare dengan penggunaan air 4.000 meter kubik. Petak Q menggunakan sensor kelembapan; hasilnya 5,6 ton dengan air 3.500 meter kubik. Petak R juga memakai sensor, tetapi operator terlambat memperbaiki katup bocor; hasilnya 5,1 ton dan air 4.100 meter kubik. Petak S memakai jadwal tetap, tetapi menerima pupuk tambahan yang tidak diterima petak lain; hasilnya 5,8 ton. Kepala dinas menyebut sensor selalu meningkatkan hasil dan menghemat air. Catatan teknis menunjukkan jenis tanah sedikit berbeda dan satu musim tanam belum cukup untuk mewakili variasi cuaca.",
        "q": "Efisiensi hasil per 1.000 meter kubik air pada Q adalah …",
        "choices": [
          "1,2 ton",
          "1,4 ton",
          "1,6 ton",
          "1,8 ton",
          "2,0 ton"
        ],
        "answer": 2,
        "explain": "Q menghasilkan 5,6 ton dengan 3,5 ribu meter kubik. Rasio 5,6÷3,5=1,6 ton per seribu meter kubik."
      },
      {
        "topic": "Rancangan bukti",
        "difficulty": "Sulit",
        "stimulus": "Dinas pertanian menguji sistem irigasi pada empat petak yang lahannya hampir sama. Petak P memakai jadwal tetap dan menghasilkan 5,2 ton per hektare dengan penggunaan air 4.000 meter kubik. Petak Q menggunakan sensor kelembapan; hasilnya 5,6 ton dengan air 3.500 meter kubik. Petak R juga memakai sensor, tetapi operator terlambat memperbaiki katup bocor; hasilnya 5,1 ton dan air 4.100 meter kubik. Petak S memakai jadwal tetap, tetapi menerima pupuk tambahan yang tidak diterima petak lain; hasilnya 5,8 ton. Kepala dinas menyebut sensor selalu meningkatkan hasil dan menghemat air. Catatan teknis menunjukkan jenis tanah sedikit berbeda dan satu musim tanam belum cukup untuk mewakili variasi cuaca.",
        "q": "Langkah berikut yang paling kuat untuk menilai pengaruh sensor adalah …",
        "choices": [
          "mengulang uji pada lebih banyak petak dengan jenis tanah, pupuk, perawatan, dan musim yang dikendalikan atau dicatat",
          "menghapus hasil R karena tidak sesuai harapan",
          "menggunakan hasil S sebagai bukti sensor",
          "menyimpulkan dari petak dengan hasil tertinggi",
          "menghentikan pencatatan penggunaan air"
        ],
        "answer": 0,
        "explain": "Pengulangan dan pengendalian atau pencatatan faktor lain membuat perbandingan lebih adil. Menghapus data yang tidak mendukung klaim menimbulkan bias."
      },
      {
        "topic": "Menilai batas data",
        "difficulty": "Sulit",
        "stimulus": "Dinas pertanian menguji sistem irigasi pada empat petak yang lahannya hampir sama. Petak P memakai jadwal tetap dan menghasilkan 5,2 ton per hektare dengan penggunaan air 4.000 meter kubik. Petak Q menggunakan sensor kelembapan; hasilnya 5,6 ton dengan air 3.500 meter kubik. Petak R juga memakai sensor, tetapi operator terlambat memperbaiki katup bocor; hasilnya 5,1 ton dan air 4.100 meter kubik. Petak S memakai jadwal tetap, tetapi menerima pupuk tambahan yang tidak diterima petak lain; hasilnya 5,8 ton. Kepala dinas menyebut sensor selalu meningkatkan hasil dan menghemat air. Catatan teknis menunjukkan jenis tanah sedikit berbeda dan satu musim tanam belum cukup untuk mewakili variasi cuaca.",
        "q": "Mengapa data satu musim belum cukup untuk menyatakan sensor selalu meningkatkan hasil?",
        "choices": [
          "karena hasil panen tidak dapat diukur",
          "karena variasi cuaca dan kondisi lahan antarmusim dapat mengubah hasil",
          "karena semua petak harus menghasilkan angka identik",
          "karena penggunaan air tidak berkaitan dengan irigasi",
          "karena sensor hanya bekerja pada malam hari"
        ],
        "answer": 1,
        "explain": "Kata “selalu” menuntut bukti lintas kondisi. Satu musim dan sedikit petak belum mewakili perubahan cuaca, lahan, dan pengelolaan."
      },
      {
        "topic": "Proporsi dan alokasi",
        "difficulty": "Sulit",
        "stimulus": "Sebuah program bantuan belajar memiliki 120 kursi. Pendaftar dibagi ke tiga wilayah: Utara 90 orang, Tengah 150 orang, dan Selatan 60 orang. Seleksi awal memberi nilai berdasarkan tes diagnostik dan kebutuhan akses internet. Panitia menetapkan sekurang-kurangnya 30 kursi bagi tiap wilayah, lalu mengalokasikan sisa kursi secara proporsional terhadap jumlah pendaftar yang memenuhi ambang nilai. Setelah verifikasi, jumlah yang memenuhi ambang adalah 60 di Utara, 90 di Tengah, dan 30 di Selatan. Seorang panitia berpendapat seluruh kursi sebaiknya diberikan ke wilayah Tengah karena pendaftarnya paling banyak. Panitia lain menilai kebutuhan wilayah dan peluang akses harus tetap diperhitungkan. Aturan juga menyatakan kursi wilayah yang tidak terisi dapat dialihkan setelah batas waktu konfirmasi.",
        "q": "Setelah alokasi minimum 30 kursi per wilayah, kursi tersisa adalah …",
        "choices": [
          "20",
          "25",
          "30",
          "35",
          "40"
        ],
        "answer": 2,
        "explain": "Alokasi minimum memakai 3×30=90 kursi. Dari 120 kursi, tersisa 30 untuk alokasi proporsional."
      },
      {
        "topic": "Penalaran proporsional",
        "difficulty": "Sulit",
        "stimulus": "Sebuah program bantuan belajar memiliki 120 kursi. Pendaftar dibagi ke tiga wilayah: Utara 90 orang, Tengah 150 orang, dan Selatan 60 orang. Seleksi awal memberi nilai berdasarkan tes diagnostik dan kebutuhan akses internet. Panitia menetapkan sekurang-kurangnya 30 kursi bagi tiap wilayah, lalu mengalokasikan sisa kursi secara proporsional terhadap jumlah pendaftar yang memenuhi ambang nilai. Setelah verifikasi, jumlah yang memenuhi ambang adalah 60 di Utara, 90 di Tengah, dan 30 di Selatan. Seorang panitia berpendapat seluruh kursi sebaiknya diberikan ke wilayah Tengah karena pendaftarnya paling banyak. Panitia lain menilai kebutuhan wilayah dan peluang akses harus tetap diperhitungkan. Aturan juga menyatakan kursi wilayah yang tidak terisi dapat dialihkan setelah batas waktu konfirmasi.",
        "q": "Jika 30 kursi sisa dibagi menurut jumlah peserta yang memenuhi ambang, bagian Tengah adalah …",
        "choices": [
          "10",
          "12",
          "15",
          "18",
          "20"
        ],
        "answer": 2,
        "explain": "Jumlah yang memenuhi ambang 60+90+30=180. Bagian Tengah 90/180 dari 30, yaitu 15 kursi."
      },
      {
        "topic": "Menilai aturan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah program bantuan belajar memiliki 120 kursi. Pendaftar dibagi ke tiga wilayah: Utara 90 orang, Tengah 150 orang, dan Selatan 60 orang. Seleksi awal memberi nilai berdasarkan tes diagnostik dan kebutuhan akses internet. Panitia menetapkan sekurang-kurangnya 30 kursi bagi tiap wilayah, lalu mengalokasikan sisa kursi secara proporsional terhadap jumlah pendaftar yang memenuhi ambang nilai. Setelah verifikasi, jumlah yang memenuhi ambang adalah 60 di Utara, 90 di Tengah, dan 30 di Selatan. Seorang panitia berpendapat seluruh kursi sebaiknya diberikan ke wilayah Tengah karena pendaftarnya paling banyak. Panitia lain menilai kebutuhan wilayah dan peluang akses harus tetap diperhitungkan. Aturan juga menyatakan kursi wilayah yang tidak terisi dapat dialihkan setelah batas waktu konfirmasi.",
        "q": "Mengapa usul memberikan semua kursi kepada wilayah Tengah tidak mengikuti rancangan seleksi?",
        "choices": [
          "karena Tengah tidak memiliki pendaftar",
          "karena rancangan menetapkan alokasi minimum wilayah dan pembagian sisa menurut peserta yang memenuhi ambang",
          "karena kursi harus dibagi sama rata seluruh peserta",
          "karena wilayah Selatan memiliki nilai tertinggi",
          "karena bantuan belajar hanya untuk wilayah Utara"
        ],
        "answer": 1,
        "explain": "Usul tersebut mengabaikan alokasi minimum dan prinsip proporsional berdasarkan jumlah yang memenuhi ambang."
      },
      {
        "topic": "Logika kondisi",
        "difficulty": "Sulit",
        "stimulus": "Sebuah program bantuan belajar memiliki 120 kursi. Pendaftar dibagi ke tiga wilayah: Utara 90 orang, Tengah 150 orang, dan Selatan 60 orang. Seleksi awal memberi nilai berdasarkan tes diagnostik dan kebutuhan akses internet. Panitia menetapkan sekurang-kurangnya 30 kursi bagi tiap wilayah, lalu mengalokasikan sisa kursi secara proporsional terhadap jumlah pendaftar yang memenuhi ambang nilai. Setelah verifikasi, jumlah yang memenuhi ambang adalah 60 di Utara, 90 di Tengah, dan 30 di Selatan. Seorang panitia berpendapat seluruh kursi sebaiknya diberikan ke wilayah Tengah karena pendaftarnya paling banyak. Panitia lain menilai kebutuhan wilayah dan peluang akses harus tetap diperhitungkan. Aturan juga menyatakan kursi wilayah yang tidak terisi dapat dialihkan setelah batas waktu konfirmasi.",
        "q": "Jika 4 kursi Selatan tidak dikonfirmasi hingga tenggat, aturan yang paling sesuai adalah …",
        "choices": [
          "membatalkan seluruh program",
          "menahan kursi itu selamanya",
          "mengalihkan kursi yang tidak terisi setelah tenggat sesuai aturan lanjutan",
          "memberikan kursi kepada pendaftar yang belum memenuhi ambang",
          "mengubah nilai semua peserta"
        ],
        "answer": 2,
        "explain": "Aturan secara eksplisit memperbolehkan pengalihan kursi yang tidak terisi setelah batas waktu konfirmasi."
      },
      {
        "topic": "Kecukupan bukti",
        "difficulty": "Sulit",
        "stimulus": "Sebuah program bantuan belajar memiliki 120 kursi. Pendaftar dibagi ke tiga wilayah: Utara 90 orang, Tengah 150 orang, dan Selatan 60 orang. Seleksi awal memberi nilai berdasarkan tes diagnostik dan kebutuhan akses internet. Panitia menetapkan sekurang-kurangnya 30 kursi bagi tiap wilayah, lalu mengalokasikan sisa kursi secara proporsional terhadap jumlah pendaftar yang memenuhi ambang nilai. Setelah verifikasi, jumlah yang memenuhi ambang adalah 60 di Utara, 90 di Tengah, dan 30 di Selatan. Seorang panitia berpendapat seluruh kursi sebaiknya diberikan ke wilayah Tengah karena pendaftarnya paling banyak. Panitia lain menilai kebutuhan wilayah dan peluang akses harus tetap diperhitungkan. Aturan juga menyatakan kursi wilayah yang tidak terisi dapat dialihkan setelah batas waktu konfirmasi.",
        "q": "Untuk menilai apakah alokasi memperluas akses, data yang paling relevan selain jumlah pendaftar adalah …",
        "choices": [
          "jumlah peserta yang sebelumnya memiliki akses internet stabil dan tingkat penyelesaian program per wilayah",
          "warna formulir pendaftaran",
          "jumlah rapat panitia",
          "nama perangkat yang digunakan",
          "jumlah kursi di ruang rapat"
        ],
        "answer": 0,
        "explain": "Tujuan menyangkut akses dan manfaat. Kondisi akses awal serta penyelesaian program membantu menilai apakah sasaran tercapai."
      },
      {
        "topic": "Kendala kapasitas",
        "difficulty": "Sulit",
        "stimulus": "Koperasi mengirim paket bahan ke tiga sekolah menggunakan satu kendaraan berkapasitas 900 kilogram. Rute langsung ke A, B, lalu C menempuh 18, 24, dan 31 kilometer dari gudang; jarak antarsekolah berturut-turut adalah 9 kilometer dari A ke B dan 11 kilometer dari B ke C. Paket untuk A, B, dan C masing-masing berbobot 260, 310, dan 280 kilogram. Pengemudi melaporkan konsumsi bahan bakar meningkat ketika kendaraan mendekati kapasitas penuh, sedangkan jalan ke C sering macet pada pukul tujuh. Pengelola ingin mengurangi waktu dan biaya, tetapi tidak boleh mengirim sebagian paket pada hari berbeda karena bahan segar cepat rusak. Catatan jarak adalah jarak satu arah dan belum memasukkan waktu bongkar muat.",
        "q": "Berat seluruh muatan adalah …",
        "choices": [
          "750 kg",
          "800 kg",
          "850 kg",
          "900 kg",
          "950 kg"
        ],
        "answer": 2,
        "explain": "260+310+280=850 kilogram. Muatan masih di bawah kapasitas kendaraan 900 kilogram."
      },
      {
        "topic": "Menyusun rute",
        "difficulty": "Sulit",
        "stimulus": "Koperasi mengirim paket bahan ke tiga sekolah menggunakan satu kendaraan berkapasitas 900 kilogram. Rute langsung ke A, B, lalu C menempuh 18, 24, dan 31 kilometer dari gudang; jarak antarsekolah berturut-turut adalah 9 kilometer dari A ke B dan 11 kilometer dari B ke C. Paket untuk A, B, dan C masing-masing berbobot 260, 310, dan 280 kilogram. Pengemudi melaporkan konsumsi bahan bakar meningkat ketika kendaraan mendekati kapasitas penuh, sedangkan jalan ke C sering macet pada pukul tujuh. Pengelola ingin mengurangi waktu dan biaya, tetapi tidak boleh mengirim sebagian paket pada hari berbeda karena bahan segar cepat rusak. Catatan jarak adalah jarak satu arah dan belum memasukkan waktu bongkar muat.",
        "q": "Jika rute dimulai dari gudang ke A, lanjut B, C, lalu kembali ke gudang, jarak totalnya adalah …",
        "choices": [
          "62 km",
          "69 km",
          "73 km",
          "84 km",
          "95 km"
        ],
        "answer": 1,
        "explain": "Jaraknya 18+9+11+31=69 km. Pilihan B sesuai dengan jumlah seluruh ruas perjalanan."
      },
      {
        "topic": "Menguji data rute",
        "difficulty": "Sulit",
        "stimulus": "Koperasi mengirim paket bahan ke tiga sekolah menggunakan satu kendaraan berkapasitas 900 kilogram. Rute langsung ke A, B, lalu C menempuh 18, 24, dan 31 kilometer dari gudang; jarak antarsekolah berturut-turut adalah 9 kilometer dari A ke B dan 11 kilometer dari B ke C. Paket untuk A, B, dan C masing-masing berbobot 260, 310, dan 280 kilogram. Pengemudi melaporkan konsumsi bahan bakar meningkat ketika kendaraan mendekati kapasitas penuh, sedangkan jalan ke C sering macet pada pukul tujuh. Pengelola ingin mengurangi waktu dan biaya, tetapi tidak boleh mengirim sebagian paket pada hari berbeda karena bahan segar cepat rusak. Catatan jarak adalah jarak satu arah dan belum memasukkan waktu bongkar muat.",
        "q": "Informasi yang belum tersedia dan paling diperlukan untuk membandingkan rute alternatif secara waktu adalah …",
        "choices": [
          "jarak dan perkiraan waktu perjalanan antartitik pada jam pengiriman",
          "warna kendaraan",
          "jumlah paket yang dipesan minggu lalu",
          "harga bahan bakar tahun lalu saja",
          "nama pengemudi"
        ],
        "answer": 0,
        "explain": "Jarak satu arah saja belum mencakup waktu antartitik, kemacetan, dan bongkar muat. Waktu perjalanan antarrute diperlukan untuk membandingkan durasi."
      },
      {
        "topic": "Mengevaluasi trade-off",
        "difficulty": "Sulit",
        "stimulus": "Koperasi mengirim paket bahan ke tiga sekolah menggunakan satu kendaraan berkapasitas 900 kilogram. Rute langsung ke A, B, lalu C menempuh 18, 24, dan 31 kilometer dari gudang; jarak antarsekolah berturut-turut adalah 9 kilometer dari A ke B dan 11 kilometer dari B ke C. Paket untuk A, B, dan C masing-masing berbobot 260, 310, dan 280 kilogram. Pengemudi melaporkan konsumsi bahan bakar meningkat ketika kendaraan mendekati kapasitas penuh, sedangkan jalan ke C sering macet pada pukul tujuh. Pengelola ingin mengurangi waktu dan biaya, tetapi tidak boleh mengirim sebagian paket pada hari berbeda karena bahan segar cepat rusak. Catatan jarak adalah jarak satu arah dan belum memasukkan waktu bongkar muat.",
        "q": "Mengapa rute dengan jarak terpendek belum tentu menghasilkan biaya terendah?",
        "choices": [
          "karena biaya hanya dipengaruhi warna jalan",
          "karena kemacetan, konsumsi saat muatan berat, dan waktu bongkar muat ikut memengaruhi biaya",
          "karena kendaraan tidak membawa muatan",
          "karena jarak tidak pernah berkaitan dengan bahan bakar",
          "karena sekolah C selalu dapat dibatalkan"
        ],
        "answer": 1,
        "explain": "Jarak adalah salah satu komponen. Kemacetan, beban kendaraan, dan waktu operasi juga memengaruhi konsumsi serta biaya."
      },
      {
        "topic": "Kesimpulan logis",
        "difficulty": "Sulit",
        "stimulus": "Koperasi mengirim paket bahan ke tiga sekolah menggunakan satu kendaraan berkapasitas 900 kilogram. Rute langsung ke A, B, lalu C menempuh 18, 24, dan 31 kilometer dari gudang; jarak antarsekolah berturut-turut adalah 9 kilometer dari A ke B dan 11 kilometer dari B ke C. Paket untuk A, B, dan C masing-masing berbobot 260, 310, dan 280 kilogram. Pengemudi melaporkan konsumsi bahan bakar meningkat ketika kendaraan mendekati kapasitas penuh, sedangkan jalan ke C sering macet pada pukul tujuh. Pengelola ingin mengurangi waktu dan biaya, tetapi tidak boleh mengirim sebagian paket pada hari berbeda karena bahan segar cepat rusak. Catatan jarak adalah jarak satu arah dan belum memasukkan waktu bongkar muat.",
        "q": "Pernyataan yang dapat dipastikan dari data adalah …",
        "choices": [
          "muatan melebihi kapasitas kendaraan",
          "rute langsung pasti paling murah",
          "seluruh paket dapat dibawa satu perjalanan tanpa melampaui kapasitas",
          "pengiriman ke C harus dibatalkan",
          "kemacetan tidak memengaruhi jadwal"
        ],
        "answer": 2,
        "explain": "Total muatan 850 kg, lebih kecil dari kapasitas 900 kg. Data tidak cukup untuk memastikan biaya termurah atau dampak waktu."
      },
      {
        "topic": "Membandingkan perubahan",
        "difficulty": "Sulit",
        "stimulus": "Tim kesehatan sekolah membandingkan tingkat kehadiran pada 12 kelas yang mengikuti kampanye tidur cukup dan 12 kelas yang tidak mengikuti kampanye. Enam pekan kemudian, kehadiran rata-rata kelompok kampanye naik dari 91% menjadi 94%, sedangkan kelompok pembanding naik dari 92% menjadi 93%. Kelas kampanye dipilih oleh wali kelas yang secara sukarela mendaftar; mereka juga lebih sering mengirim pengingat kepada orang tua. Tidak ada pengukuran durasi tidur, dan periode pengamatan bertepatan dengan berakhirnya musim hujan. Tim menyimpulkan kampanye meningkatkan kehadiran sebesar tiga poin persentase. Seorang penelaah menyarankan agar hasil dilaporkan sebagai hubungan yang teramati, lalu diuji lagi dengan kelas yang dialokasikan secara sebanding dan pengukuran tidur yang konsisten.",
        "q": "Kenaikan kehadiran kelompok pembanding adalah …",
        "choices": [
          "1 poin persentase",
          "2 poin persentase",
          "3 poin persentase",
          "4 poin persentase",
          "5 poin persentase"
        ],
        "answer": 0,
        "explain": "Kelompok pembanding naik dari 92% menjadi 93%, sehingga kenaikannya 1 poin persentase."
      },
      {
        "topic": "Selisih perubahan",
        "difficulty": "Sulit",
        "stimulus": "Tim kesehatan sekolah membandingkan tingkat kehadiran pada 12 kelas yang mengikuti kampanye tidur cukup dan 12 kelas yang tidak mengikuti kampanye. Enam pekan kemudian, kehadiran rata-rata kelompok kampanye naik dari 91% menjadi 94%, sedangkan kelompok pembanding naik dari 92% menjadi 93%. Kelas kampanye dipilih oleh wali kelas yang secara sukarela mendaftar; mereka juga lebih sering mengirim pengingat kepada orang tua. Tidak ada pengukuran durasi tidur, dan periode pengamatan bertepatan dengan berakhirnya musim hujan. Tim menyimpulkan kampanye meningkatkan kehadiran sebesar tiga poin persentase. Seorang penelaah menyarankan agar hasil dilaporkan sebagai hubungan yang teramati, lalu diuji lagi dengan kelas yang dialokasikan secara sebanding dan pengukuran tidur yang konsisten.",
        "q": "Selisih kenaikan antara kelompok kampanye dan pembanding adalah …",
        "choices": [
          "1",
          "2",
          "3",
          "4",
          "5 poin persentase"
        ],
        "answer": 1,
        "explain": "Kelompok kampanye naik 3 poin persentase dan pembanding 1 poin. Selisih perubahan adalah 2 poin persentase."
      },
      {
        "topic": "Faktor perancu",
        "difficulty": "Sulit",
        "stimulus": "Tim kesehatan sekolah membandingkan tingkat kehadiran pada 12 kelas yang mengikuti kampanye tidur cukup dan 12 kelas yang tidak mengikuti kampanye. Enam pekan kemudian, kehadiran rata-rata kelompok kampanye naik dari 91% menjadi 94%, sedangkan kelompok pembanding naik dari 92% menjadi 93%. Kelas kampanye dipilih oleh wali kelas yang secara sukarela mendaftar; mereka juga lebih sering mengirim pengingat kepada orang tua. Tidak ada pengukuran durasi tidur, dan periode pengamatan bertepatan dengan berakhirnya musim hujan. Tim menyimpulkan kampanye meningkatkan kehadiran sebesar tiga poin persentase. Seorang penelaah menyarankan agar hasil dilaporkan sebagai hubungan yang teramati, lalu diuji lagi dengan kelas yang dialokasikan secara sebanding dan pengukuran tidur yang konsisten.",
        "q": "Faktor yang paling jelas dapat mengaburkan dampak kampanye adalah …",
        "choices": [
          "kelas memilih ikut secara sukarela dan menerima pengingat tambahan",
          "persentase dicatat dalam angka",
          "jumlah kelas kedua kelompok sama",
          "pengamatan berlangsung enam pekan",
          "kehadiran diukur pada kedua kelompok"
        ],
        "answer": 0,
        "explain": "Kesukarelaan dan pengingat tambahan dapat berkaitan dengan kehadiran. Keduanya membuat kelompok berbeda selain kampanye tidur."
      },
      {
        "topic": "Menilai kesimpulan",
        "difficulty": "Sulit",
        "stimulus": "Tim kesehatan sekolah membandingkan tingkat kehadiran pada 12 kelas yang mengikuti kampanye tidur cukup dan 12 kelas yang tidak mengikuti kampanye. Enam pekan kemudian, kehadiran rata-rata kelompok kampanye naik dari 91% menjadi 94%, sedangkan kelompok pembanding naik dari 92% menjadi 93%. Kelas kampanye dipilih oleh wali kelas yang secara sukarela mendaftar; mereka juga lebih sering mengirim pengingat kepada orang tua. Tidak ada pengukuran durasi tidur, dan periode pengamatan bertepatan dengan berakhirnya musim hujan. Tim menyimpulkan kampanye meningkatkan kehadiran sebesar tiga poin persentase. Seorang penelaah menyarankan agar hasil dilaporkan sebagai hubungan yang teramati, lalu diuji lagi dengan kelas yang dialokasikan secara sebanding dan pengukuran tidur yang konsisten.",
        "q": "Pernyataan yang paling tepat untuk menggantikan klaim kausal tim adalah …",
        "choices": [
          "kampanye terbukti menjadi satu-satunya penyebab kenaikan",
          "kehadiran kelompok kampanye naik lebih besar, tetapi rancangan ini belum memastikan kampanye sebagai penyebabnya",
          "kampanye menurunkan kehadiran",
          "tidur tidak berkaitan dengan kesehatan",
          "musim hujan menyebabkan seluruh perubahan"
        ],
        "answer": 1,
        "explain": "Perubahan lebih besar memang teramati, tetapi pemilihan sukarela, pengingat, dan perubahan musim belum dikendalikan."
      },
      {
        "topic": "Perbaikan metode",
        "difficulty": "Sulit",
        "stimulus": "Tim kesehatan sekolah membandingkan tingkat kehadiran pada 12 kelas yang mengikuti kampanye tidur cukup dan 12 kelas yang tidak mengikuti kampanye. Enam pekan kemudian, kehadiran rata-rata kelompok kampanye naik dari 91% menjadi 94%, sedangkan kelompok pembanding naik dari 92% menjadi 93%. Kelas kampanye dipilih oleh wali kelas yang secara sukarela mendaftar; mereka juga lebih sering mengirim pengingat kepada orang tua. Tidak ada pengukuran durasi tidur, dan periode pengamatan bertepatan dengan berakhirnya musim hujan. Tim menyimpulkan kampanye meningkatkan kehadiran sebesar tiga poin persentase. Seorang penelaah menyarankan agar hasil dilaporkan sebagai hubungan yang teramati, lalu diuji lagi dengan kelas yang dialokasikan secara sebanding dan pengukuran tidur yang konsisten.",
        "q": "Pengukuran tambahan yang paling sesuai dengan tujuan kampanye adalah …",
        "choices": [
          "durasi dan konsistensi tidur sebelum serta sesudah kampanye dengan metode yang sama",
          "warna poster kampanye",
          "jumlah wali kelas yang menghadiri rapat",
          "jumlah bangku kelas",
          "daftar mata pelajaran"
        ],
        "answer": 0,
        "explain": "Tanpa mengukur tidur, tidak diketahui apakah perilaku sasaran berubah. Pengukuran konsisten memungkinkan hubungan antara kampanye, tidur, dan kehadiran dianalisis."
      },
      {
        "topic": "Membaca tingkat cacat",
        "difficulty": "Sulit",
        "stimulus": "Pabrik menguji alarm otomatis pada lini produksi. Sebelum pemasangan, rata-rata terjadi 18 produk cacat per 1.000 unit pada sif pagi dan 20 pada sif malam. Setelah pemasangan, angka menjadi 12 pada pagi dan 15 pada malam. Namun, pada waktu yang sama pabrik mengganti pemasok bahan pada sif pagi saja dan menambah satu petugas pemeriksa pada sif malam. Jumlah produksi tiap sif juga berbeda: sebelum uji pagi memproduksi 8.000 unit dan malam 6.000 unit; setelah uji masing-masing 10.000 dan 5.000 unit. Manajer menyatakan alarm menurunkan cacat di semua sif. Tim mutu meminta angka cacat absolut dan persentase dihitung terpisah, lalu menyarankan uji silang agar perubahan bahan dan pemeriksaan tidak bercampur dengan dampak alarm.",
        "q": "Setelah pemasangan, jumlah cacat pada sif pagi adalah …",
        "choices": [
          "12",
          "60",
          "100",
          "120",
          "1.200"
        ],
        "answer": 3,
        "explain": "Angka 12 cacat per 1.000 unit dikalikan 10 kelompok seribu pada produksi 10.000 unit: 120 cacat."
      },
      {
        "topic": "Perbandingan tingkat",
        "difficulty": "Sulit",
        "stimulus": "Pabrik menguji alarm otomatis pada lini produksi. Sebelum pemasangan, rata-rata terjadi 18 produk cacat per 1.000 unit pada sif pagi dan 20 pada sif malam. Setelah pemasangan, angka menjadi 12 pada pagi dan 15 pada malam. Namun, pada waktu yang sama pabrik mengganti pemasok bahan pada sif pagi saja dan menambah satu petugas pemeriksa pada sif malam. Jumlah produksi tiap sif juga berbeda: sebelum uji pagi memproduksi 8.000 unit dan malam 6.000 unit; setelah uji masing-masing 10.000 dan 5.000 unit. Manajer menyatakan alarm menurunkan cacat di semua sif. Tim mutu meminta angka cacat absolut dan persentase dihitung terpisah, lalu menyarankan uji silang agar perubahan bahan dan pemeriksaan tidak bercampur dengan dampak alarm.",
        "q": "Penurunan tingkat cacat sif malam dari 20 menjadi 15 per 1.000 setara dengan …",
        "choices": [
          "10%",
          "20%",
          "25%",
          "30%",
          "35%"
        ],
        "answer": 2,
        "explain": "Penurunan 5 dari tingkat awal 20 adalah 5/20×100%=25%."
      },
      {
        "topic": "Identifikasi faktor campuran",
        "difficulty": "Sulit",
        "stimulus": "Pabrik menguji alarm otomatis pada lini produksi. Sebelum pemasangan, rata-rata terjadi 18 produk cacat per 1.000 unit pada sif pagi dan 20 pada sif malam. Setelah pemasangan, angka menjadi 12 pada pagi dan 15 pada malam. Namun, pada waktu yang sama pabrik mengganti pemasok bahan pada sif pagi saja dan menambah satu petugas pemeriksa pada sif malam. Jumlah produksi tiap sif juga berbeda: sebelum uji pagi memproduksi 8.000 unit dan malam 6.000 unit; setelah uji masing-masing 10.000 dan 5.000 unit. Manajer menyatakan alarm menurunkan cacat di semua sif. Tim mutu meminta angka cacat absolut dan persentase dihitung terpisah, lalu menyarankan uji silang agar perubahan bahan dan pemeriksaan tidak bercampur dengan dampak alarm.",
        "q": "Mengapa perubahan jumlah cacat absolut tidak cukup untuk menyimpulkan efektivitas alarm?",
        "choices": [
          "jumlah produksi berubah dan perlakuan lain juga berubah pada tiap sif",
          "angka cacat tidak dapat dihitung",
          "alarm hanya dipakai di malam hari",
          "pabrik tidak memiliki sif pagi",
          "setiap produk memiliki harga berbeda"
        ],
        "answer": 0,
        "explain": "Volume produksi berbeda sehingga jumlah absolut perlu dinormalisasi. Selain itu, pemasok dan petugas pemeriksa berubah bersamaan."
      },
      {
        "topic": "Rancangan uji silang",
        "difficulty": "Sulit",
        "stimulus": "Pabrik menguji alarm otomatis pada lini produksi. Sebelum pemasangan, rata-rata terjadi 18 produk cacat per 1.000 unit pada sif pagi dan 20 pada sif malam. Setelah pemasangan, angka menjadi 12 pada pagi dan 15 pada malam. Namun, pada waktu yang sama pabrik mengganti pemasok bahan pada sif pagi saja dan menambah satu petugas pemeriksa pada sif malam. Jumlah produksi tiap sif juga berbeda: sebelum uji pagi memproduksi 8.000 unit dan malam 6.000 unit; setelah uji masing-masing 10.000 dan 5.000 unit. Manajer menyatakan alarm menurunkan cacat di semua sif. Tim mutu meminta angka cacat absolut dan persentase dihitung terpisah, lalu menyarankan uji silang agar perubahan bahan dan pemeriksaan tidak bercampur dengan dampak alarm.",
        "q": "Uji silang yang paling informatif adalah …",
        "choices": [
          "memasang alarm pada semua lini sekaligus tanpa pencatatan",
          "mengacak lini atau periode penggunaan alarm sambil menjaga pemasok dan jumlah pemeriksa sebanding",
          "menghitung cacat hanya setelah produk dijual",
          "menghapus data sif malam",
          "membandingkan dua hari yang dipilih setelah melihat hasil"
        ],
        "answer": 1,
        "explain": "Pengacakan atau pergiliran kondisi alarm dengan faktor lain yang sebanding membantu memisahkan pengaruh alarm dari perubahan lain."
      },
      {
        "topic": "Simpulan terbatas",
        "difficulty": "Sulit",
        "stimulus": "Pabrik menguji alarm otomatis pada lini produksi. Sebelum pemasangan, rata-rata terjadi 18 produk cacat per 1.000 unit pada sif pagi dan 20 pada sif malam. Setelah pemasangan, angka menjadi 12 pada pagi dan 15 pada malam. Namun, pada waktu yang sama pabrik mengganti pemasok bahan pada sif pagi saja dan menambah satu petugas pemeriksa pada sif malam. Jumlah produksi tiap sif juga berbeda: sebelum uji pagi memproduksi 8.000 unit dan malam 6.000 unit; setelah uji masing-masing 10.000 dan 5.000 unit. Manajer menyatakan alarm menurunkan cacat di semua sif. Tim mutu meminta angka cacat absolut dan persentase dihitung terpisah, lalu menyarankan uji silang agar perubahan bahan dan pemeriksaan tidak bercampur dengan dampak alarm.",
        "q": "Bukti yang tersedia paling mendukung pernyataan …",
        "choices": [
          "tingkat cacat tercatat turun pada kedua sif setelah perubahan, tetapi dampak alarm belum terisolasi",
          "alarm pasti menyebabkan seluruh penurunan",
          "sif malam menghasilkan lebih sedikit cacat absolut sebelum uji",
          "perubahan pemasok menaikkan cacat",
          "volume produksi tidak memengaruhi interpretasi"
        ],
        "answer": 0,
        "explain": "Data menunjukkan penurunan tingkat tercatat, tetapi beberapa kondisi berubah pada waktu bersamaan sehingga sebabnya belum dapat dipastikan."
      }
    ]
  },
  "ppu": {
    "name": "Pengetahuan dan Pemahaman Umum",
    "count": 20,
    "minutes": 15,
    "note": "Makna kata, konteks, hubungan gagasan, dan pemahaman informasi umum.",
    "questions": [
      {
        "topic": "Makna istilah",
        "difficulty": "Sulit",
        "stimulus": "Dalam diskusi tentang arsip digital, seorang kurator menyatakan bahwa memindai dokumen tidak otomatis membuat pengetahuan di dalamnya mudah ditemukan. Berkas yang gambarnya jelas tetapi tidak memiliki metadata tetap sulit ditelusuri; sebaliknya, katalog yang rinci tidak dapat menolong bila hasil pindai terpotong. Karena itu, lembaga arsip perlu menyeimbangkan mutu citra, deskripsi konteks, hak akses, dan pemeliharaan format. Kurator juga mengingatkan bahwa angka “dokumen telah didigitalisasi” lebih tepat disebut ukuran keluaran daripada dampak. Dampak baru tampak ketika peneliti dapat menemukan, memahami, dan memakai dokumen secara bertanggung jawab. Digitalisasi yang berhasil bukan sekadar memindahkan kertas ke layar, melainkan menjaga hubungan antara dokumen, asal-usulnya, dan cara orang menggunakannya.",
        "q": "Dalam konteks bacaan, “metadata” paling dekat maknanya dengan …",
        "choices": [
          "keterangan terstruktur yang membantu mengenali dan menelusuri dokumen",
          "salinan fisik dokumen yang disimpan di gudang",
          "perangkat untuk memperbesar gambar",
          "izin untuk menghapus arsip lama",
          "ukuran biaya pemindaian"
        ],
        "answer": 0,
        "explain": "Metadata adalah informasi deskriptif tentang dokumen, misalnya tanggal, pencipta, subjek, atau asal-usul, yang membantu pencarian."
      },
      {
        "topic": "Hubungan gagasan",
        "difficulty": "Sulit",
        "stimulus": "Dalam diskusi tentang arsip digital, seorang kurator menyatakan bahwa memindai dokumen tidak otomatis membuat pengetahuan di dalamnya mudah ditemukan. Berkas yang gambarnya jelas tetapi tidak memiliki metadata tetap sulit ditelusuri; sebaliknya, katalog yang rinci tidak dapat menolong bila hasil pindai terpotong. Karena itu, lembaga arsip perlu menyeimbangkan mutu citra, deskripsi konteks, hak akses, dan pemeliharaan format. Kurator juga mengingatkan bahwa angka “dokumen telah didigitalisasi” lebih tepat disebut ukuran keluaran daripada dampak. Dampak baru tampak ketika peneliti dapat menemukan, memahami, dan memakai dokumen secara bertanggung jawab. Digitalisasi yang berhasil bukan sekadar memindahkan kertas ke layar, melainkan menjaga hubungan antara dokumen, asal-usulnya, dan cara orang menggunakannya.",
        "q": "Hubungan antara mutu citra dan katalog pada kalimat kedua menunjukkan bahwa …",
        "choices": [
          "salah satunya selalu cukup untuk menemukan dokumen",
          "keduanya saling melengkapi dan kelemahan salah satunya dapat menghambat akses",
          "katalog rinci membuat mutu citra tidak penting",
          "dokumen terpotong tetap mudah dipahami",
          "metadata hanya diperlukan setelah dokumen dipakai"
        ],
        "answer": 1,
        "explain": "Kalimat memberi dua contoh hambatan yang berbeda. Akses memerlukan citra yang layak sekaligus deskripsi yang dapat ditelusuri."
      },
      {
        "topic": "Membedakan keluaran dan dampak",
        "difficulty": "Sulit",
        "stimulus": "Dalam diskusi tentang arsip digital, seorang kurator menyatakan bahwa memindai dokumen tidak otomatis membuat pengetahuan di dalamnya mudah ditemukan. Berkas yang gambarnya jelas tetapi tidak memiliki metadata tetap sulit ditelusuri; sebaliknya, katalog yang rinci tidak dapat menolong bila hasil pindai terpotong. Karena itu, lembaga arsip perlu menyeimbangkan mutu citra, deskripsi konteks, hak akses, dan pemeliharaan format. Kurator juga mengingatkan bahwa angka “dokumen telah didigitalisasi” lebih tepat disebut ukuran keluaran daripada dampak. Dampak baru tampak ketika peneliti dapat menemukan, memahami, dan memakai dokumen secara bertanggung jawab. Digitalisasi yang berhasil bukan sekadar memindahkan kertas ke layar, melainkan menjaga hubungan antara dokumen, asal-usulnya, dan cara orang menggunakannya.",
        "q": "Jumlah dokumen yang dipindai disebut ukuran keluaran karena …",
        "choices": [
          "menunjukkan kegiatan yang telah dilakukan, belum membuktikan manfaat bagi pengguna",
          "mengukur seluruh dampak sosial secara langsung",
          "menunjukkan dokumen pasti dibaca",
          "mengukur mutu setiap metadata",
          "menentukan hak akses peneliti"
        ],
        "answer": 0,
        "explain": "Jumlah pemindaian adalah hasil langsung kegiatan. Dampak memerlukan bukti bahwa dokumen ditemukan, dipahami, dan digunakan."
      },
      {
        "topic": "Tujuan penulis",
        "difficulty": "Sulit",
        "stimulus": "Dalam diskusi tentang arsip digital, seorang kurator menyatakan bahwa memindai dokumen tidak otomatis membuat pengetahuan di dalamnya mudah ditemukan. Berkas yang gambarnya jelas tetapi tidak memiliki metadata tetap sulit ditelusuri; sebaliknya, katalog yang rinci tidak dapat menolong bila hasil pindai terpotong. Karena itu, lembaga arsip perlu menyeimbangkan mutu citra, deskripsi konteks, hak akses, dan pemeliharaan format. Kurator juga mengingatkan bahwa angka “dokumen telah didigitalisasi” lebih tepat disebut ukuran keluaran daripada dampak. Dampak baru tampak ketika peneliti dapat menemukan, memahami, dan memakai dokumen secara bertanggung jawab. Digitalisasi yang berhasil bukan sekadar memindahkan kertas ke layar, melainkan menjaga hubungan antara dokumen, asal-usulnya, dan cara orang menggunakannya.",
        "q": "Tujuan utama bacaan adalah …",
        "choices": [
          "menjelaskan bahwa digitalisasi arsip memerlukan mutu, konteks, akses, dan penggunaan yang bertanggung jawab",
          "mendorong semua dokumen kertas dimusnahkan",
          "membandingkan merek pemindai",
          "menolak katalog digital",
          "menetapkan tarif pemindaian"
        ],
        "answer": 0,
        "explain": "Seluruh paragraf menekankan bahwa digitalisasi lebih luas daripada memindai; bacaan tidak membahas perangkat atau tarif."
      },
      {
        "topic": "Inferensi",
        "difficulty": "Sulit",
        "stimulus": "Dalam diskusi tentang arsip digital, seorang kurator menyatakan bahwa memindai dokumen tidak otomatis membuat pengetahuan di dalamnya mudah ditemukan. Berkas yang gambarnya jelas tetapi tidak memiliki metadata tetap sulit ditelusuri; sebaliknya, katalog yang rinci tidak dapat menolong bila hasil pindai terpotong. Karena itu, lembaga arsip perlu menyeimbangkan mutu citra, deskripsi konteks, hak akses, dan pemeliharaan format. Kurator juga mengingatkan bahwa angka “dokumen telah didigitalisasi” lebih tepat disebut ukuran keluaran daripada dampak. Dampak baru tampak ketika peneliti dapat menemukan, memahami, dan memakai dokumen secara bertanggung jawab. Digitalisasi yang berhasil bukan sekadar memindahkan kertas ke layar, melainkan menjaga hubungan antara dokumen, asal-usulnya, dan cara orang menggunakannya.",
        "q": "Jika sebuah lembaga hanya melaporkan jumlah berkas hasil pindai, informasi yang belum diketahui adalah …",
        "choices": [
          "apakah pengguna dapat menemukan dan memakai dokumen dengan benar",
          "apakah pemindaian pernah dilakukan",
          "berapa jumlah berkas yang dihitung",
          "apakah kertas pernah ada",
          "apakah lembaga memiliki layar komputer"
        ],
        "answer": 0,
        "explain": "Angka keluaran tidak menunjukkan ketercarian, pemahaman, akses, maupun penggunaan dokumen."
      },
      {
        "topic": "Makna dalam konteks",
        "difficulty": "Sulit",
        "stimulus": "Istilah “kota 15 menit” sering dipakai untuk menggambarkan lingkungan tempat kebutuhan sehari-hari dapat dijangkau dalam perjalanan singkat. Namun, jarak dekat pada peta tidak selalu berarti akses yang setara. Trotoar yang terputus, penyeberangan berbahaya, biaya layanan, jam operasi, serta kondisi tubuh pengguna dapat mengubah pengalaman perjalanan. Sebuah klinik mungkin berjarak satu kilometer, tetapi tidak benar-benar terjangkau oleh lansia bila rutenya hanya memiliki tangga. Perencana kota karena itu membedakan kedekatan geografis dari keterjangkauan yang dialami. Mereka juga menyarankan agar warga dilibatkan ketika peta akses disusun, sebab data perjalanan rata-rata dapat menutupi hambatan yang dialami kelompok tertentu. Ukuran yang baik perlu menjelaskan siapa yang dapat mencapai layanan, dengan cara apa, dan pada biaya berapa.",
        "q": "“Keterjangkauan yang dialami” merujuk pada …",
        "choices": [
          "kemampuan nyata seseorang mencapai layanan dengan mempertimbangkan rute, biaya, waktu, dan kondisi pengguna",
          "jarak lurus antara dua titik pada peta",
          "jumlah gedung yang terlihat dari jalan",
          "harga rumah di pusat kota",
          "kecepatan kendaraan pribadi"
        ],
        "answer": 0,
        "explain": "Bacaan membedakan jarak geometris dari hambatan perjalanan, biaya, jam layanan, dan kondisi tubuh."
      },
      {
        "topic": "Inferensi",
        "difficulty": "Sulit",
        "stimulus": "Istilah “kota 15 menit” sering dipakai untuk menggambarkan lingkungan tempat kebutuhan sehari-hari dapat dijangkau dalam perjalanan singkat. Namun, jarak dekat pada peta tidak selalu berarti akses yang setara. Trotoar yang terputus, penyeberangan berbahaya, biaya layanan, jam operasi, serta kondisi tubuh pengguna dapat mengubah pengalaman perjalanan. Sebuah klinik mungkin berjarak satu kilometer, tetapi tidak benar-benar terjangkau oleh lansia bila rutenya hanya memiliki tangga. Perencana kota karena itu membedakan kedekatan geografis dari keterjangkauan yang dialami. Mereka juga menyarankan agar warga dilibatkan ketika peta akses disusun, sebab data perjalanan rata-rata dapat menutupi hambatan yang dialami kelompok tertentu. Ukuran yang baik perlu menjelaskan siapa yang dapat mencapai layanan, dengan cara apa, dan pada biaya berapa.",
        "q": "Peta jarak saja dapat menyesatkan karena …",
        "choices": [
          "semua layanan selalu berpindah lokasi",
          "jarak dekat belum tentu dapat ditempuh dengan aman atau sesuai kemampuan pengguna",
          "peta tidak pernah memuat jalan",
          "lansia tidak menggunakan layanan",
          "biaya tidak pernah memengaruhi akses"
        ],
        "answer": 1,
        "explain": "Contoh klinik dan tangga menunjukkan kedekatan tidak menjamin rute yang dapat digunakan."
      },
      {
        "topic": "Mengidentifikasi contoh",
        "difficulty": "Sulit",
        "stimulus": "Istilah “kota 15 menit” sering dipakai untuk menggambarkan lingkungan tempat kebutuhan sehari-hari dapat dijangkau dalam perjalanan singkat. Namun, jarak dekat pada peta tidak selalu berarti akses yang setara. Trotoar yang terputus, penyeberangan berbahaya, biaya layanan, jam operasi, serta kondisi tubuh pengguna dapat mengubah pengalaman perjalanan. Sebuah klinik mungkin berjarak satu kilometer, tetapi tidak benar-benar terjangkau oleh lansia bila rutenya hanya memiliki tangga. Perencana kota karena itu membedakan kedekatan geografis dari keterjangkauan yang dialami. Mereka juga menyarankan agar warga dilibatkan ketika peta akses disusun, sebab data perjalanan rata-rata dapat menutupi hambatan yang dialami kelompok tertentu. Ukuran yang baik perlu menjelaskan siapa yang dapat mencapai layanan, dengan cara apa, dan pada biaya berapa.",
        "q": "Situasi yang paling jelas menunjukkan kesenjangan akses adalah …",
        "choices": [
          "dua taman berjarak sama dari rumah",
          "klinik dekat tetapi hanya dapat dicapai melalui tangga oleh pengguna kursi roda",
          "layanan buka pada jam yang diumumkan",
          "peta mencantumkan nama jalan",
          "warga menggunakan lebih dari satu rute"
        ],
        "answer": 1,
        "explain": "Hambatan fisik membuat jarak yang dekat tidak berubah menjadi akses yang nyata bagi pengguna kursi roda."
      },
      {
        "topic": "Sikap penulis",
        "difficulty": "Sulit",
        "stimulus": "Istilah “kota 15 menit” sering dipakai untuk menggambarkan lingkungan tempat kebutuhan sehari-hari dapat dijangkau dalam perjalanan singkat. Namun, jarak dekat pada peta tidak selalu berarti akses yang setara. Trotoar yang terputus, penyeberangan berbahaya, biaya layanan, jam operasi, serta kondisi tubuh pengguna dapat mengubah pengalaman perjalanan. Sebuah klinik mungkin berjarak satu kilometer, tetapi tidak benar-benar terjangkau oleh lansia bila rutenya hanya memiliki tangga. Perencana kota karena itu membedakan kedekatan geografis dari keterjangkauan yang dialami. Mereka juga menyarankan agar warga dilibatkan ketika peta akses disusun, sebab data perjalanan rata-rata dapat menutupi hambatan yang dialami kelompok tertentu. Ukuran yang baik perlu menjelaskan siapa yang dapat mencapai layanan, dengan cara apa, dan pada biaya berapa.",
        "q": "Sikap penulis terhadap konsep kota 15 menit adalah …",
        "choices": [
          "mendukung gagasannya dengan catatan bahwa akses harus dinilai secara inklusif",
          "menolaknya tanpa alasan",
          "menganggap jarak peta satu-satunya ukuran",
          "menganggap semua warga memiliki pengalaman sama",
          "menyatakan layanan lokal tidak diperlukan"
        ],
        "answer": 0,
        "explain": "Penulis tidak menolak konsep kedekatan, tetapi mengingatkan ukuran akses harus mencakup hambatan dan perbedaan pengguna."
      },
      {
        "topic": "Informasi penentu",
        "difficulty": "Sulit",
        "stimulus": "Istilah “kota 15 menit” sering dipakai untuk menggambarkan lingkungan tempat kebutuhan sehari-hari dapat dijangkau dalam perjalanan singkat. Namun, jarak dekat pada peta tidak selalu berarti akses yang setara. Trotoar yang terputus, penyeberangan berbahaya, biaya layanan, jam operasi, serta kondisi tubuh pengguna dapat mengubah pengalaman perjalanan. Sebuah klinik mungkin berjarak satu kilometer, tetapi tidak benar-benar terjangkau oleh lansia bila rutenya hanya memiliki tangga. Perencana kota karena itu membedakan kedekatan geografis dari keterjangkauan yang dialami. Mereka juga menyarankan agar warga dilibatkan ketika peta akses disusun, sebab data perjalanan rata-rata dapat menutupi hambatan yang dialami kelompok tertentu. Ukuran yang baik perlu menjelaskan siapa yang dapat mencapai layanan, dengan cara apa, dan pada biaya berapa.",
        "q": "Data tambahan yang paling sesuai untuk melengkapi peta jarak adalah …",
        "choices": [
          "waktu tempuh aktual, kondisi jalur, biaya, jam layanan, dan pengalaman kelompok pengguna",
          "warna bangunan di pusat kota",
          "jumlah kendaraan yang dimiliki perencana",
          "luas peta yang dicetak",
          "nama perusahaan pembuat peta saja"
        ],
        "answer": 0,
        "explain": "Data tersebut langsung mengukur dimensi akses yang disebut dalam bacaan dan menampakkan variasi pengalaman."
      },
      {
        "topic": "Makna argumen",
        "difficulty": "Sulit",
        "stimulus": "Dalam debat mengenai bahasa di ruang publik, sebagian pihak beranggapan bahwa penggunaan istilah asing selalu membuat informasi tampak modern. Pihak lain mengusulkan agar semua istilah asing dihapus. Kedua sikap itu mengabaikan tujuan komunikasi. Istilah teknis dapat dipertahankan bila maknanya presisi dan pembaca sasaran mengenalnya; tetapi pada pengumuman layanan umum, istilah yang tidak akrab dapat menghalangi pemahaman. Padanan bahasa Indonesia pun tidak otomatis lebih jelas bila bentuknya terlalu panjang atau jarang digunakan. Penyunting perlu menilai konteks, pembaca, konsistensi, dan kemungkinan salah tafsir. Dengan demikian, pilihan kata bukan perlombaan kemurnian, melainkan keputusan praktis agar pesan akurat dan dapat diakses tanpa kehilangan makna penting.",
        "q": "Gagasan utama bacaan adalah …",
        "choices": [
          "pemilihan istilah sebaiknya didasarkan pada ketepatan makna dan pembaca sasaran",
          "semua istilah asing harus dihapus",
          "bahasa asing selalu lebih modern",
          "padanan Indonesia selalu lebih panjang",
          "pengumuman layanan tidak memerlukan penyuntingan"
        ],
        "answer": 0,
        "explain": "Bacaan menolak aturan mutlak dan mengutamakan konteks, ketepatan, konsistensi, serta keterpahaman."
      },
      {
        "topic": "Inferensi",
        "difficulty": "Sulit",
        "stimulus": "Dalam debat mengenai bahasa di ruang publik, sebagian pihak beranggapan bahwa penggunaan istilah asing selalu membuat informasi tampak modern. Pihak lain mengusulkan agar semua istilah asing dihapus. Kedua sikap itu mengabaikan tujuan komunikasi. Istilah teknis dapat dipertahankan bila maknanya presisi dan pembaca sasaran mengenalnya; tetapi pada pengumuman layanan umum, istilah yang tidak akrab dapat menghalangi pemahaman. Padanan bahasa Indonesia pun tidak otomatis lebih jelas bila bentuknya terlalu panjang atau jarang digunakan. Penyunting perlu menilai konteks, pembaca, konsistensi, dan kemungkinan salah tafsir. Dengan demikian, pilihan kata bukan perlombaan kemurnian, melainkan keputusan praktis agar pesan akurat dan dapat diakses tanpa kehilangan makna penting.",
        "q": "Untuk istilah teknis yang belum akrab bagi khalayak umum, penyunting paling mungkin …",
        "choices": [
          "memakai istilah tanpa penjelasan",
          "menambahkan padanan atau uraian singkat yang menjaga ketepatan",
          "menghapus seluruh informasi teknis",
          "mengganti istilah dengan kata yang tidak terkait",
          "mengutamakan kesan modern"
        ],
        "answer": 1,
        "explain": "Penulis mengutamakan komunikasi efektif. Penjelasan ringkas dapat menjembatani presisi teknis dan keterpahaman pembaca."
      },
      {
        "topic": "Menilai pernyataan",
        "difficulty": "Sulit",
        "stimulus": "Dalam debat mengenai bahasa di ruang publik, sebagian pihak beranggapan bahwa penggunaan istilah asing selalu membuat informasi tampak modern. Pihak lain mengusulkan agar semua istilah asing dihapus. Kedua sikap itu mengabaikan tujuan komunikasi. Istilah teknis dapat dipertahankan bila maknanya presisi dan pembaca sasaran mengenalnya; tetapi pada pengumuman layanan umum, istilah yang tidak akrab dapat menghalangi pemahaman. Padanan bahasa Indonesia pun tidak otomatis lebih jelas bila bentuknya terlalu panjang atau jarang digunakan. Penyunting perlu menilai konteks, pembaca, konsistensi, dan kemungkinan salah tafsir. Dengan demikian, pilihan kata bukan perlombaan kemurnian, melainkan keputusan praktis agar pesan akurat dan dapat diakses tanpa kehilangan makna penting.",
        "q": "Pernyataan yang paling sejalan dengan bacaan adalah …",
        "choices": [
          "kejelasan selalu berarti memakai kata paling pendek",
          "istilah asing dapat digunakan jika presisi dan dipahami pembaca yang dituju",
          "semua padanan lokal pasti mudah dimengerti",
          "konsistensi tidak penting",
          "pilihan kata tidak memengaruhi akses informasi"
        ],
        "answer": 1,
        "explain": "Bacaan menyebut istilah teknis dapat dipertahankan bila presisi dan dikenal pembaca sasaran."
      },
      {
        "topic": "Tujuan penulis",
        "difficulty": "Sulit",
        "stimulus": "Dalam debat mengenai bahasa di ruang publik, sebagian pihak beranggapan bahwa penggunaan istilah asing selalu membuat informasi tampak modern. Pihak lain mengusulkan agar semua istilah asing dihapus. Kedua sikap itu mengabaikan tujuan komunikasi. Istilah teknis dapat dipertahankan bila maknanya presisi dan pembaca sasaran mengenalnya; tetapi pada pengumuman layanan umum, istilah yang tidak akrab dapat menghalangi pemahaman. Padanan bahasa Indonesia pun tidak otomatis lebih jelas bila bentuknya terlalu panjang atau jarang digunakan. Penyunting perlu menilai konteks, pembaca, konsistensi, dan kemungkinan salah tafsir. Dengan demikian, pilihan kata bukan perlombaan kemurnian, melainkan keputusan praktis agar pesan akurat dan dapat diakses tanpa kehilangan makna penting.",
        "q": "Penulis terutama ingin …",
        "choices": [
          "mengajak pembaca menilai pilihan kata secara kontekstual",
          "menyusun daftar istilah asing yang dilarang",
          "membuktikan bahasa Indonesia tidak memiliki istilah teknis",
          "membandingkan sejarah bahasa",
          "menghapus peran penyunting"
        ],
        "answer": 0,
        "explain": "Struktur bacaan menimbang dua posisi ekstrem lalu menawarkan prinsip pemilihan istilah berdasarkan tujuan komunikasi."
      },
      {
        "topic": "Penerapan prinsip",
        "difficulty": "Sulit",
        "stimulus": "Dalam debat mengenai bahasa di ruang publik, sebagian pihak beranggapan bahwa penggunaan istilah asing selalu membuat informasi tampak modern. Pihak lain mengusulkan agar semua istilah asing dihapus. Kedua sikap itu mengabaikan tujuan komunikasi. Istilah teknis dapat dipertahankan bila maknanya presisi dan pembaca sasaran mengenalnya; tetapi pada pengumuman layanan umum, istilah yang tidak akrab dapat menghalangi pemahaman. Padanan bahasa Indonesia pun tidak otomatis lebih jelas bila bentuknya terlalu panjang atau jarang digunakan. Penyunting perlu menilai konteks, pembaca, konsistensi, dan kemungkinan salah tafsir. Dengan demikian, pilihan kata bukan perlombaan kemurnian, melainkan keputusan praktis agar pesan akurat dan dapat diakses tanpa kehilangan makna penting.",
        "q": "Pada papan petunjuk layanan publik, istilah teknis yang jarang dikenal sebaiknya …",
        "choices": [
          "dipertahankan hanya agar tampak profesional",
          "dijelaskan atau diganti dengan padanan yang akurat dan akrab bagi pengguna",
          "dihilangkan bersama informasi inti",
          "ditulis dalam bahasa asing saja",
          "diganti dengan singkatan tanpa penjelasan"
        ],
        "answer": 1,
        "explain": "Papan layanan ditujukan bagi khalayak luas. Pilihan yang akurat dan mudah dipahami paling sesuai dengan prinsip bacaan."
      },
      {
        "topic": "Memahami istilah",
        "difficulty": "Sulit",
        "stimulus": "Ketika sebuah aplikasi menampilkan rekomendasi berita, urutan yang tampak personal dapat membuat pengguna mengira semua informasi penting telah disajikan. Padahal, sistem biasanya mengoptimalkan ukuran tertentu, misalnya kemungkinan pengguna mengeklik atau lama membaca. Ukuran itu tidak identik dengan ketepatan, keragaman, atau kepentingan publik. Jika pengguna hanya berinteraksi dengan satu jenis pandangan, sistem dapat terus menyajikan materi serupa karena perilaku sebelumnya dipakai untuk memperkirakan minat berikutnya. Hal ini bukan berarti setiap rekomendasi keliru atau semua pengguna terjebak dalam ruang gema. Penilaian memerlukan pemahaman tentang tujuan sistem, pilihan pengaturan, dan kebiasaan pengguna. Literasi digital mencakup kemampuan bertanya mengapa suatu informasi muncul dan informasi apa yang mungkin tidak terlihat.",
        "q": "“Mengoptimalkan ukuran tertentu” berarti sistem …",
        "choices": [
          "diatur untuk meningkatkan hasil pada indikator yang dipilih, bukan seluruh kualitas sekaligus",
          "menjamin setiap berita benar",
          "menghapus minat pengguna",
          "menampilkan semua informasi yang ada",
          "bekerja tanpa data perilaku"
        ],
        "answer": 0,
        "explain": "Sistem dapat mengoptimalkan klik atau waktu baca. Indikator itu hanya satu sasaran dan tidak otomatis mewakili seluruh kualitas."
      },
      {
        "topic": "Inferensi",
        "difficulty": "Sulit",
        "stimulus": "Ketika sebuah aplikasi menampilkan rekomendasi berita, urutan yang tampak personal dapat membuat pengguna mengira semua informasi penting telah disajikan. Padahal, sistem biasanya mengoptimalkan ukuran tertentu, misalnya kemungkinan pengguna mengeklik atau lama membaca. Ukuran itu tidak identik dengan ketepatan, keragaman, atau kepentingan publik. Jika pengguna hanya berinteraksi dengan satu jenis pandangan, sistem dapat terus menyajikan materi serupa karena perilaku sebelumnya dipakai untuk memperkirakan minat berikutnya. Hal ini bukan berarti setiap rekomendasi keliru atau semua pengguna terjebak dalam ruang gema. Penilaian memerlukan pemahaman tentang tujuan sistem, pilihan pengaturan, dan kebiasaan pengguna. Literasi digital mencakup kemampuan bertanya mengapa suatu informasi muncul dan informasi apa yang mungkin tidak terlihat.",
        "q": "Mengapa rekomendasi serupa dapat terus muncul?",
        "choices": [
          "interaksi sebelumnya digunakan untuk memperkirakan minat berikutnya",
          "semua berita memiliki isi identik",
          "pengguna tidak pernah memilih topik",
          "sistem selalu memprioritaskan kepentingan publik",
          "algoritma tidak menggunakan riwayat"
        ],
        "answer": 0,
        "explain": "Bacaan menyebut perilaku sebelumnya menjadi masukan untuk memperkirakan minat, sehingga pola interaksi dapat berulang."
      },
      {
        "topic": "Batas klaim",
        "difficulty": "Sulit",
        "stimulus": "Ketika sebuah aplikasi menampilkan rekomendasi berita, urutan yang tampak personal dapat membuat pengguna mengira semua informasi penting telah disajikan. Padahal, sistem biasanya mengoptimalkan ukuran tertentu, misalnya kemungkinan pengguna mengeklik atau lama membaca. Ukuran itu tidak identik dengan ketepatan, keragaman, atau kepentingan publik. Jika pengguna hanya berinteraksi dengan satu jenis pandangan, sistem dapat terus menyajikan materi serupa karena perilaku sebelumnya dipakai untuk memperkirakan minat berikutnya. Hal ini bukan berarti setiap rekomendasi keliru atau semua pengguna terjebak dalam ruang gema. Penilaian memerlukan pemahaman tentang tujuan sistem, pilihan pengaturan, dan kebiasaan pengguna. Literasi digital mencakup kemampuan bertanya mengapa suatu informasi muncul dan informasi apa yang mungkin tidak terlihat.",
        "q": "Penulis menyatakan bukan berarti semua pengguna terjebak ruang gema untuk menegaskan bahwa …",
        "choices": [
          "risiko perlu dinilai, tetapi tidak boleh digeneralisasi tanpa bukti",
          "rekomendasi tidak pernah memengaruhi pengguna",
          "semua sistem rekomendasi sama",
          "pengguna tidak punya pilihan pengaturan",
          "berita personal selalu keliru"
        ],
        "answer": 0,
        "explain": "Penulis memberi batas pada klaim dan meminta penilaian berbasis tujuan sistem serta perilaku pengguna."
      },
      {
        "topic": "Penerapan literasi digital",
        "difficulty": "Sulit",
        "stimulus": "Ketika sebuah aplikasi menampilkan rekomendasi berita, urutan yang tampak personal dapat membuat pengguna mengira semua informasi penting telah disajikan. Padahal, sistem biasanya mengoptimalkan ukuran tertentu, misalnya kemungkinan pengguna mengeklik atau lama membaca. Ukuran itu tidak identik dengan ketepatan, keragaman, atau kepentingan publik. Jika pengguna hanya berinteraksi dengan satu jenis pandangan, sistem dapat terus menyajikan materi serupa karena perilaku sebelumnya dipakai untuk memperkirakan minat berikutnya. Hal ini bukan berarti setiap rekomendasi keliru atau semua pengguna terjebak dalam ruang gema. Penilaian memerlukan pemahaman tentang tujuan sistem, pilihan pengaturan, dan kebiasaan pengguna. Literasi digital mencakup kemampuan bertanya mengapa suatu informasi muncul dan informasi apa yang mungkin tidak terlihat.",
        "q": "Pertanyaan yang paling mencerminkan literasi digital menurut bacaan adalah …",
        "choices": [
          "“Mengapa berita ini direkomendasikan dan perspektif apa yang belum saya lihat?”",
          "“Berapa banyak iklan di layar?”",
          "“Apakah berita ini memiliki judul pendek?”",
          "“Siapa pengguna pertama aplikasi?”",
          "“Dapatkah saya mengabaikan semua sumber?”"
        ],
        "answer": 0,
        "explain": "Bacaan mendorong pengguna menelaah alasan kemunculan informasi dan kemungkinan informasi yang tidak ditampilkan."
      },
      {
        "topic": "Simpulan",
        "difficulty": "Sulit",
        "stimulus": "Ketika sebuah aplikasi menampilkan rekomendasi berita, urutan yang tampak personal dapat membuat pengguna mengira semua informasi penting telah disajikan. Padahal, sistem biasanya mengoptimalkan ukuran tertentu, misalnya kemungkinan pengguna mengeklik atau lama membaca. Ukuran itu tidak identik dengan ketepatan, keragaman, atau kepentingan publik. Jika pengguna hanya berinteraksi dengan satu jenis pandangan, sistem dapat terus menyajikan materi serupa karena perilaku sebelumnya dipakai untuk memperkirakan minat berikutnya. Hal ini bukan berarti setiap rekomendasi keliru atau semua pengguna terjebak dalam ruang gema. Penilaian memerlukan pemahaman tentang tujuan sistem, pilihan pengaturan, dan kebiasaan pengguna. Literasi digital mencakup kemampuan bertanya mengapa suatu informasi muncul dan informasi apa yang mungkin tidak terlihat.",
        "q": "Simpulan yang paling seimbang adalah …",
        "choices": [
          "rekomendasi membantu memilih konten tetapi ukuran sistem dan perilaku pengguna dapat membatasi ragam paparan",
          "semua rekomendasi merupakan propaganda",
          "pengguna tidak dapat mengubah pengaturan",
          "klik adalah ukuran kebenaran",
          "berita yang tidak muncul pasti tidak penting"
        ],
        "answer": 0,
        "explain": "Bacaan mengakui fungsi rekomendasi sambil menjelaskan keterbatasan indikator dan perlunya kesadaran pengguna."
      }
    ]
  },
  "pbm": {
    "name": "Pemahaman Bacaan dan Menulis",
    "count": 20,
    "minutes": 25,
    "note": "Gagasan utama, kepaduan, kalimat efektif, dan penyuntingan bacaan.",
    "questions": [
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pilih kalimat efektif.",
        "choices": [
          "Para siswa-siswa mengikuti kegiatan itu.",
          "Kegiatan tersebut diikuti para siswa.",
          "Kegiatan tersebut adalah merupakan kegiatan siswa.",
          "Banyak siswa-siswa hadir semua.",
          "Para siswa mengikuti daripada kegiatan itu."
        ],
        "answer": 1,
        "explain": "Subjek dan predikat jelas, tidak ada pengulangan jamak atau pemborosan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat yang menggunakan kata depan secara tepat adalah …",
        "choices": [
          "Buku itu disimpan diatas meja.",
          "Ia pergi ke sekolah pagi tadi.",
          "Rapat dimulai daripada pukul delapan.",
          "Kami berdiskusi diruang kelas.",
          "Surat itu di kirim kemarin."
        ],
        "answer": 1,
        "explain": "Kata depan ke ditulis terpisah dari kata tempat."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Susunan paling padu: (1) Data kemudian dianalisis. (2) Peneliti mengumpulkan sampel. (3) Hasil dipublikasikan. (4) Kesimpulan disusun.",
        "choices": [
          "1-2-4-3",
          "2-1-4-3",
          "2-4-1-3",
          "3-2-1-4",
          "4-1-2-3"
        ],
        "answer": 1,
        "explain": "Urutan proses: pengumpulan sampel, analisis, penyusunan kesimpulan, publikasi."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat yang tepat untuk melengkapi paragraf tentang konservasi adalah …",
        "choices": [
          "Karena itu, habitat perlu dijaga melalui pemantauan dan pelibatan masyarakat.",
          "Namun demikian, semua masalah selesai seketika.",
          "Dengan demikian, data tidak lagi dibutuhkan.",
          "Oleh sebab itu, penelitian sebaiknya dihentikan.",
          "Akan tetapi, konservasi hanya urusan wisata."
        ],
        "answer": 0,
        "explain": "Kalimat pertama paling logis melanjutkan pembahasan konservasi dengan tindakan yang relevan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Perbaikan paling ringkas untuk 'Demi untuk meningkatkan mutu, sekolah mengadakan pelatihan' adalah …",
        "choices": [
          "Demi untuk peningkatan mutu sekolah mengadakan pelatihan.",
          "Untuk meningkatkan mutu, sekolah mengadakan pelatihan.",
          "Demi agar mutu meningkat, sekolah mengadakan pelatihan.",
          "Untuk demi mutu, sekolah mengadakan pelatihan.",
          "Sekolah mengadakan pelatihan demi untuk mutu."
        ],
        "answer": 1,
        "explain": "Demi dan untuk tidak perlu digunakan bersamaan; bentuk ini ringkas dan efektif."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat dengan keparalelan bentuk adalah …",
        "choices": [
          "Program itu meliputi membaca, menulis, dan diskusi.",
          "Program itu meliputi membaca, menulis, dan berdiskusi.",
          "Program itu meliputi pembacaan, menulis, dan diskusi.",
          "Program itu meliputi baca, penulisan, dan berdiskusi.",
          "Program itu meliputi membaca, tulisan, dan diskusi."
        ],
        "answer": 1,
        "explain": "Ketiga unsur menggunakan bentuk verba berimbuhan yang sejajar."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Penulisan huruf kapital yang tepat …",
        "choices": [
          "Ia tinggal di kabupaten tapanuli utara.",
          "Ia tinggal di Kabupaten Tapanuli Utara.",
          "Ia tinggal di Kabupaten tapanuli Utara.",
          "Ia tinggal di kabupaten Tapanuli utara.",
          "Ia tinggal di kabupaten Tapanuli Utara."
        ],
        "answer": 1,
        "explain": "Nama geografi dan unsur nama administratif ditulis dengan huruf kapital."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat yang paling logis adalah …",
        "choices": [
          "Waktu dan tempat kami persilakan.",
          "Kepada hadirin dipersilakan berdiri.",
          "Bapak kepala sekolah kami persilakan menyampaikan sambutan.",
          "Untuk mempersingkat waktu, waktu dipersingkat.",
          "Para peserta-peserta dimohon masuk."
        ],
        "answer": 2,
        "explain": "Yang dipersilakan adalah orangnya, bukan waktu atau tempat."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata penghubung yang menyatakan sebab adalah …",
        "choices": [
          "Meskipun",
          "Agar",
          "Karena",
          "Kemudian",
          "Sedangkan"
        ],
        "answer": 2,
        "explain": "Karena menyatakan hubungan sebab."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat utama paling tepat untuk paragraf tentang literasi digital …",
        "choices": [
          "Aplikasi tertentu memiliki warna menarik.",
          "Literasi digital mencakup kemampuan menilai informasi secara kritis.",
          "Telepon pintar memiliki beragam ukuran.",
          "Sebagian orang membeli perangkat baru.",
          "Jaringan internet memakai kabel."
        ],
        "answer": 1,
        "explain": "Kalimat tersebut memuat gagasan umum yang dapat dijelaskan oleh rincian lain."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pilih penulisan kata serapan yang baku …",
        "choices": [
          "Aktifitas",
          "Analisa",
          "Praktik",
          "Resiko",
          "Ijin"
        ],
        "answer": 2,
        "explain": "Bentuk baku adalah praktik; bentuk lainnya aktivitas, analisis, risiko, izin."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat yang memiliki subjek jelas adalah …",
        "choices": [
          "Bagi peserta yang terlambat harap melapor.",
          "Dalam penelitian ini membahas polusi udara.",
          "Peneliti mengukur kualitas air setiap pekan.",
          "Kepada warga diminta menjaga kebersihan.",
          "Untuk mengatasi masalah membutuhkan biaya."
        ],
        "answer": 2,
        "explain": "Subjeknya Peneliti dan predikatnya mengukur."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat yang tepat memakai tanda koma …",
        "choices": [
          "Jika hujan turun kegiatan dipindahkan.",
          "Jika hujan turun, kegiatan dipindahkan.",
          "Jika, hujan turun kegiatan dipindahkan.",
          "Jika hujan, turun kegiatan dipindahkan.",
          "Jika hujan turun kegiatan, dipindahkan."
        ],
        "answer": 1,
        "explain": "Anak kalimat yang mendahului induk kalimat dipisahkan dengan koma."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata rujukan 'hal tersebut' sebaiknya merujuk pada …",
        "choices": [
          "Gagasan atau peristiwa yang telah disebut sebelumnya",
          "Informasi yang belum muncul",
          "Judul teks saja",
          "Pembaca",
          "Penulis secara pribadi"
        ],
        "answer": 0,
        "explain": "Kata rujukan harus memiliki acuan yang jelas pada bagian sebelumnya."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat yang paling tepat untuk menggabungkan 'Sampel diuji di laboratorium. Hasilnya dibandingkan dengan standar.' adalah …",
        "choices": [
          "Sampel diuji di laboratorium, dan hasilnya dibandingkan dengan standar.",
          "Sampel diuji di laboratorium hasilnya dibandingkan standar.",
          "Sampel diuji laboratorium yang hasil dibanding standar.",
          "Hasil sampel laboratorium dibandingkan dan diuji standar.",
          "Sampel diuji, di laboratorium dan hasil dibandingkan."
        ],
        "answer": 0,
        "explain": "Konjungsi dan menghubungkan dua klausa setara secara jelas."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Paragraf padu ditandai oleh …",
        "choices": [
          "Setiap kalimat membahas topik berbeda",
          "Hubungan gagasan logis dan saling mendukung",
          "Semua kalimat harus sama panjang",
          "Tidak menggunakan konjungsi",
          "Mengulang satu kalimat terus-menerus"
        ],
        "answer": 1,
        "explain": "Kepaduan dibangun melalui kesinambungan makna dan hubungan logis."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Bentuk pasif yang tepat dari 'Tim mengevaluasi program itu' adalah …",
        "choices": [
          "Program itu mengevaluasi tim.",
          "Program itu dievaluasi oleh tim.",
          "Tim dievaluasi program itu.",
          "Program dievaluasikan tim oleh.",
          "Dievaluasi tim program itu."
        ],
        "answer": 1,
        "explain": "Objek kalimat aktif menjadi subjek dalam bentuk pasif."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat tidak efektif karena pleonasme adalah …",
        "choices": [
          "Ia turun ke bawah untuk memeriksa saluran.",
          "Ia memeriksa saluran air.",
          "Petugas mencatat hasil pengukuran.",
          "Warga mengikuti rapat.",
          "Data disimpan secara berkala."
        ],
        "answer": 0,
        "explain": "Turun sudah bermakna bergerak ke bawah; ke bawah menjadi pengulangan makna."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Penempatan kalimat penjelas yang baik adalah …",
        "choices": [
          "Sebelum gagasan utama tanpa hubungan",
          "Setelah gagasan utama dan memberi rincian relevan",
          "Di luar topik paragraf",
          "Mengulang judul",
          "Mengganti semua simpulan"
        ],
        "answer": 1,
        "explain": "Kalimat penjelas mendukung atau menguraikan gagasan utama."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Judul paling sesuai untuk paragraf yang membahas manfaat, risiko, dan tata kelola energi surya adalah …",
        "choices": [
          "Matahari Terbit Setiap Hari",
          "Energi Surya: Peluang dan Tantangan Pengelolaannya",
          "Sejarah Semua Pembangkit",
          "Cuaca dan Pakaian",
          "Cara Membeli Panel Termurah"
        ],
        "answer": 1,
        "explain": "Judul merangkum cakupan utama secara spesifik dan seimbang."
      }
    ]
  },
  "pk": {
    "name": "Pengetahuan Kuantitatif",
    "count": 20,
    "minutes": 20,
    "note": "Aritmetika, rasio, aljabar, geometri, data, dan kuantifikasi.",
    "questions": [
      {
        "topic": "Laju dan waktu",
        "difficulty": "Sulit",
        "stimulus": "Sebuah percetakan sekolah menerima pesanan 1.200 buku panduan. Mesin A mencetak 240 buku per jam, tetapi setiap mulai bekerja memerlukan persiapan 20 menit. Mesin B mencetak 180 buku per jam dengan persiapan 10 menit. Jika kedua mesin digunakan bersamaan, biaya operasi per jam A adalah Rp90.000 dan B Rp70.000. Pesanan dapat dibagi di antara mesin, tetapi buku dari kedua mesin harus melewati pemeriksaan akhir yang mampu memeriksa 300 buku per jam. Pemeriksaan baru dimulai setelah buku dari mesin terkait selesai dicetak. Sekolah memberi batas waktu empat jam sejak persiapan dimulai dan ingin menghindari lembur. Pengelola perlu menentukan apakah memakai satu mesin atau keduanya, serta membedakan waktu cetak dari waktu pemeriksaan.",
        "q": "Waktu total mesin A untuk mencetak sendiri 1.200 buku, termasuk persiapan, adalah …",
        "choices": [
          "4 jam 20 menit",
          "5 jam",
          "5 jam 20 menit",
          "5 jam 40 menit",
          "6 jam"
        ],
        "answer": 2,
        "explain": "Waktu cetak 1.200/240=5 jam. Ditambah persiapan 20 menit menjadi 5 jam 20 menit."
      },
      {
        "topic": "Perbandingan biaya",
        "difficulty": "Sulit",
        "stimulus": "Sebuah percetakan sekolah menerima pesanan 1.200 buku panduan. Mesin A mencetak 240 buku per jam, tetapi setiap mulai bekerja memerlukan persiapan 20 menit. Mesin B mencetak 180 buku per jam dengan persiapan 10 menit. Jika kedua mesin digunakan bersamaan, biaya operasi per jam A adalah Rp90.000 dan B Rp70.000. Pesanan dapat dibagi di antara mesin, tetapi buku dari kedua mesin harus melewati pemeriksaan akhir yang mampu memeriksa 300 buku per jam. Pemeriksaan baru dimulai setelah buku dari mesin terkait selesai dicetak. Sekolah memberi batas waktu empat jam sejak persiapan dimulai dan ingin menghindari lembur. Pengelola perlu menentukan apakah memakai satu mesin atau keduanya, serta membedakan waktu cetak dari waktu pemeriksaan.",
        "q": "Jika A dan B masing-masing beroperasi satu jam penuh, biaya gabungannya adalah …",
        "choices": [
          "Rp140.000",
          "Rp150.000",
          "Rp160.000",
          "Rp170.000",
          "Rp180.000"
        ],
        "answer": 2,
        "explain": "Rp90.000+Rp70.000=Rp160.000 untuk satu jam operasi masing-masing."
      },
      {
        "topic": "Kapasitas pemeriksaan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah percetakan sekolah menerima pesanan 1.200 buku panduan. Mesin A mencetak 240 buku per jam, tetapi setiap mulai bekerja memerlukan persiapan 20 menit. Mesin B mencetak 180 buku per jam dengan persiapan 10 menit. Jika kedua mesin digunakan bersamaan, biaya operasi per jam A adalah Rp90.000 dan B Rp70.000. Pesanan dapat dibagi di antara mesin, tetapi buku dari kedua mesin harus melewati pemeriksaan akhir yang mampu memeriksa 300 buku per jam. Pemeriksaan baru dimulai setelah buku dari mesin terkait selesai dicetak. Sekolah memberi batas waktu empat jam sejak persiapan dimulai dan ingin menghindari lembur. Pengelola perlu menentukan apakah memakai satu mesin atau keduanya, serta membedakan waktu cetak dari waktu pemeriksaan.",
        "q": "Jika 1.200 buku harus diperiksa satu per satu setelah pencetakan, waktu pemeriksaan minimumnya adalah …",
        "choices": [
          "3 jam",
          "4 jam",
          "5 jam",
          "6 jam",
          "7 jam"
        ],
        "answer": 1,
        "explain": "Kapasitas 300 buku per jam, sehingga 1.200/300=4 jam pemeriksaan."
      },
      {
        "topic": "Menguji kelayakan jadwal",
        "difficulty": "Sulit",
        "stimulus": "Sebuah percetakan sekolah menerima pesanan 1.200 buku panduan. Mesin A mencetak 240 buku per jam, tetapi setiap mulai bekerja memerlukan persiapan 20 menit. Mesin B mencetak 180 buku per jam dengan persiapan 10 menit. Jika kedua mesin digunakan bersamaan, biaya operasi per jam A adalah Rp90.000 dan B Rp70.000. Pesanan dapat dibagi di antara mesin, tetapi buku dari kedua mesin harus melewati pemeriksaan akhir yang mampu memeriksa 300 buku per jam. Pemeriksaan baru dimulai setelah buku dari mesin terkait selesai dicetak. Sekolah memberi batas waktu empat jam sejak persiapan dimulai dan ingin menghindari lembur. Pengelola perlu menentukan apakah memakai satu mesin atau keduanya, serta membedakan waktu cetak dari waktu pemeriksaan.",
        "q": "Kesimpulan yang benar untuk batas empat jam adalah …",
        "choices": [
          "A sendiri pasti menyelesaikan cetak dan pemeriksaan",
          "waktu cetak A sendiri sudah melampaui batas sebelum pemeriksaan",
          "B sendiri selalu lebih cepat dari A",
          "pemeriksaan tidak membutuhkan waktu",
          "pesanan dapat selesai dalam empat jam dengan A tanpa pemeriksaan"
        ],
        "answer": 1,
        "explain": "A sendiri perlu 5 jam 20 menit termasuk persiapan hanya untuk mencetak. Pemeriksaan menambah waktu, jadi batas empat jam tidak mungkin terpenuhi."
      },
      {
        "topic": "Sistem persamaan",
        "difficulty": "Sulit",
        "stimulus": "Panitia kegiatan menjual tiket reguler dan pelajar. Pada hari pertama, 80 tiket reguler dan 120 tiket pelajar menghasilkan penerimaan Rp13.200.000. Pada hari kedua, 110 tiket reguler dan 90 tiket pelajar menghasilkan Rp15.300.000. Harga satu tiket tetap selama dua hari dan semua tiket terjual. Untuk acara tambahan, panitia berencana memberi potongan 10% hanya pada tiket pelajar, sementara harga reguler tidak berubah. Biaya tetap kegiatan Rp4.500.000 dan biaya variabel Rp25.000 untuk setiap pengunjung. Kapasitas gedung 250 orang. Panitia ingin mengetahui harga satuan dan penerimaan bersih jika acara tambahan menjual 100 tiket reguler serta 120 tiket pelajar setelah potongan, tanpa melampaui kapasitas.",
        "q": "Harga tiket reguler adalah …",
        "choices": [
          "Rp60.000",
          "Rp75.000",
          "Rp90.000",
          "Rp108.000",
          "Rp120.000"
        ],
        "answer": 3,
        "explain": "Misalkan R dan P dalam ribuan rupiah. 80R+120P=13.200 dan 110R+90P=15.300. Persamaan pertama disederhanakan menjadi 2R+3P=330; eliminasi memberi R=108 dan P=38."
      },
      {
        "topic": "Diskon persentase",
        "difficulty": "Sulit",
        "stimulus": "Panitia kegiatan menjual tiket reguler dan pelajar. Pada hari pertama, 80 tiket reguler dan 120 tiket pelajar menghasilkan penerimaan Rp13.200.000. Pada hari kedua, 110 tiket reguler dan 90 tiket pelajar menghasilkan Rp15.300.000. Harga satu tiket tetap selama dua hari dan semua tiket terjual. Untuk acara tambahan, panitia berencana memberi potongan 10% hanya pada tiket pelajar, sementara harga reguler tidak berubah. Biaya tetap kegiatan Rp4.500.000 dan biaya variabel Rp25.000 untuk setiap pengunjung. Kapasitas gedung 250 orang. Panitia ingin mengetahui harga satuan dan penerimaan bersih jika acara tambahan menjual 100 tiket reguler serta 120 tiket pelajar setelah potongan, tanpa melampaui kapasitas.",
        "q": "Harga tiket pelajar setelah potongan 10% adalah …",
        "choices": [
          "Rp30.000",
          "Rp34.200",
          "Rp38.000",
          "Rp42.000",
          "Rp45.000"
        ],
        "answer": 1,
        "explain": "Harga pelajar Rp38.000. Setelah potongan 10%, harganya 90%×38.000=Rp34.200."
      },
      {
        "topic": "Penerimaan dan biaya",
        "difficulty": "Sulit",
        "stimulus": "Panitia kegiatan menjual tiket reguler dan pelajar. Pada hari pertama, 80 tiket reguler dan 120 tiket pelajar menghasilkan penerimaan Rp13.200.000. Pada hari kedua, 110 tiket reguler dan 90 tiket pelajar menghasilkan Rp15.300.000. Harga satu tiket tetap selama dua hari dan semua tiket terjual. Untuk acara tambahan, panitia berencana memberi potongan 10% hanya pada tiket pelajar, sementara harga reguler tidak berubah. Biaya tetap kegiatan Rp4.500.000 dan biaya variabel Rp25.000 untuk setiap pengunjung. Kapasitas gedung 250 orang. Panitia ingin mengetahui harga satuan dan penerimaan bersih jika acara tambahan menjual 100 tiket reguler serta 120 tiket pelajar setelah potongan, tanpa melampaui kapasitas.",
        "q": "Penerimaan acara tambahan sebelum biaya adalah …",
        "choices": [
          "Rp14.100.000",
          "Rp14.400.000",
          "Rp14.700.000",
          "Rp14.904.000",
          "Rp15.200.000"
        ],
        "answer": 3,
        "explain": "100×Rp108.000 + 120×Rp34.200 = Rp10.800.000+Rp4.104.000=Rp14.904.000."
      },
      {
        "topic": "Kendala kapasitas",
        "difficulty": "Sulit",
        "stimulus": "Panitia kegiatan menjual tiket reguler dan pelajar. Pada hari pertama, 80 tiket reguler dan 120 tiket pelajar menghasilkan penerimaan Rp13.200.000. Pada hari kedua, 110 tiket reguler dan 90 tiket pelajar menghasilkan Rp15.300.000. Harga satu tiket tetap selama dua hari dan semua tiket terjual. Untuk acara tambahan, panitia berencana memberi potongan 10% hanya pada tiket pelajar, sementara harga reguler tidak berubah. Biaya tetap kegiatan Rp4.500.000 dan biaya variabel Rp25.000 untuk setiap pengunjung. Kapasitas gedung 250 orang. Panitia ingin mengetahui harga satuan dan penerimaan bersih jika acara tambahan menjual 100 tiket reguler serta 120 tiket pelajar setelah potongan, tanpa melampaui kapasitas.",
        "q": "Rencana 100 reguler dan 120 pelajar memenuhi kapasitas karena …",
        "choices": [
          "jumlahnya 220, kurang dari batas 250",
          "jumlahnya tepat 250",
          "jumlahnya 270",
          "jumlahnya 300",
          "harga pelajar turun"
        ],
        "answer": 0,
        "explain": "Total pengunjung 100+120=220 orang, sehingga masih 30 kursi di bawah kapasitas."
      },
      {
        "topic": "Konsumsi energi",
        "difficulty": "Sulit",
        "stimulus": "Laboratorium menguji dua metode pendinginan sampel. Metode X memerlukan 18 menit per sampel dan dapat berjalan pada dua perangkat. Metode Y memerlukan 12 menit per sampel tetapi hanya satu perangkat yang tersedia. Setiap perangkat perlu kalibrasi awal 15 menit. Laboratorium memiliki 72 sampel, dan tiap sampel harus diproses tepat satu kali. Dua petugas dapat bekerja paralel, tetapi satu petugas hanya boleh mengoperasikan satu perangkat pada satu waktu. Metode X menghabiskan 0,4 kWh per sampel, sedangkan Y menghabiskan 0,7 kWh. Batas energi untuk seluruh pekerjaan adalah 40 kWh. Kepala lab ingin meminimalkan waktu penyelesaian tanpa melampaui batas energi; mutu hasil kedua metode dianggap setara berdasarkan uji pendahuluan.",
        "q": "Jika semua 72 sampel diproses dengan X, energi yang digunakan adalah …",
        "choices": [
          "24,8 kWh",
          "26,8 kWh",
          "28,8 kWh",
          "30,8 kWh",
          "32,8 kWh"
        ],
        "answer": 2,
        "explain": "72×0,4=28,8 kWh, masih di bawah batas 40 kWh."
      },
      {
        "topic": "Waktu minimum sederhana",
        "difficulty": "Sulit",
        "stimulus": "Laboratorium menguji dua metode pendinginan sampel. Metode X memerlukan 18 menit per sampel dan dapat berjalan pada dua perangkat. Metode Y memerlukan 12 menit per sampel tetapi hanya satu perangkat yang tersedia. Setiap perangkat perlu kalibrasi awal 15 menit. Laboratorium memiliki 72 sampel, dan tiap sampel harus diproses tepat satu kali. Dua petugas dapat bekerja paralel, tetapi satu petugas hanya boleh mengoperasikan satu perangkat pada satu waktu. Metode X menghabiskan 0,4 kWh per sampel, sedangkan Y menghabiskan 0,7 kWh. Batas energi untuk seluruh pekerjaan adalah 40 kWh. Kepala lab ingin meminimalkan waktu penyelesaian tanpa melampaui batas energi; mutu hasil kedua metode dianggap setara berdasarkan uji pendahuluan.",
        "q": "Jika semua sampel diproses dengan Y pada satu perangkat, waktu termasuk kalibrasi adalah …",
        "choices": [
          "14 jam 24 menit",
          "14 jam 39 menit",
          "15 jam",
          "15 jam 15 menit",
          "16 jam"
        ],
        "answer": 1,
        "explain": "72×12=864 menit atau 14 jam 24 menit. Tambahkan kalibrasi 15 menit menjadi 14 jam 39 menit."
      },
      {
        "topic": "Batas energi",
        "difficulty": "Sulit",
        "stimulus": "Laboratorium menguji dua metode pendinginan sampel. Metode X memerlukan 18 menit per sampel dan dapat berjalan pada dua perangkat. Metode Y memerlukan 12 menit per sampel tetapi hanya satu perangkat yang tersedia. Setiap perangkat perlu kalibrasi awal 15 menit. Laboratorium memiliki 72 sampel, dan tiap sampel harus diproses tepat satu kali. Dua petugas dapat bekerja paralel, tetapi satu petugas hanya boleh mengoperasikan satu perangkat pada satu waktu. Metode X menghabiskan 0,4 kWh per sampel, sedangkan Y menghabiskan 0,7 kWh. Batas energi untuk seluruh pekerjaan adalah 40 kWh. Kepala lab ingin meminimalkan waktu penyelesaian tanpa melampaui batas energi; mutu hasil kedua metode dianggap setara berdasarkan uji pendahuluan.",
        "q": "Jika x sampel memakai X dan sisanya Y, syarat energi dapat ditulis …",
        "choices": [
          "0,4x+0,7(72−x)≤40",
          "0,4x+0,7x≤40",
          "0,7x+0,4(72+x)≤40",
          "x+72≤40",
          "0,4(72−x)≤40"
        ],
        "answer": 0,
        "explain": "Energi X adalah 0,4x dan energi Y untuk 72−x sampel adalah 0,7(72−x); jumlahnya tidak boleh lebih dari 40."
      },
      {
        "topic": "Menilai pilihan",
        "difficulty": "Sulit",
        "stimulus": "Laboratorium menguji dua metode pendinginan sampel. Metode X memerlukan 18 menit per sampel dan dapat berjalan pada dua perangkat. Metode Y memerlukan 12 menit per sampel tetapi hanya satu perangkat yang tersedia. Setiap perangkat perlu kalibrasi awal 15 menit. Laboratorium memiliki 72 sampel, dan tiap sampel harus diproses tepat satu kali. Dua petugas dapat bekerja paralel, tetapi satu petugas hanya boleh mengoperasikan satu perangkat pada satu waktu. Metode X menghabiskan 0,4 kWh per sampel, sedangkan Y menghabiskan 0,7 kWh. Batas energi untuk seluruh pekerjaan adalah 40 kWh. Kepala lab ingin meminimalkan waktu penyelesaian tanpa melampaui batas energi; mutu hasil kedua metode dianggap setara berdasarkan uji pendahuluan.",
        "q": "Alasan memakai Y untuk semua sampel tidak otomatis menjadi pilihan tercepat adalah …",
        "choices": [
          "Y hanya memiliki satu perangkat, sementara X dapat berjalan pada dua perangkat",
          "Y menghabiskan energi lebih sedikit",
          "kalibrasi X berlangsung lebih lama dari seluruh proses",
          "jumlah sampel berubah",
          "mutu X dinyatakan tidak setara"
        ],
        "answer": 0,
        "explain": "Waktu total dipengaruhi kapasitas paralel, bukan hanya durasi per sampel. Dua perangkat X dapat memproses beberapa sampel bersamaan."
      },
      {
        "topic": "Memodelkan stok",
        "difficulty": "Sulit",
        "stimulus": "Sebuah toko perlengkapan sekolah mengemas dua jenis paket. Paket A berisi 3 buku tulis dan 2 pena; biaya bahan Rp19.000. Paket B berisi 2 buku tulis dan 5 pena; biaya bahan Rp26.000. Harga beli satu buku tulis Rp5.000 dan satu pena Rp2.000. Toko mempunyai persediaan 240 buku tulis dan 300 pena untuk membuat paket, tetapi harus menyisakan sekurang-kurangnya 30 buku tulis untuk penjualan satuan. Permintaan paket A paling banyak 50 dan paket B paling banyak 40. Keuntungan kotor per paket A Rp7.000 dan per paket B Rp8.000. Pengelola ingin menentukan kombinasi produksi dengan keuntungan terbesar, sambil memastikan penggunaan stok tidak melewati batas dan permintaan maksimum.",
        "q": "Jika dibuat a paket A dan b paket B, batas buku tulis yang benar adalah …",
        "choices": [
          "3a+2b≤210",
          "3a+2b≤240",
          "2a+5b≤270",
          "a+b≤210",
          "3a+2b≥210"
        ],
        "answer": 0,
        "explain": "Dari 240 buku, minimal 30 harus disisakan untuk penjualan satuan. Jadi maksimal dipakai 210 buku: 3a+2b≤210."
      },
      {
        "topic": "Memodelkan pena",
        "difficulty": "Sulit",
        "stimulus": "Sebuah toko perlengkapan sekolah mengemas dua jenis paket. Paket A berisi 3 buku tulis dan 2 pena; biaya bahan Rp19.000. Paket B berisi 2 buku tulis dan 5 pena; biaya bahan Rp26.000. Harga beli satu buku tulis Rp5.000 dan satu pena Rp2.000. Toko mempunyai persediaan 240 buku tulis dan 300 pena untuk membuat paket, tetapi harus menyisakan sekurang-kurangnya 30 buku tulis untuk penjualan satuan. Permintaan paket A paling banyak 50 dan paket B paling banyak 40. Keuntungan kotor per paket A Rp7.000 dan per paket B Rp8.000. Pengelola ingin menentukan kombinasi produksi dengan keuntungan terbesar, sambil memastikan penggunaan stok tidak melewati batas dan permintaan maksimum.",
        "q": "Batas penggunaan pena yang benar adalah …",
        "choices": [
          "2a+5b≤300",
          "5a+2b≤300",
          "3a+2b≤300",
          "a+b≤300",
          "2a+5b≥300"
        ],
        "answer": 0,
        "explain": "Setiap A memakai 2 pena dan setiap B memakai 5 pena, dengan stok 300."
      },
      {
        "topic": "Menghitung keuntungan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah toko perlengkapan sekolah mengemas dua jenis paket. Paket A berisi 3 buku tulis dan 2 pena; biaya bahan Rp19.000. Paket B berisi 2 buku tulis dan 5 pena; biaya bahan Rp26.000. Harga beli satu buku tulis Rp5.000 dan satu pena Rp2.000. Toko mempunyai persediaan 240 buku tulis dan 300 pena untuk membuat paket, tetapi harus menyisakan sekurang-kurangnya 30 buku tulis untuk penjualan satuan. Permintaan paket A paling banyak 50 dan paket B paling banyak 40. Keuntungan kotor per paket A Rp7.000 dan per paket B Rp8.000. Pengelola ingin menentukan kombinasi produksi dengan keuntungan terbesar, sambil memastikan penggunaan stok tidak melewati batas dan permintaan maksimum.",
        "q": "Keuntungan jika toko membuat 40 paket A dan 30 paket B adalah …",
        "choices": [
          "Rp440.000",
          "Rp480.000",
          "Rp520.000",
          "Rp560.000",
          "Rp600.000"
        ],
        "answer": 2,
        "explain": "40×Rp7.000 + 30×Rp8.000 = Rp280.000+Rp240.000=Rp520.000. Stok buku 180 dan pena 230, sehingga kombinasi layak."
      },
      {
        "topic": "Memeriksa kelayakan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah toko perlengkapan sekolah mengemas dua jenis paket. Paket A berisi 3 buku tulis dan 2 pena; biaya bahan Rp19.000. Paket B berisi 2 buku tulis dan 5 pena; biaya bahan Rp26.000. Harga beli satu buku tulis Rp5.000 dan satu pena Rp2.000. Toko mempunyai persediaan 240 buku tulis dan 300 pena untuk membuat paket, tetapi harus menyisakan sekurang-kurangnya 30 buku tulis untuk penjualan satuan. Permintaan paket A paling banyak 50 dan paket B paling banyak 40. Keuntungan kotor per paket A Rp7.000 dan per paket B Rp8.000. Pengelola ingin menentukan kombinasi produksi dengan keuntungan terbesar, sambil memastikan penggunaan stok tidak melewati batas dan permintaan maksimum.",
        "q": "Kombinasi 50 paket A dan 40 paket B tidak dapat diproduksi karena …",
        "choices": [
          "memerlukan 230 pena, lebih dari stok",
          "memerlukan 230 buku, lebih dari batas 210",
          "permintaan paket A terlampaui",
          "keuntungan bernilai negatif",
          "jumlah paket kurang dari 30"
        ],
        "answer": 1,
        "explain": "Kebutuhan buku 3×50+2×40=230, sedangkan batas penggunaan hanya 210. Kebutuhan pena 300 tepat sesuai stok."
      },
      {
        "topic": "Persentase dan jumlah",
        "difficulty": "Sulit",
        "stimulus": "Sebuah klinik mengatur jadwal pemeriksaan untuk 180 pasien. Ruang pemeriksaan umum dapat melayani 12 pasien per jam, sedangkan ruang konsultasi lanjutan melayani 8 pasien per jam. Setiap pasien lanjutan harus lebih dahulu menjalani pemeriksaan umum; 25% pasien diperkirakan memerlukan konsultasi lanjutan. Kedua ruang dapat beroperasi bersamaan dengan petugas berbeda. Pendaftaran dilakukan selama 30 menit sebelum layanan dimulai dan tidak dihitung sebagai waktu pemeriksaan. Klinik memiliki tiga jam operasional. Pengelola ingin menilai apakah semua pasien dapat melewati tahap umum dan pasien yang memerlukan konsultasi juga selesai dalam jangka waktu tersebut. Waktu perpindahan antarruang diabaikan, tetapi antrean lanjutan baru terbentuk setelah pemeriksaan umum selesai.",
        "q": "Jumlah pasien yang diperkirakan memerlukan konsultasi lanjutan adalah …",
        "choices": [
          "36",
          "40",
          "45",
          "48",
          "54"
        ],
        "answer": 2,
        "explain": "25%×180=45 pasien, yaitu pilihan C."
      },
      {
        "topic": "Laju layanan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah klinik mengatur jadwal pemeriksaan untuk 180 pasien. Ruang pemeriksaan umum dapat melayani 12 pasien per jam, sedangkan ruang konsultasi lanjutan melayani 8 pasien per jam. Setiap pasien lanjutan harus lebih dahulu menjalani pemeriksaan umum; 25% pasien diperkirakan memerlukan konsultasi lanjutan. Kedua ruang dapat beroperasi bersamaan dengan petugas berbeda. Pendaftaran dilakukan selama 30 menit sebelum layanan dimulai dan tidak dihitung sebagai waktu pemeriksaan. Klinik memiliki tiga jam operasional. Pengelola ingin menilai apakah semua pasien dapat melewati tahap umum dan pasien yang memerlukan konsultasi juga selesai dalam jangka waktu tersebut. Waktu perpindahan antarruang diabaikan, tetapi antrean lanjutan baru terbentuk setelah pemeriksaan umum selesai.",
        "q": "Waktu minimum untuk menyelesaikan tahap umum bagi 180 pasien adalah …",
        "choices": [
          "12 jam",
          "15 jam",
          "18 jam",
          "20 jam",
          "24 jam"
        ],
        "answer": 1,
        "explain": "180÷12=15 jam. Dengan kapasitas satu ruang tersebut, tiga jam tidak cukup untuk seluruh pasien."
      },
      {
        "topic": "Kapasitas dan kelayakan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah klinik mengatur jadwal pemeriksaan untuk 180 pasien. Ruang pemeriksaan umum dapat melayani 12 pasien per jam, sedangkan ruang konsultasi lanjutan melayani 8 pasien per jam. Setiap pasien lanjutan harus lebih dahulu menjalani pemeriksaan umum; 25% pasien diperkirakan memerlukan konsultasi lanjutan. Kedua ruang dapat beroperasi bersamaan dengan petugas berbeda. Pendaftaran dilakukan selama 30 menit sebelum layanan dimulai dan tidak dihitung sebagai waktu pemeriksaan. Klinik memiliki tiga jam operasional. Pengelola ingin menilai apakah semua pasien dapat melewati tahap umum dan pasien yang memerlukan konsultasi juga selesai dalam jangka waktu tersebut. Waktu perpindahan antarruang diabaikan, tetapi antrean lanjutan baru terbentuk setelah pemeriksaan umum selesai.",
        "q": "Berapa pasien maksimum yang dapat menyelesaikan pemeriksaan umum dalam tiga jam?",
        "choices": [
          "24",
          "30",
          "36",
          "40",
          "48"
        ],
        "answer": 2,
        "explain": "12 pasien per jam×3 jam=36 pasien, yaitu pilihan C."
      },
      {
        "topic": "Membaca ketergantungan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah klinik mengatur jadwal pemeriksaan untuk 180 pasien. Ruang pemeriksaan umum dapat melayani 12 pasien per jam, sedangkan ruang konsultasi lanjutan melayani 8 pasien per jam. Setiap pasien lanjutan harus lebih dahulu menjalani pemeriksaan umum; 25% pasien diperkirakan memerlukan konsultasi lanjutan. Kedua ruang dapat beroperasi bersamaan dengan petugas berbeda. Pendaftaran dilakukan selama 30 menit sebelum layanan dimulai dan tidak dihitung sebagai waktu pemeriksaan. Klinik memiliki tiga jam operasional. Pengelola ingin menilai apakah semua pasien dapat melewati tahap umum dan pasien yang memerlukan konsultasi juga selesai dalam jangka waktu tersebut. Waktu perpindahan antarruang diabaikan, tetapi antrean lanjutan baru terbentuk setelah pemeriksaan umum selesai.",
        "q": "Mengapa kapasitas konsultasi lanjutan tidak dapat langsung dianggap sebagai kapasitas seluruh layanan?",
        "choices": [
          "karena pasien lanjutan harus menunggu tahap umum terlebih dahulu",
          "karena ruang umum hanya melayani pasien lanjutan",
          "karena persentase pasien tidak diketahui",
          "karena pendaftaran berlangsung setelah klinik tutup",
          "karena kedua ruang tidak dapat beroperasi bersamaan"
        ],
        "answer": 0,
        "explain": "Tahap lanjutan bergantung pada selesainya pemeriksaan umum. Kapasitas kedua ruang tidak menggantikan kendala tahap pertama."
      }
    ]
  },
  "lbi": {
    "name": "Literasi Bahasa Indonesia",
    "count": 30,
    "minutes": 42.5,
    "note": "Menafsirkan, menyimpulkan, mengevaluasi, dan merefleksikan bacaan Indonesia.",
    "questions": [
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Gagasan utama bacaan tersebut adalah …",
        "choices": [
          "Penghijauan kota cukup dinilai dari jumlah bibit",
          "Koridor hijau memerlukan pendekatan ekologis sekaligus keadilan sosial",
          "Peta satelit selalu lebih akurat daripada warga",
          "Kenaikan harga lahan tidak berkaitan dengan taman",
          "Semua kota memiliki suhu yang sama"
        ],
        "answer": 1,
        "explain": "Keseluruhan teks menekankan bahwa koridor hijau harus dikelola secara ekologis, partisipatif, dan adil."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Mengapa jumlah bibit yang ditanam belum cukup menjadi ukuran keberhasilan?",
        "choices": [
          "Bibit selalu mahal",
          "Pohon dapat mati tanpa pemilihan dan perawatan yang tepat",
          "Warga tidak menyukai pohon",
          "Peta kota tidak dapat digunakan",
          "Semua tanaman tumbuh dengan kecepatan sama"
        ],
        "answer": 1,
        "explain": "Paragraf pertama menyebut kecocokan spesies, kondisi tanah, perawatan, dan utilitas sebagai faktor kelangsungan hidup."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Kawasan yang cenderung mengalami suhu permukaan lebih tinggi adalah kawasan dengan …",
        "choices": [
          "Tutupan kanopi rapat",
          "Permukaan beton luas dan sedikit pepohonan",
          "Taman yang tersebar",
          "Kepadatan rendah dan banyak vegetasi",
          "Akses taman yang merata"
        ],
        "answer": 1,
        "explain": "Paragraf kedua mengaitkan permukaan beton luas dan minim pohon dengan suhu permukaan lebih tinggi."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Fungsi data kerentanan sosial dalam pemetaan prioritas adalah …",
        "choices": [
          "Menggantikan seluruh survei warga",
          "Membantu mengenali kelompok dan kawasan yang lebih membutuhkan",
          "Menentukan harga bibit",
          "Menghitung usia pohon",
          "Menghapus kebutuhan pemeliharaan"
        ],
        "answer": 1,
        "explain": "Data kerentanan sosial membantu menetapkan prioritas berdasarkan kebutuhan, bukan sekadar pembagian merata."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Mengapa pengetahuan warga perlu digabungkan dengan kajian teknis?",
        "choices": [
          "Karena warga selalu benar",
          "Karena data teknis tidak berguna",
          "Karena pengalaman lokal melengkapi data dan kondisi lapangan",
          "Agar evaluasi tidak dilakukan",
          "Untuk menghindari transparansi"
        ],
        "answer": 2,
        "explain": "Teks menyatakan pengetahuan lokal melengkapi, bukan menggantikan, kajian teknis."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Istilah 'gentrifikasi hijau' merujuk pada …",
        "choices": [
          "Penanaman pohon di taman kota",
          "Perpindahan pohon akibat banjir",
          "Kenaikan daya tarik kawasan hijau yang dapat mendorong kenaikan biaya dan pengusiran warga lama",
          "Perubahan spesies tanaman",
          "Pembuatan peta suhu"
        ],
        "answer": 2,
        "explain": "Perbaikan lingkungan berpotensi menaikkan sewa dan mendorong kelompok berpenghasilan rendah menjauh."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Sikap penulis terhadap program penghijauan dapat digambarkan sebagai …",
        "choices": [
          "Menolak seluruh penghijauan",
          "Mendukung dengan menekankan perencanaan dan keadilan",
          "Tidak peduli",
          "Menganggap program hanya kosmetik",
          "Mengutamakan kenaikan harga lahan"
        ],
        "answer": 1,
        "explain": "Penulis mengakui manfaat penghijauan tetapi menuntut tata kelola, pemeliharaan, dan perlindungan sosial."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Indikator yang paling langsung mengukur keberlanjutan pohon adalah …",
        "choices": [
          "Jumlah unggahan media sosial",
          "Tingkat hidup pohon setelah satu dan tiga tahun",
          "Jumlah rapat pemerintah",
          "Harga tanah di pusat kota",
          "Jumlah kendaraan"
        ],
        "answer": 1,
        "explain": "Tingkat hidup pohon mengukur apakah penanaman bertahan dalam jangka waktu tertentu."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Kata 'agregat' pada paragraf ketiga paling dekat bermakna …",
        "choices": [
          "Terperinci per individu",
          "Gabungan atau rangkuman sejumlah data",
          "Tidak sah",
          "Rahasia",
          "Bersifat sementara"
        ],
        "answer": 1,
        "explain": "Data agregat merupakan data yang diringkas atau digabungkan pada tingkat kelompok."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Pernyataan yang sesuai dengan bacaan adalah …",
        "choices": [
          "Pembagian bibit merata selalu paling adil",
          "Warga dapat membantu mengidentifikasi kendala lokasi",
          "Penghijauan tidak memerlukan anggaran pemeliharaan",
          "Kenaikan harga sewa selalu menguntungkan warga lama",
          "Peta tidak pernah mengandung kekurangan"
        ],
        "answer": 1,
        "explain": "Paragraf keempat memaparkan pengetahuan warga tentang genangan, utilitas, dan tanaman lokal."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Apa implikasi jika program hanya mengejar target jumlah pohon?",
        "choices": [
          "Kualitas pemeliharaan dapat terabaikan",
          "Semua pohon pasti hidup",
          "Biaya perawatan otomatis turun",
          "Ketimpangan akses pasti hilang",
          "Warga tidak perlu dilibatkan"
        ],
        "answer": 0,
        "explain": "Fokus pada input dapat mengabaikan hasil, kelangsungan hidup, dan pemerataan manfaat."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Hubungan paragraf kelima dengan paragraf sebelumnya adalah …",
        "choices": [
          "Memberi contoh manfaat ekonomi",
          "Menambahkan risiko sosial dari program yang dibahas",
          "Mengulang definisi suhu",
          "Menyanggah keberadaan pohon",
          "Berpindah ke topik transportasi"
        ],
        "answer": 1,
        "explain": "Setelah membahas pemetaan dan partisipasi, teks memperluas analisis pada risiko kenaikan biaya hidup."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Kata 'meski demikian' menandai hubungan …",
        "choices": [
          "Penambahan",
          "Pertentangan atau pembatasan",
          "Tujuan",
          "Urutan waktu",
          "Sebab langsung"
        ],
        "answer": 1,
        "explain": "Ungkapan tersebut memperkenalkan batasan terhadap manfaat peta."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Simpulan paling tepat adalah …",
        "choices": [
          "Keberhasilan koridor hijau harus dinilai dari manfaat ekologis dan distribusi manfaatnya",
          "Semua kota harus menanam satu spesies",
          "Peta harus menggantikan musyawarah",
          "Penghijauan hanya urusan estetika",
          "Biaya sewa tidak perlu diperhatikan"
        ],
        "answer": 0,
        "explain": "Simpulan menggabungkan dimensi ekologis, partisipasi, tata kelola, dan keadilan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Bukti yang paling kuat untuk menilai akses ruang hijau adalah …",
        "choices": [
          "Jumlah toko di kota",
          "Jarak berjalan kaki warga menuju ruang hijau yang layak",
          "Jumlah lampu jalan",
          "Jumlah gedung bertingkat",
          "Harga kendaraan"
        ],
        "answer": 1,
        "explain": "Akses berjalan kaki secara langsung menggambarkan kemudahan warga mencapai ruang hijau."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Tujuan penulis menyebut indikator yang mudah dipahami adalah …",
        "choices": [
          "Membatasi informasi bagi warga",
          "Mendorong transparansi dan evaluasi publik",
          "Mengganti seluruh ahli",
          "Meningkatkan harga lahan",
          "Mengurangi data"
        ],
        "answer": 1,
        "explain": "Indikator publik memungkinkan warga membandingkan janji, prioritas, dan hasil."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Kalimat yang paling mencerminkan gagasan paragraf terakhir adalah …",
        "choices": [
          "Koridor hijau adalah infrastruktur sosial-ekologis yang membutuhkan tata kelola",
          "Koridor hijau hanya ornamen kota",
          "Jumlah pohon adalah satu-satunya tolok ukur",
          "Perawatan dapat dihentikan setelah penanaman",
          "Warga tidak berperan dalam kebijakan"
        ],
        "answer": 0,
        "explain": "Paragraf akhir menegaskan gabungan bukti ilmiah, pengalaman warga, transparansi, dan kebijakan adil."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Apa kelemahan jika pemerintah hanya memakai data peta tanpa dialog warga?",
        "choices": [
          "Peta tidak bisa memuat angka",
          "Kebutuhan lokal yang tidak tercatat dapat terlewat",
          "Biaya bibit selalu meningkat",
          "Pohon tidak dapat tumbuh",
          "Semua data menjadi rahasia"
        ],
        "answer": 1,
        "explain": "Data agregat dapat menyembunyikan gang atau permukiman yang tidak tercatat."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Makna 'kanopi' dalam konteks bacaan adalah …",
        "choices": [
          "Lapisan tajuk atau tutupan daun pohon",
          "Saluran air bawah tanah",
          "Jenis pupuk",
          "Permukaan jalan",
          "Tempat parkir"
        ],
        "answer": 0,
        "explain": "Kanopi merujuk pada tutupan tajuk pohon yang memberi naungan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Pernyataan yang merupakan opini evaluatif penulis adalah …",
        "choices": [
          "Kawasan beton luas cenderung lebih panas",
          "Warga mengetahui lokasi yang kerap tergenang",
          "Koridor hijau bukan sekadar proyek estetika",
          "Pemerintah menggunakan pemetaan suhu",
          "Pohon dapat mati jika tidak dirawat"
        ],
        "answer": 2,
        "explain": "Pernyataan tersebut merupakan penilaian/tesis penulis tentang makna program."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Jika tingkat hidup pohon rendah setelah tiga tahun, tindakan paling masuk akal adalah …",
        "choices": [
          "Menghentikan semua ruang hijau",
          "Mengevaluasi spesies, lokasi, perawatan, dan ketersediaan air",
          "Menambah target penanaman tanpa analisis",
          "Menghapus data",
          "Memindahkan seluruh warga"
        ],
        "answer": 1,
        "explain": "Faktor-faktor tersebut disebut sebagai komponen program yang kuat."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Apa peran paragraf kedua dalam struktur teks?",
        "choices": [
          "Memperkenalkan masalah ketimpangan paparan panas",
          "Memberi petunjuk menanam",
          "Menyajikan simpulan akhir",
          "Menceritakan pengalaman pribadi",
          "Mendefinisikan gentrifikasi"
        ],
        "answer": 0,
        "explain": "Paragraf kedua menjelaskan ketidakmerataan panas dan akses ruang hijau."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Frasa 'manfaat berarti' pada paragraf pertama bermakna …",
        "choices": [
          "Manfaat yang dapat dirasakan atau signifikan",
          "Manfaat berupa uang tunai",
          "Manfaat yang tidak terukur",
          "Manfaat sementara saja",
          "Manfaat bagi pemerintah saja"
        ],
        "answer": 0,
        "explain": "Dalam konteks tersebut berarti manfaat yang nyata atau bermakna."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Pernyataan yang paling tepat membedakan input dan outcome program adalah …",
        "choices": [
          "Bibit ditanam merupakan input; pohon bertahan dan memberi naungan merupakan outcome",
          "Jumlah pohon hidup adalah input; anggaran adalah outcome",
          "Rapat warga adalah outcome ekologis",
          "Peta adalah outcome sosial",
          "Anggaran dan manfaat selalu sama"
        ],
        "answer": 0,
        "explain": "Penanaman merupakan kegiatan/masukan, sedangkan kelangsungan hidup dan manfaat adalah hasil."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Bacaan paling mungkin ditujukan kepada …",
        "choices": [
          "Pengelola kota, perencana, dan masyarakat yang tertarik pada ruang hijau",
          "Pemain profesional",
          "Penggemar fiksi fantasi",
          "Pedagang kendaraan",
          "Ahli bahasa kuno saja"
        ],
        "answer": 0,
        "explain": "Topik dan rekomendasi kebijakan menyasar pemangku kepentingan perkotaan dan publik."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Apa alasan spesies tanaman harus dipilih sesuai kondisi setempat?",
        "choices": [
          "Agar semua pohon berukuran sama",
          "Agar peluang tumbuh dan bertahan lebih baik",
          "Agar harga tanah meningkat",
          "Agar data tidak diperlukan",
          "Agar ruang akar dihilangkan"
        ],
        "answer": 1,
        "explain": "Kecocokan spesies dengan tanah dan iklim mendukung kelangsungan hidup."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Bukti yang diperlukan untuk menguji risiko gentrifikasi hijau adalah …",
        "choices": [
          "Perubahan biaya sewa dan perpindahan penduduk dari waktu ke waktu",
          "Jumlah warna bangku taman",
          "Jumlah bibit di persemaian",
          "Banyaknya unggahan foto",
          "Lebar daun"
        ],
        "answer": 0,
        "explain": "Risiko tersebut terkait keterjangkauan hunian dan perpindahan warga."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Nada bacaan secara umum adalah …",
        "choices": [
          "Sensational dan menghakimi",
          "Analitis dan argumentatif",
          "Humoris",
          "Nostalgis",
          "Promosional tanpa kritik"
        ],
        "answer": 1,
        "explain": "Teks menyusun penjelasan dan alasan kebijakan secara analitis."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Kalimat yang paling tepat menjadi ringkasan bacaan adalah …",
        "choices": [
          "Penghijauan kota efektif bila berbasis bukti, dirawat, melibatkan warga, dan melindungi kelompok rentan",
          "Penanaman pohon harus dilakukan tanpa perencanaan",
          "Peta suhu adalah satu-satunya dasar kebijakan",
          "Kota perlu mengutamakan estetika",
          "Kenaikan sewa selalu merupakan tanda keberhasilan"
        ],
        "answer": 0,
        "explain": "Ringkasan mencakup inti ekologis, partisipatif, dan keadilan sosial."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koridor hijau kota dan persoalan keadilan ruang\n\nDi banyak kota, penanaman pohon kembali dipromosikan sebagai cara mengurangi suhu kawasan, menyerap air hujan, dan menyediakan ruang publik. Namun, keberhasilan program tidak cukup diukur dari jumlah bibit yang ditanam. Pohon yang tidak sesuai dengan kondisi tanah, tidak dirawat, atau ditempatkan tanpa mempertimbangkan jaringan utilitas dapat mati sebelum memberi manfaat berarti.\n\nPenelitian perkotaan menunjukkan bahwa panas tidak tersebar secara merata. Kawasan dengan permukaan beton luas, sedikit pepohonan, dan kepadatan bangunan tinggi cenderung mengalami suhu permukaan lebih tinggi. Kelompok yang tinggal di kawasan tersebut sering kali memiliki akses lebih terbatas terhadap taman yang nyaman. Karena itu, persoalan ruang hijau juga berkaitan dengan keadilan lingkungan.\n\nSejumlah pemerintah daerah mulai menggunakan pemetaan suhu, tutupan kanopi, kepadatan penduduk, dan kerentanan sosial untuk menentukan lokasi prioritas. Pendekatan ini lebih informatif daripada membagi bibit secara merata ke setiap kelurahan. Meski demikian, data peta harus diperiksa bersama warga karena angka agregat dapat menyembunyikan gang kecil atau permukiman yang tidak tercatat dengan baik.\n\nPelibatan warga dapat memperkuat pemeliharaan. Warga mengetahui titik yang kerap tergenang, lokasi kabel bawah tanah, kebiasaan penggunaan ruang, serta jenis tanaman yang bertahan pada musim kering. Pengetahuan lokal tidak menggantikan kajian teknis, tetapi dapat melengkapinya. Keputusan yang dibangun melalui dialog juga cenderung memperoleh dukungan lebih luas.\n\nDi sisi lain, penghijauan dapat memicu kenaikan nilai lahan dan biaya sewa apabila tidak disertai perlindungan bagi penghuni lama. Fenomena ini kerap disebut gentrifikasi hijau: perbaikan lingkungan justru berpotensi mendorong kelompok berpenghasilan rendah menjauh dari kawasan yang telah mereka tinggali. Dengan demikian, indikator keberhasilan perlu mencakup siapa yang menikmati manfaat dan siapa yang menanggung biayanya.\n\nProgram yang kuat menggabungkan pemilihan spesies, ketersediaan air, ruang akar, pemeliharaan jangka panjang, dan evaluasi berkala. Pemerintah juga perlu memublikasikan indikator yang mudah dipahami, misalnya tingkat hidup pohon setelah satu dan tiga tahun, perubahan tutupan kanopi, serta akses berjalan kaki menuju ruang hijau.\n\nPada akhirnya, koridor hijau bukan sekadar proyek estetika. Ia merupakan infrastruktur sosial dan ekologis. Keberhasilannya bergantung pada kemampuan kota menghubungkan bukti ilmiah, pengalaman warga, tata kelola yang transparan, dan kebijakan yang mencegah manfaat lingkungan hanya dinikmati kelompok tertentu.",
        "q": "Jika sebuah kawasan memiliki kanopi rendah sekaligus kerentanan sosial tinggi, prioritas kebijakan yang sesuai adalah …",
        "choices": [
          "Menunda intervensi sampai harga tanah naik",
          "Mempertimbangkan kawasan sebagai prioritas penghijauan dengan perlindungan warga",
          "Mengalihkan seluruh anggaran ke pusat kota",
          "Menghapus ruang publik",
          "Menggunakan satu jenis pohon di semua lokasi"
        ],
        "answer": 1,
        "explain": "Gabungan rendahnya tutupan kanopi dan tingginya kerentanan menjadi dasar prioritas yang adil."
      }
    ]
  },
  "lbe": {
    "name": "Literasi Bahasa Inggris",
    "count": 20,
    "minutes": 20,
    "note": "Reading comprehension, inference, vocabulary, purpose, and textual evidence.",
    "questions": [
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "What is the central argument of the passage?",
        "choices": [
          "Tree planting targets alone guarantee success",
          "Urban greening requires long-term care and equitable planning",
          "Satellite maps should replace residents",
          "Trees are mainly decorative",
          "Housing costs are unrelated to parks"
        ],
        "answer": 1,
        "explain": "The passage argues that outcomes, participation, maintenance, and equity matter more than planting counts."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "According to paragraph 1, why may a planting campaign achieve little?",
        "choices": [
          "Trees never absorb water",
          "Seedlings may be unsuitable or poorly maintained",
          "Cities have no paved areas",
          "Residents oppose every project",
          "Maps are too expensive"
        ],
        "answer": 1,
        "explain": "The first paragraph explains that unsuitable species, poor watering, and limited root space undermine results."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "The word 'outcome' is closest in meaning to …",
        "choices": [
          "Input",
          "Result",
          "Schedule",
          "Opinion",
          "Resource"
        ],
        "answer": 1,
        "explain": "An outcome is a result or consequence of an activity."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "What can urban heat maps fail to show?",
        "choices": [
          "Any temperature pattern",
          "Local needs hidden by missing or outdated records",
          "The location of every city",
          "The existence of trees",
          "All population data"
        ],
        "answer": 1,
        "explain": "The passage notes that missing addresses and coarse spatial units may hide local needs."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "The phrase 'green gentrification' refers to …",
        "choices": [
          "A tree disease",
          "Environmental improvements contributing to rising costs and displacement",
          "A method of watering plants",
          "A type of satellite",
          "A public transport policy"
        ],
        "answer": 1,
        "explain": "The passage links improved neighbourhood attractiveness to higher rents and displacement."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which statement is supported by the passage?",
        "choices": [
          "Resident observations should replace technical studies",
          "Resident knowledge can complement technical assessments",
          "Maps are always neutral",
          "Tree survival is irrelevant",
          "Housing safeguards are unnecessary"
        ],
        "answer": 1,
        "explain": "The text explicitly recommends combining local knowledge with technical assessment."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "The author's tone is best described as …",
        "choices": [
          "Analytical and cautionary",
          "Sarcastic",
          "Celebratory without qualification",
          "Angry and personal",
          "Entirely fictional"
        ],
        "answer": 0,
        "explain": "The author recognizes benefits while warning about limitations and unintended effects."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which measure would best indicate whether a planting programme is sustainable?",
        "choices": [
          "Number of launch ceremonies",
          "Tree survival and canopy growth over time",
          "Number of posters printed",
          "Social media likes",
          "Initial seedling purchase only"
        ],
        "answer": 1,
        "explain": "Long-term survival and canopy growth measure lasting ecological outcomes."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "The word 'they' in 'They may know which streets flood' refers to …",
        "choices": [
          "Municipal maps",
          "Residents",
          "Tree species",
          "Researchers only",
          "Buildings"
        ],
        "answer": 1,
        "explain": "The preceding sentence identifies residents as the subject."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which is the best title for the passage?",
        "choices": [
          "Planting More, Measuring Better: Fair Urban Forests",
          "The History of All Forests",
          "Why Cities Should Remove Parks",
          "A Guide to Buying Property",
          "The Fastest Growing Tree"
        ],
        "answer": 0,
        "explain": "The title captures both evaluation and equitable urban greening."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "What is the function of paragraph 3?",
        "choices": [
          "It introduces the role and limitations of mapping data",
          "It gives a fictional story",
          "It rejects all technology",
          "It describes tree anatomy",
          "It explains housing law in detail"
        ],
        "answer": 0,
        "explain": "Paragraph 3 discusses mapping tools and their potential blind spots."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which evidence would help assess displacement risk?",
        "choices": [
          "Changes in rent levels and resident turnover",
          "The colour of tree leaves",
          "The number of watering cans",
          "The age of a map legend",
          "The length of a press release"
        ],
        "answer": 0,
        "explain": "Displacement is related to housing affordability and residents moving away."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "In context, 'safeguards' most nearly means …",
        "choices": [
          "Protections",
          "Decorations",
          "Predictions",
          "Obstacles",
          "Measurements"
        ],
        "answer": 0,
        "explain": "Safeguards are measures designed to protect people from harm or risk."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which conclusion follows from the passage?",
        "choices": [
          "A city should assess who benefits from environmental improvements",
          "Planting numbers are the only reliable indicator",
          "Public participation slows every project",
          "All neighbourhoods have identical needs",
          "Maintenance can end after planting"
        ],
        "answer": 0,
        "explain": "The passage repeatedly emphasizes equitable access and distribution of benefits."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Choose the grammatically correct sentence.",
        "choices": [
          "The data shows that trees survives.",
          "The data show that trees survive.",
          "The data showing trees survives.",
          "The data are shows trees survive.",
          "The data show trees survives."
        ],
        "answer": 1,
        "explain": "In formal usage, data can take a plural verb; trees is plural, so survive is correct."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "The closest meaning of 'adequately' is …",
        "choices": [
          "Properly",
          "Rarely",
          "Suddenly",
          "Carelessly",
          "Briefly"
        ],
        "answer": 0,
        "explain": "Adequately means sufficiently or properly."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which sentence uses a suitable contrast connector?",
        "choices": [
          "The map is useful; however, it may omit local details.",
          "The map is useful because however local details.",
          "The map useful although, it may omit details.",
          "However the map useful it omits.",
          "The map is useful, therefore it may omit details."
        ],
        "answer": 0,
        "explain": "However introduces a contrasting limitation and is correctly punctuated."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Choose the correct passive form: 'The city publishes the indicators.'",
        "choices": [
          "The indicators published the city.",
          "The indicators are published by the city.",
          "The city is published by indicators.",
          "The indicators were publish by city.",
          "The indicators are publishing by the city."
        ],
        "answer": 1,
        "explain": "Present simple passive: object + am/is/are + past participle."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "What is the author's main purpose?",
        "choices": [
          "To argue for a broader and fairer evaluation of urban greening",
          "To advertise a tree nursery",
          "To provide a fictional travel diary",
          "To explain how to build satellites",
          "To claim cities should stop planting trees"
        ],
        "answer": 0,
        "explain": "The passage is an explanatory argument for outcome-based, equitable planning."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Urban trees: measuring benefits beyond planting numbers\n\nCities increasingly describe tree planting as a practical response to heat, stormwater, and declining public space. Yet a planting target is an input, not an outcome. A city may distribute thousands of seedlings and still achieve little if young trees are poorly selected, inadequately watered, or placed where roots cannot develop.\n\nUrban heat is unevenly distributed. Areas with extensive paved surfaces and limited canopy often become hotter than nearby districts with mature vegetation. This difference matters because residents do not have equal access to air-conditioned buildings, shaded streets, or public parks. Heat adaptation is therefore both an environmental and an equity issue.\n\nSome municipalities combine satellite imagery with population density, health vulnerability, and pedestrian access data to identify priority areas. Such maps can reveal patterns that are difficult to notice through isolated site visits. However, maps are not neutral descriptions of reality: missing addresses, outdated land-use records, and coarse spatial units can hide local needs.\n\nResidents can help interpret the data. They may know which streets flood after heavy rain, where underground infrastructure limits planting, and which species survive dry months. Their observations should be tested alongside technical assessments rather than treated as either unquestionable facts or irrelevant anecdotes.\n\nGreening can also create an unexpected risk. When a neighbourhood becomes more attractive, rents and property prices may rise. If housing protections are absent, long-term residents may be displaced and lose access to the very improvements made in their area. Researchers call this process green gentrification.\n\nEvaluation should therefore track more than the number of trees planted. Survival rates, canopy growth, maintenance costs, shade access, and changes in housing affordability provide a fuller picture. Publishing these measures allows residents to question priorities and compare promises with results.\n\nA successful urban forest is not produced by planting alone. It requires suitable species, long-term care, reliable funding, public participation, and safeguards against displacement. The central question is not simply how many trees a city can plant, but whether the benefits remain accessible to the people who need them most.",
        "q": "Which assumption underlies the recommendation to publish indicators?",
        "choices": [
          "Public information can support accountability",
          "Residents cannot understand data",
          "All programmes are identical",
          "Indicators never change",
          "Only experts should evaluate projects"
        ],
        "answer": 0,
        "explain": "Transparency allows residents to compare commitments with outcomes."
      }
    ]
  },
  "pm": {
    "name": "Penalaran Matematika",
    "count": 20,
    "minutes": 42.5,
    "note": "Pemodelan masalah, interpretasi data, strategi hitung, dan evaluasi hasil.",
    "questions": [
      {
        "topic": "Membangun kebutuhan",
        "difficulty": "Sulit",
        "stimulus": "Sekolah menyiapkan air minum untuk kegiatan luar ruang yang berlangsung selama dua hari. Hari pertama diperkirakan diikuti 420 orang dan hari kedua 560 orang. Setiap orang direncanakan memperoleh 0,75 liter per hari. Air dibeli dalam jeriken 19 liter dan botol cadangan 1,5 liter. Panitia ingin membawa jumlah minimum jeriken, tetapi tetap menyediakan sedikitnya 5% cadangan dari kebutuhan total. Jeriken yang sudah dibuka dapat dibagi ke beberapa wadah, sedangkan botol cadangan hanya dibawa utuh. Kendaraan mampu memuat paling banyak 45 jeriken dan 60 botol. Panitia juga harus menyediakan air untuk 12 petugas selama kedua hari, di luar jumlah peserta. Perkiraan konsumsi tidak boleh dibulatkan turun karena titik pengisian ulang berjarak jauh.",
        "q": "Kebutuhan air dasar peserta untuk dua hari adalah …",
        "choices": [
          "630 liter",
          "705 liter",
          "735 liter",
          "750 liter",
          "780 liter"
        ],
        "answer": 2,
        "explain": "Jumlah orang-hari 420+560=980. Kebutuhan 980×0,75=735 liter, belum termasuk petugas."
      },
      {
        "topic": "Tambahan petugas",
        "difficulty": "Sulit",
        "stimulus": "Sekolah menyiapkan air minum untuk kegiatan luar ruang yang berlangsung selama dua hari. Hari pertama diperkirakan diikuti 420 orang dan hari kedua 560 orang. Setiap orang direncanakan memperoleh 0,75 liter per hari. Air dibeli dalam jeriken 19 liter dan botol cadangan 1,5 liter. Panitia ingin membawa jumlah minimum jeriken, tetapi tetap menyediakan sedikitnya 5% cadangan dari kebutuhan total. Jeriken yang sudah dibuka dapat dibagi ke beberapa wadah, sedangkan botol cadangan hanya dibawa utuh. Kendaraan mampu memuat paling banyak 45 jeriken dan 60 botol. Panitia juga harus menyediakan air untuk 12 petugas selama kedua hari, di luar jumlah peserta. Perkiraan konsumsi tidak boleh dibulatkan turun karena titik pengisian ulang berjarak jauh.",
        "q": "Jika 12 petugas juga mengonsumsi 0,75 liter per hari selama dua hari, kebutuhan total sebelum cadangan adalah …",
        "choices": [
          "741 liter",
          "747 liter",
          "753 liter",
          "765 liter",
          "780 liter"
        ],
        "answer": 2,
        "explain": "Petugas memerlukan 12×2×0,75=18 liter. Total 735+18=753 liter."
      },
      {
        "topic": "Cadangan dan pembulatan",
        "difficulty": "Sulit",
        "stimulus": "Sekolah menyiapkan air minum untuk kegiatan luar ruang yang berlangsung selama dua hari. Hari pertama diperkirakan diikuti 420 orang dan hari kedua 560 orang. Setiap orang direncanakan memperoleh 0,75 liter per hari. Air dibeli dalam jeriken 19 liter dan botol cadangan 1,5 liter. Panitia ingin membawa jumlah minimum jeriken, tetapi tetap menyediakan sedikitnya 5% cadangan dari kebutuhan total. Jeriken yang sudah dibuka dapat dibagi ke beberapa wadah, sedangkan botol cadangan hanya dibawa utuh. Kendaraan mampu memuat paling banyak 45 jeriken dan 60 botol. Panitia juga harus menyediakan air untuk 12 petugas selama kedua hari, di luar jumlah peserta. Perkiraan konsumsi tidak boleh dibulatkan turun karena titik pengisian ulang berjarak jauh.",
        "q": "Jumlah minimum air yang harus direncanakan setelah menambahkan cadangan 5% adalah …",
        "choices": [
          "780,65 liter",
          "790,65 liter",
          "795,00 liter",
          "800,65 liter",
          "815,00 liter"
        ],
        "answer": 1,
        "explain": "Cadangan 5% dari 753 adalah 37,65 liter. Kebutuhan rencana 790,65 liter."
      },
      {
        "topic": "Kendala logistik",
        "difficulty": "Sulit",
        "stimulus": "Sekolah menyiapkan air minum untuk kegiatan luar ruang yang berlangsung selama dua hari. Hari pertama diperkirakan diikuti 420 orang dan hari kedua 560 orang. Setiap orang direncanakan memperoleh 0,75 liter per hari. Air dibeli dalam jeriken 19 liter dan botol cadangan 1,5 liter. Panitia ingin membawa jumlah minimum jeriken, tetapi tetap menyediakan sedikitnya 5% cadangan dari kebutuhan total. Jeriken yang sudah dibuka dapat dibagi ke beberapa wadah, sedangkan botol cadangan hanya dibawa utuh. Kendaraan mampu memuat paling banyak 45 jeriken dan 60 botol. Panitia juga harus menyediakan air untuk 12 petugas selama kedua hari, di luar jumlah peserta. Perkiraan konsumsi tidak boleh dibulatkan turun karena titik pengisian ulang berjarak jauh.",
        "q": "Jika seluruh kebutuhan rencana hanya dipenuhi dengan jeriken 19 liter, minimum jeriken yang diperlukan adalah …",
        "choices": [
          "40",
          "41",
          "42",
          "43",
          "44"
        ],
        "answer": 2,
        "explain": "790,65÷19≈41,61. Karena jeriken harus utuh, dibulatkan ke atas menjadi 42 jeriken."
      },
      {
        "topic": "Persamaan dimensi",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kelompok warga mengelola kebun berbentuk persegi panjang dengan keliling 84 meter. Panjang kebun 6 meter lebih besar daripada lebarnya. Seperempat luas kebun digunakan untuk rumah bibit, sedangkan sisanya dibagi menjadi petak sayur yang sama luas. Setiap petak memerlukan 18 meter selang tetes. Selang dijual dalam gulungan 25 meter dan sisa potongan tidak dapat disambung kembali. Pengelola ingin membuat petak sebanyak mungkin tanpa menggunakan area rumah bibit, dan setiap petak harus berbentuk persegi dengan sisi minimal 3 meter. Jalur selebar 1 meter di sepanjang sisi utara dan timur tidak boleh ditanami; jalur tersebut diambil dari area kebun selain rumah bibit.",
        "q": "Lebar kebun adalah …",
        "choices": [
          "15 m",
          "18 m",
          "21 m",
          "24 m",
          "27 m"
        ],
        "answer": 1,
        "explain": "Misalkan lebar w dan panjang w+6. Keliling 2(2w+6)=84, sehingga 4w+12=84 dan w=18 meter."
      },
      {
        "topic": "Luas bersih",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kelompok warga mengelola kebun berbentuk persegi panjang dengan keliling 84 meter. Panjang kebun 6 meter lebih besar daripada lebarnya. Seperempat luas kebun digunakan untuk rumah bibit, sedangkan sisanya dibagi menjadi petak sayur yang sama luas. Setiap petak memerlukan 18 meter selang tetes. Selang dijual dalam gulungan 25 meter dan sisa potongan tidak dapat disambung kembali. Pengelola ingin membuat petak sebanyak mungkin tanpa menggunakan area rumah bibit, dan setiap petak harus berbentuk persegi dengan sisi minimal 3 meter. Jalur selebar 1 meter di sepanjang sisi utara dan timur tidak boleh ditanami; jalur tersebut diambil dari area kebun selain rumah bibit.",
        "q": "Luas kebun sebelum dikurangi rumah bibit dan jalur adalah …",
        "choices": [
          "360 m²",
          "396 m²",
          "420 m²",
          "432 m²",
          "450 m²"
        ],
        "answer": 3,
        "explain": "Panjang 24 m dan lebar 18 m. Luasnya 24×18=432 meter persegi."
      },
      {
        "topic": "Penggunaan area",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kelompok warga mengelola kebun berbentuk persegi panjang dengan keliling 84 meter. Panjang kebun 6 meter lebih besar daripada lebarnya. Seperempat luas kebun digunakan untuk rumah bibit, sedangkan sisanya dibagi menjadi petak sayur yang sama luas. Setiap petak memerlukan 18 meter selang tetes. Selang dijual dalam gulungan 25 meter dan sisa potongan tidak dapat disambung kembali. Pengelola ingin membuat petak sebanyak mungkin tanpa menggunakan area rumah bibit, dan setiap petak harus berbentuk persegi dengan sisi minimal 3 meter. Jalur selebar 1 meter di sepanjang sisi utara dan timur tidak boleh ditanami; jalur tersebut diambil dari area kebun selain rumah bibit.",
        "q": "Luas rumah bibit adalah …",
        "choices": [
          "96 m²",
          "102 m²",
          "108 m²",
          "112 m²",
          "120 m²"
        ],
        "answer": 2,
        "explain": "Seperempat dari 432 m² adalah 108 m²."
      },
      {
        "topic": "Kebutuhan material",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kelompok warga mengelola kebun berbentuk persegi panjang dengan keliling 84 meter. Panjang kebun 6 meter lebih besar daripada lebarnya. Seperempat luas kebun digunakan untuk rumah bibit, sedangkan sisanya dibagi menjadi petak sayur yang sama luas. Setiap petak memerlukan 18 meter selang tetes. Selang dijual dalam gulungan 25 meter dan sisa potongan tidak dapat disambung kembali. Pengelola ingin membuat petak sebanyak mungkin tanpa menggunakan area rumah bibit, dan setiap petak harus berbentuk persegi dengan sisi minimal 3 meter. Jalur selebar 1 meter di sepanjang sisi utara dan timur tidak boleh ditanami; jalur tersebut diambil dari area kebun selain rumah bibit.",
        "q": "Untuk membuat 17 petak, jumlah minimum gulungan selang yang harus dibeli adalah …",
        "choices": [
          "10",
          "11",
          "12",
          "13",
          "14"
        ],
        "answer": 3,
        "explain": "Kebutuhan 17×18=306 meter. 306/25=12,24, sehingga harus membeli 13 gulungan utuh."
      },
      {
        "topic": "Kapasitas perjalanan",
        "difficulty": "Sulit",
        "stimulus": "Sebuah layanan antar menggunakan dua jenis kendaraan. Sepeda listrik mengantar paling banyak 18 paket per perjalanan dengan biaya tetap Rp24.000 per perjalanan dan biaya energi Rp1.000 per paket. Kendaraan kecil membawa paling banyak 35 paket, dengan biaya tetap Rp45.000 per perjalanan dan biaya operasional Rp500 per paket. Pada hari tertentu ada 91 paket yang harus tiba sebelum pukul 16.00. Setiap kendaraan dapat melakukan lebih dari satu perjalanan, tetapi setiap perjalanan membutuhkan waktu rata-rata 50 menit untuk sepeda listrik dan 80 menit untuk kendaraan kecil, termasuk pemuatan. Tersedia dua sepeda dan satu kendaraan kecil, masing-masing dapat berjalan paralel. Pengelola mengutamakan biaya minimum selama seluruh paket terkirim sebelum tenggat, dan waktu tempuh antarwilayah dianggap tercakup dalam rata-rata perjalanan.",
        "q": "Jumlah perjalanan sepeda listrik minimum untuk mengangkut 91 paket adalah …",
        "choices": [
          "4",
          "5",
          "6",
          "7",
          "8"
        ],
        "answer": 2,
        "explain": "91/18≈5,06 sehingga harus dibulatkan ke atas menjadi 6 perjalanan."
      },
      {
        "topic": "Biaya total",
        "difficulty": "Sulit",
        "stimulus": "Sebuah layanan antar menggunakan dua jenis kendaraan. Sepeda listrik mengantar paling banyak 18 paket per perjalanan dengan biaya tetap Rp24.000 per perjalanan dan biaya energi Rp1.000 per paket. Kendaraan kecil membawa paling banyak 35 paket, dengan biaya tetap Rp45.000 per perjalanan dan biaya operasional Rp500 per paket. Pada hari tertentu ada 91 paket yang harus tiba sebelum pukul 16.00. Setiap kendaraan dapat melakukan lebih dari satu perjalanan, tetapi setiap perjalanan membutuhkan waktu rata-rata 50 menit untuk sepeda listrik dan 80 menit untuk kendaraan kecil, termasuk pemuatan. Tersedia dua sepeda dan satu kendaraan kecil, masing-masing dapat berjalan paralel. Pengelola mengutamakan biaya minimum selama seluruh paket terkirim sebelum tenggat, dan waktu tempuh antarwilayah dianggap tercakup dalam rata-rata perjalanan.",
        "q": "Biaya mengangkut 35 paket dengan satu perjalanan kendaraan kecil adalah …",
        "choices": [
          "Rp57.500",
          "Rp62.500",
          "Rp65.000",
          "Rp67.500",
          "Rp72.500"
        ],
        "answer": 1,
        "explain": "Biaya Rp45.000 + 35×Rp500 = Rp62.500, yaitu pilihan B."
      },
      {
        "topic": "Perbandingan model biaya",
        "difficulty": "Sulit",
        "stimulus": "Sebuah layanan antar menggunakan dua jenis kendaraan. Sepeda listrik mengantar paling banyak 18 paket per perjalanan dengan biaya tetap Rp24.000 per perjalanan dan biaya energi Rp1.000 per paket. Kendaraan kecil membawa paling banyak 35 paket, dengan biaya tetap Rp45.000 per perjalanan dan biaya operasional Rp500 per paket. Pada hari tertentu ada 91 paket yang harus tiba sebelum pukul 16.00. Setiap kendaraan dapat melakukan lebih dari satu perjalanan, tetapi setiap perjalanan membutuhkan waktu rata-rata 50 menit untuk sepeda listrik dan 80 menit untuk kendaraan kecil, termasuk pemuatan. Tersedia dua sepeda dan satu kendaraan kecil, masing-masing dapat berjalan paralel. Pengelola mengutamakan biaya minimum selama seluruh paket terkirim sebelum tenggat, dan waktu tempuh antarwilayah dianggap tercakup dalam rata-rata perjalanan.",
        "q": "Untuk satu perjalanan penuh, biaya per paket sepeda listrik adalah …",
        "choices": [
          "Rp1.833,33",
          "Rp2.000",
          "Rp2.333,33",
          "Rp2.500",
          "Rp3.000"
        ],
        "answer": 2,
        "explain": "Biaya satu perjalanan penuh 24.000+18.000=42.000. Dibagi 18 paket = Rp2.333,33 per paket."
      },
      {
        "topic": "Menilai batas jadwal",
        "difficulty": "Sulit",
        "stimulus": "Sebuah layanan antar menggunakan dua jenis kendaraan. Sepeda listrik mengantar paling banyak 18 paket per perjalanan dengan biaya tetap Rp24.000 per perjalanan dan biaya energi Rp1.000 per paket. Kendaraan kecil membawa paling banyak 35 paket, dengan biaya tetap Rp45.000 per perjalanan dan biaya operasional Rp500 per paket. Pada hari tertentu ada 91 paket yang harus tiba sebelum pukul 16.00. Setiap kendaraan dapat melakukan lebih dari satu perjalanan, tetapi setiap perjalanan membutuhkan waktu rata-rata 50 menit untuk sepeda listrik dan 80 menit untuk kendaraan kecil, termasuk pemuatan. Tersedia dua sepeda dan satu kendaraan kecil, masing-masing dapat berjalan paralel. Pengelola mengutamakan biaya minimum selama seluruh paket terkirim sebelum tenggat, dan waktu tempuh antarwilayah dianggap tercakup dalam rata-rata perjalanan.",
        "q": "Mengapa memilih biaya per paket terendah saja belum cukup menentukan rencana?",
        "choices": [
          "karena tenggat, jumlah kendaraan yang tersedia, kapasitas perjalanan, dan paralelisme ikut membatasi kelayakan",
          "karena biaya tidak dapat dihitung",
          "karena semua paket memiliki tujuan sama",
          "karena waktu perjalanan tidak disebutkan",
          "karena sepeda tidak dapat mengangkut paket"
        ],
        "answer": 0,
        "explain": "Rencana harus memenuhi kapasitas armada dan selesai sebelum tenggat. Perbandingan biaya satuan saja tidak menguji jadwal keseluruhan."
      },
      {
        "topic": "Kapasitas efektif",
        "difficulty": "Sulit",
        "stimulus": "Sebuah pusat belajar memiliki 6 ruang kelas. Setiap ruang dapat menampung 24 siswa, tetapi aturan jarak mengurangi kapasitas efektif menjadi 20 siswa per ruang. Ada 103 siswa yang mendaftar. Pusat belajar memiliki 5 pengajar matematika dan 4 pengajar bahasa; tiap kelas harus didampingi satu pengajar sesuai mata pelajaran. Seorang pengajar hanya dapat mengajar satu kelas pada satu sesi. Pusat belajar dapat membuka sesi pagi dan sore, tetapi 17 siswa hanya dapat hadir pada pagi hari karena jadwal transportasi. Pihak pengelola ingin menempatkan semua siswa tanpa melampaui kapasitas dan tanpa menempatkan siswa pagi ke sesi sore. Ruang dapat digunakan ulang di sesi berikutnya, tetapi tidak ada siswa yang dapat mengikuti dua sesi pada hari yang sama.",
        "q": "Kapasitas efektif seluruh ruang dalam satu sesi adalah …",
        "choices": [
          "100 siswa",
          "110 siswa",
          "120 siswa",
          "130 siswa",
          "144 siswa"
        ],
        "answer": 2,
        "explain": "Enam ruang×20 siswa efektif=120 siswa per sesi."
      },
      {
        "topic": "Jumlah sesi",
        "difficulty": "Sulit",
        "stimulus": "Sebuah pusat belajar memiliki 6 ruang kelas. Setiap ruang dapat menampung 24 siswa, tetapi aturan jarak mengurangi kapasitas efektif menjadi 20 siswa per ruang. Ada 103 siswa yang mendaftar. Pusat belajar memiliki 5 pengajar matematika dan 4 pengajar bahasa; tiap kelas harus didampingi satu pengajar sesuai mata pelajaran. Seorang pengajar hanya dapat mengajar satu kelas pada satu sesi. Pusat belajar dapat membuka sesi pagi dan sore, tetapi 17 siswa hanya dapat hadir pada pagi hari karena jadwal transportasi. Pihak pengelola ingin menempatkan semua siswa tanpa melampaui kapasitas dan tanpa menempatkan siswa pagi ke sesi sore. Ruang dapat digunakan ulang di sesi berikutnya, tetapi tidak ada siswa yang dapat mengikuti dua sesi pada hari yang sama.",
        "q": "Secara kapasitas ruang saja, jumlah sesi minimum untuk 103 siswa adalah …",
        "choices": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 1,
        "explain": "Satu sesi menampung maksimal 120 siswa, sehingga secara kapasitas saja 103 siswa dapat masuk satu sesi."
      },
      {
        "topic": "Kendala pengajar",
        "difficulty": "Sulit",
        "stimulus": "Sebuah pusat belajar memiliki 6 ruang kelas. Setiap ruang dapat menampung 24 siswa, tetapi aturan jarak mengurangi kapasitas efektif menjadi 20 siswa per ruang. Ada 103 siswa yang mendaftar. Pusat belajar memiliki 5 pengajar matematika dan 4 pengajar bahasa; tiap kelas harus didampingi satu pengajar sesuai mata pelajaran. Seorang pengajar hanya dapat mengajar satu kelas pada satu sesi. Pusat belajar dapat membuka sesi pagi dan sore, tetapi 17 siswa hanya dapat hadir pada pagi hari karena jadwal transportasi. Pihak pengelola ingin menempatkan semua siswa tanpa melampaui kapasitas dan tanpa menempatkan siswa pagi ke sesi sore. Ruang dapat digunakan ulang di sesi berikutnya, tetapi tidak ada siswa yang dapat mengikuti dua sesi pada hari yang sama.",
        "q": "Jika seluruh 103 siswa mengikuti satu kelas matematika per kelompok maksimal 20, jumlah pengajar matematika minimum yang dibutuhkan serentak adalah …",
        "choices": [
          "4",
          "5",
          "6",
          "7",
          "8"
        ],
        "answer": 2,
        "explain": "103 siswa memerlukan ceil(103/20)=6 kelas, sehingga dibutuhkan 6 pengajar serentak. Tersedia hanya 5, jadi kendala pengajar membuat satu sesi tidak cukup."
      },
      {
        "topic": "Menggabungkan kendala",
        "difficulty": "Sulit",
        "stimulus": "Sebuah pusat belajar memiliki 6 ruang kelas. Setiap ruang dapat menampung 24 siswa, tetapi aturan jarak mengurangi kapasitas efektif menjadi 20 siswa per ruang. Ada 103 siswa yang mendaftar. Pusat belajar memiliki 5 pengajar matematika dan 4 pengajar bahasa; tiap kelas harus didampingi satu pengajar sesuai mata pelajaran. Seorang pengajar hanya dapat mengajar satu kelas pada satu sesi. Pusat belajar dapat membuka sesi pagi dan sore, tetapi 17 siswa hanya dapat hadir pada pagi hari karena jadwal transportasi. Pihak pengelola ingin menempatkan semua siswa tanpa melampaui kapasitas dan tanpa menempatkan siswa pagi ke sesi sore. Ruang dapat digunakan ulang di sesi berikutnya, tetapi tidak ada siswa yang dapat mengikuti dua sesi pada hari yang sama.",
        "q": "Kesimpulan paling tepat tentang rencana satu sesi adalah …",
        "choices": [
          "pasti layak karena kursi cukup",
          "tidak layak untuk satu mata pelajaran sekaligus bila semua perlu kelas berbeda dan pengajar matematika terbatas lima",
          "tidak layak karena jumlah ruang kurang dari 103",
          "pasti membutuhkan enam sesi",
          "siswa yang hanya dapat pagi harus dipindah ke sore"
        ],
        "answer": 1,
        "explain": "Kapasitas ruang cukup, tetapi untuk pembagian kelas matematika berisi maksimal 20, diperlukan enam kelas sementara hanya lima pengajar tersedia. Kelayakan harus memeriksa semua kendala, bukan kursi saja."
      },
      {
        "topic": "Volume awal",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kolam penampung berbentuk balok memiliki ukuran bagian dalam 4 meter × 3 meter × 2,5 meter. Kolam terisi 60% pada awal pekan. Pompa masuk mengalirkan 1.200 liter per jam, sementara kebocoran mengurangi air 80 liter per jam. Pada jam keempat, pompa dimatikan selama 30 menit untuk pemeriksaan dan kebocoran tetap berlangsung. Satu meter kubik setara 1.000 liter. Pengelola harus menghentikan pengisian ketika volume mencapai 90% kapasitas agar tersedia ruang untuk hujan. Sensor volume memiliki toleransi kesalahan ±100 liter. Pengelola ingin memperkirakan kapan batas tersebut tercapai dan menentukan apakah sensor perlu diperiksa ulang sebelum keputusan penghentian.",
        "q": "Volume air pada awal pekan adalah …",
        "choices": [
          "12.000 liter",
          "15.000 liter",
          "18.000 liter",
          "20.000 liter",
          "24.000 liter"
        ],
        "answer": 2,
        "explain": "Kapasitas kolam 4×3×2,5=30 m³=30.000 liter. Enam puluh persennya 18.000 liter."
      },
      {
        "topic": "Laju bersih",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kolam penampung berbentuk balok memiliki ukuran bagian dalam 4 meter × 3 meter × 2,5 meter. Kolam terisi 60% pada awal pekan. Pompa masuk mengalirkan 1.200 liter per jam, sementara kebocoran mengurangi air 80 liter per jam. Pada jam keempat, pompa dimatikan selama 30 menit untuk pemeriksaan dan kebocoran tetap berlangsung. Satu meter kubik setara 1.000 liter. Pengelola harus menghentikan pengisian ketika volume mencapai 90% kapasitas agar tersedia ruang untuk hujan. Sensor volume memiliki toleransi kesalahan ±100 liter. Pengelola ingin memperkirakan kapan batas tersebut tercapai dan menentukan apakah sensor perlu diperiksa ulang sebelum keputusan penghentian.",
        "q": "Saat pompa berjalan normal, volume bertambah bersih sebesar …",
        "choices": [
          "80 liter/jam",
          "1.120 liter/jam",
          "1.200 liter/jam",
          "1.280 liter/jam",
          "1.360 liter/jam"
        ],
        "answer": 1,
        "explain": "Aliran masuk 1.200 dikurangi kebocoran 80, sehingga kenaikan bersih 1.120 liter per jam."
      },
      {
        "topic": "Target aman",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kolam penampung berbentuk balok memiliki ukuran bagian dalam 4 meter × 3 meter × 2,5 meter. Kolam terisi 60% pada awal pekan. Pompa masuk mengalirkan 1.200 liter per jam, sementara kebocoran mengurangi air 80 liter per jam. Pada jam keempat, pompa dimatikan selama 30 menit untuk pemeriksaan dan kebocoran tetap berlangsung. Satu meter kubik setara 1.000 liter. Pengelola harus menghentikan pengisian ketika volume mencapai 90% kapasitas agar tersedia ruang untuk hujan. Sensor volume memiliki toleransi kesalahan ±100 liter. Pengelola ingin memperkirakan kapan batas tersebut tercapai dan menentukan apakah sensor perlu diperiksa ulang sebelum keputusan penghentian.",
        "q": "Batas 90% kapasitas kolam adalah …",
        "choices": [
          "24.000 liter",
          "25.000 liter",
          "26.000 liter",
          "27.000 liter",
          "28.000 liter"
        ],
        "answer": 3,
        "explain": "90%×30.000=27.000 liter."
      },
      {
        "topic": "Menilai ketidakpastian",
        "difficulty": "Sulit",
        "stimulus": "Sebuah kolam penampung berbentuk balok memiliki ukuran bagian dalam 4 meter × 3 meter × 2,5 meter. Kolam terisi 60% pada awal pekan. Pompa masuk mengalirkan 1.200 liter per jam, sementara kebocoran mengurangi air 80 liter per jam. Pada jam keempat, pompa dimatikan selama 30 menit untuk pemeriksaan dan kebocoran tetap berlangsung. Satu meter kubik setara 1.000 liter. Pengelola harus menghentikan pengisian ketika volume mencapai 90% kapasitas agar tersedia ruang untuk hujan. Sensor volume memiliki toleransi kesalahan ±100 liter. Pengelola ingin memperkirakan kapan batas tersebut tercapai dan menentukan apakah sensor perlu diperiksa ulang sebelum keputusan penghentian.",
        "q": "Mengapa toleransi sensor perlu dipertimbangkan dekat batas penghentian?",
        "choices": [
          "karena kesalahan ±100 liter dapat membuat pembacaan berbeda dari volume sebenarnya dan memicu penghentian terlalu cepat atau terlambat",
          "karena sensor mengubah kapasitas kolam",
          "karena kebocoran berhenti saat sensor aktif",
          "karena satu meter kubik sama dengan 100 liter",
          "karena pompa selalu mengalirkan tepat 100 liter"
        ],
        "answer": 0,
        "explain": "Pembacaan sensor adalah estimasi dengan rentang ketidakpastian. Keputusan keselamatan dekat ambang harus memperhitungkan rentang tersebut."
      }
    ]
  }
};
