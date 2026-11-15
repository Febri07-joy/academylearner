// Paket 1: soal terbaru dari HTML yang diberikan pengguna; 160 soal, tujuh subtes, dengan bacaan, kunci, dan pembahasan.
export const SNBT_TRYOUT_DATA = {
  "pu": {
    "name": "Penalaran Umum",
    "count": 30,
    "minutes": 30,
    "note": "Penalaran induktif, deduktif, pola, dan interpretasi data",
    "questions": [
      {
        "topic": "Penalaran sebab-akibat",
        "stimulusHtml": "<h3>Pemulihan Daerah Aliran Sungai</h3><p>Kabupaten Arunika menghadapi banjir musiman di tiga kecamatan yang dilalui Sungai Loka. Pemerintah membandingkan dua wilayah tangkapan air dengan karakter curah hujan tahunan yang relatif serupa. Wilayah Hulu menjalankan rehabilitasi vegetasi, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah Hilir tidak menjalankan program terpadu.</p><p>Setelah tiga tahun, tutupan vegetasi di Hulu meningkat dari 30% menjadi 47%, sedangkan limpasan permukaan saat hujan lebat turun 17%. Di wilayah pembanding, tutupan vegetasi hampir tidak berubah dan limpasan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa jenis tanah, kemiringan lereng, dan kepadatan bangunan juga dapat memengaruhi limpasan.</p><p>Di bagian kota, genangan masih terjadi ketika hujan ekstrem. Pemerintah menemukan saluran drainase yang tersumbat dan beberapa bagian sungai yang menyempit. Temuan ini menunjukkan bahwa pengelolaan banjir perlu dilakukan dari hulu hingga hilir.</p>",
        "stimulus": "Pemulihan Daerah Aliran Sungai\n\nKabupaten Arunika menghadapi banjir musiman di tiga kecamatan yang dilalui Sungai Loka. Pemerintah membandingkan dua wilayah tangkapan air dengan karakter curah hujan tahunan yang relatif serupa. Wilayah Hulu menjalankan rehabilitasi vegetasi, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah Hilir tidak menjalankan program terpadu.\n\nSetelah tiga tahun, tutupan vegetasi di Hulu meningkat dari 30% menjadi 47%, sedangkan limpasan permukaan saat hujan lebat turun 17%. Di wilayah pembanding, tutupan vegetasi hampir tidak berubah dan limpasan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa jenis tanah, kemiringan lereng, dan kepadatan bangunan juga dapat memengaruhi limpasan.\n\nDi bagian kota, genangan masih terjadi ketika hujan ekstrem. Pemerintah menemukan saluran drainase yang tersumbat dan beberapa bagian sungai yang menyempit. Temuan ini menunjukkan bahwa pengelolaan banjir perlu dilakukan dari hulu hingga hilir.",
        "q": "Simpulan yang paling kuat didukung data adalah ...",
        "choices": [
          "Curah hujan merupakan satu-satunya faktor yang menentukan limpasan.",
          "Program terpadu di Hulu berkaitan dengan peningkatan tutupan vegetasi dan penurunan limpasan, tetapi faktor lain tetap perlu diperhitungkan.",
          "Rehabilitasi vegetasi pasti menghilangkan banjir di seluruh kabupaten.",
          "Penyempitan sungai tidak berpengaruh terhadap genangan.",
          "Wilayah pembanding tidak pernah mengalami hujan lebat."
        ],
        "answer": 1,
        "explain": "Data menunjukkan perubahan yang terjadi bersamaan setelah program, tetapi teks secara eksplisit menyebut faktor lain. Karena itu, simpulan tidak boleh menyatakan sebab tunggal atau kepastian mutlak."
      },
      {
        "topic": "Evaluasi argumen",
        "stimulusHtml": "<h3>Pemulihan Daerah Aliran Sungai</h3><p>Kabupaten Arunika menghadapi banjir musiman di tiga kecamatan yang dilalui Sungai Loka. Pemerintah membandingkan dua wilayah tangkapan air dengan karakter curah hujan tahunan yang relatif serupa. Wilayah Hulu menjalankan rehabilitasi vegetasi, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah Hilir tidak menjalankan program terpadu.</p><p>Setelah tiga tahun, tutupan vegetasi di Hulu meningkat dari 30% menjadi 47%, sedangkan limpasan permukaan saat hujan lebat turun 17%. Di wilayah pembanding, tutupan vegetasi hampir tidak berubah dan limpasan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa jenis tanah, kemiringan lereng, dan kepadatan bangunan juga dapat memengaruhi limpasan.</p><p>Di bagian kota, genangan masih terjadi ketika hujan ekstrem. Pemerintah menemukan saluran drainase yang tersumbat dan beberapa bagian sungai yang menyempit. Temuan ini menunjukkan bahwa pengelolaan banjir perlu dilakukan dari hulu hingga hilir.</p>",
        "stimulus": "Pemulihan Daerah Aliran Sungai\n\nKabupaten Arunika menghadapi banjir musiman di tiga kecamatan yang dilalui Sungai Loka. Pemerintah membandingkan dua wilayah tangkapan air dengan karakter curah hujan tahunan yang relatif serupa. Wilayah Hulu menjalankan rehabilitasi vegetasi, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah Hilir tidak menjalankan program terpadu.\n\nSetelah tiga tahun, tutupan vegetasi di Hulu meningkat dari 30% menjadi 47%, sedangkan limpasan permukaan saat hujan lebat turun 17%. Di wilayah pembanding, tutupan vegetasi hampir tidak berubah dan limpasan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa jenis tanah, kemiringan lereng, dan kepadatan bangunan juga dapat memengaruhi limpasan.\n\nDi bagian kota, genangan masih terjadi ketika hujan ekstrem. Pemerintah menemukan saluran drainase yang tersumbat dan beberapa bagian sungai yang menyempit. Temuan ini menunjukkan bahwa pengelolaan banjir perlu dilakukan dari hulu hingga hilir.",
        "q": "Temuan tambahan yang paling membantu menguji pengaruh rehabilitasi vegetasi adalah ...",
        "choices": [
          "Warna papan informasi di lokasi rehabilitasi.",
          "Jumlah unggahan media sosial tentang banjir.",
          "Pendapat satu orang tanpa data pengukuran.",
          "Jumlah rapat pemerintah selama program.",
          "Perbandingan beberapa wilayah dengan karakter tanah dan kemiringan serupa, tetapi tingkat rehabilitasi berbeda."
        ],
        "answer": 4,
        "explain": "Wilayah pembanding yang karakteristik fisiknya sebanding membantu mengurangi pengaruh variabel perancu sehingga hubungan program dan limpasan dapat diuji lebih baik."
      },
      {
        "topic": "Penalaran kebijakan",
        "stimulusHtml": "<h3>Pemulihan Daerah Aliran Sungai</h3><p>Kabupaten Arunika menghadapi banjir musiman di tiga kecamatan yang dilalui Sungai Loka. Pemerintah membandingkan dua wilayah tangkapan air dengan karakter curah hujan tahunan yang relatif serupa. Wilayah Hulu menjalankan rehabilitasi vegetasi, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah Hilir tidak menjalankan program terpadu.</p><p>Setelah tiga tahun, tutupan vegetasi di Hulu meningkat dari 30% menjadi 47%, sedangkan limpasan permukaan saat hujan lebat turun 17%. Di wilayah pembanding, tutupan vegetasi hampir tidak berubah dan limpasan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa jenis tanah, kemiringan lereng, dan kepadatan bangunan juga dapat memengaruhi limpasan.</p><p>Di bagian kota, genangan masih terjadi ketika hujan ekstrem. Pemerintah menemukan saluran drainase yang tersumbat dan beberapa bagian sungai yang menyempit. Temuan ini menunjukkan bahwa pengelolaan banjir perlu dilakukan dari hulu hingga hilir.</p>",
        "stimulus": "Pemulihan Daerah Aliran Sungai\n\nKabupaten Arunika menghadapi banjir musiman di tiga kecamatan yang dilalui Sungai Loka. Pemerintah membandingkan dua wilayah tangkapan air dengan karakter curah hujan tahunan yang relatif serupa. Wilayah Hulu menjalankan rehabilitasi vegetasi, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah Hilir tidak menjalankan program terpadu.\n\nSetelah tiga tahun, tutupan vegetasi di Hulu meningkat dari 30% menjadi 47%, sedangkan limpasan permukaan saat hujan lebat turun 17%. Di wilayah pembanding, tutupan vegetasi hampir tidak berubah dan limpasan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa jenis tanah, kemiringan lereng, dan kepadatan bangunan juga dapat memengaruhi limpasan.\n\nDi bagian kota, genangan masih terjadi ketika hujan ekstrem. Pemerintah menemukan saluran drainase yang tersumbat dan beberapa bagian sungai yang menyempit. Temuan ini menunjukkan bahwa pengelolaan banjir perlu dilakukan dari hulu hingga hilir.",
        "q": "Berdasarkan keseluruhan bacaan, kebijakan yang paling masuk akal adalah ...",
        "choices": [
          "Hanya menanam pohon di hulu dan menghentikan pemeliharaan drainase.",
          "Memindahkan seluruh penduduk dari kabupaten.",
          "Menggabungkan rehabilitasi hulu, pemeliharaan drainase, dan perlindungan badan sungai.",
          "Memusatkan seluruh anggaran pada pelebaran jalan.",
          "Mengabaikan data limpasan karena banjir hanya fenomena alam."
        ],
        "answer": 2,
        "explain": "Bacaan memperlihatkan bahwa faktor di hulu dan hilir sama-sama berperan. Kebijakan terpadu lebih sesuai dengan bukti daripada solusi tunggal."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Jika semua analis membaca data sebelum menyimpulkan, dan sebagian anggota tim adalah analis, simpulan yang pasti benar adalah ...",
        "choices": [
          "Sebagian anggota tim membaca data sebelum menyimpulkan.",
          "Semua pembaca data adalah analis.",
          "Sebagian analis bukan anggota tim.",
          "Tidak ada anggota tim yang membaca data.",
          "Semua anggota tim membaca data."
        ],
        "answer": 0,
        "explain": "Sebagian anggota tim termasuk analis. Karena semua analis membaca data sebelum menyimpulkan, sebagian anggota tim tersebut pasti membaca data."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Tidak ada laporan final yang diterbitkan sebelum audit selesai. Laporan R telah diterbitkan. Simpulan yang tepat adalah ...",
        "choices": [
          "Audit laporan R telah selesai.",
          "Laporan R tidak pernah direvisi.",
          "Audit laporan R belum dimulai.",
          "Semua laporan telah diaudit oleh lembaga luar.",
          "Laporan R pasti salah."
        ],
        "answer": 0,
        "explain": "Aturan menyatakan penerbitan hanya terjadi setelah audit selesai. Karena R telah diterbitkan, auditnya sudah selesai."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Semua peserta lokakarya menerima sertifikat jika memenuhi kehadiran minimum. Dita menerima sertifikat. Kesimpulan yang paling hati-hati adalah ...",
        "choices": [
          "Dita memenuhi kehadiran minimum, jika sertifikat hanya diberikan berdasarkan aturan tersebut.",
          "Semua penerima sertifikat adalah panitia.",
          "Dita menjadi ketua lokakarya.",
          "Dita pasti hadir penuh setiap sesi.",
          "Dita tidak mengikuti lokakarya."
        ],
        "answer": 0,
        "explain": "Dengan asumsi aturan yang disebutkan merupakan satu-satunya dasar pemberian sertifikat, penerima sertifikat memenuhi syarat kehadiran minimum. Tidak ada dasar untuk menyimpulkan hal lain."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Jika jaringan terganggu, transaksi daring tertunda. Transaksi tidak tertunda. Dengan asumsi hubungan tersebut berlaku, simpulan yang tepat adalah ...",
        "choices": [
          "Semua transaksi dilakukan luring.",
          "Server telah dimatikan.",
          "Jaringan pasti terganggu.",
          "Tidak ada transaksi hari itu.",
          "Jaringan tidak terganggu."
        ],
        "answer": 4,
        "explain": "Ini adalah modus tollens: jika P maka Q; bukan Q; maka bukan P."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Semua tanaman di rumah kaca A mendapat penyiraman otomatis. Sebagian tanaman yang mendapat penyiraman otomatis berbunga. Pernyataan yang pasti benar adalah ...",
        "choices": [
          "Tidak ada tanaman rumah kaca A yang berbunga.",
          "Semua tanaman rumah kaca A berbunga.",
          "Sebagian tanaman berbunga berasal dari rumah kaca A.",
          "Semua tanaman yang berbunga ada di rumah kaca A.",
          "Semua tanaman rumah kaca A mendapat penyiraman otomatis."
        ],
        "answer": 4,
        "explain": "Premis pertama langsung menyatakan semua tanaman di rumah kaca A mendapat penyiraman otomatis. Premis kedua tidak memastikan tanaman berbunga berasal dari A."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Jika proposal lolos penilaian administrasi, proposal masuk penilaian substansi. Proposal X tidak masuk penilaian substansi. Maka ...",
        "choices": [
          "Penilaian substansi dibatalkan.",
          "Proposal X tidak lolos penilaian administrasi.",
          "Proposal X pasti ditolak karena isi.",
          "Semua proposal ditolak.",
          "Proposal X lolos administrasi."
        ],
        "answer": 1,
        "explain": "Jika P maka Q; bukan Q; maka bukan P. Proposal X tidak lolos tahap administrasi."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Sebagian peneliti menggunakan perangkat lunak statistik. Semua pengguna perangkat lunak statistik mengikuti pelatihan data. Pernyataan yang pasti benar adalah ...",
        "choices": [
          "Sebagian peneliti mengikuti pelatihan data.",
          "Sebagian pengguna perangkat lunak bukan peneliti.",
          "Tidak ada peneliti yang mengikuti pelatihan.",
          "Semua peneliti mengikuti pelatihan data.",
          "Semua peserta pelatihan adalah peneliti."
        ],
        "answer": 0,
        "explain": "Sebagian peneliti adalah pengguna perangkat lunak. Semua pengguna mengikuti pelatihan, sehingga sebagian peneliti mengikuti pelatihan."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Tidak satu pun kendaraan listrik dalam daftar uji menggunakan bahan bakar bensin. Kendaraan K menggunakan bensin. Maka ...",
        "choices": [
          "K termasuk kendaraan listrik dalam daftar uji.",
          "K tidak memiliki mesin.",
          "Semua kendaraan bensin tidak efisien.",
          "K bukan kendaraan listrik dalam daftar uji.",
          "K tidak pernah diuji."
        ],
        "answer": 3,
        "explain": "Kendaraan listrik dalam daftar tidak menggunakan bensin. Karena K menggunakan bensin, K tidak termasuk kelompok tersebut."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Semua buku di rak A berkode biru. Buku M berkode biru. Simpulan yang valid adalah ...",
        "choices": [
          "Rak A tidak memiliki buku lain.",
          "M pasti berada di rak A.",
          "Semua kode biru hanya ada di rak A.",
          "M mungkin berada di rak A, tetapi tidak dapat dipastikan.",
          "M pasti bukan buku."
        ],
        "answer": 3,
        "explain": "Implikasi satu arah tidak dapat dibalik. Buku di rak A berkode biru, tetapi buku berkode biru belum tentu berada di rak A."
      },
      {
        "topic": "Penalaran deduktif",
        "q": "Jika sistem cadangan aktif, layanan tetap berjalan saat server utama gagal. Server utama gagal dan layanan berhenti. Simpulan yang paling tepat adalah ...",
        "choices": [
          "Server utama tidak gagal.",
          "Sistem cadangan tidak aktif, dengan asumsi pernyataan sebab-akibat berlaku.",
          "Sistem cadangan aktif.",
          "Semua sistem cadangan rusak.",
          "Layanan tidak membutuhkan server."
        ],
        "answer": 1,
        "explain": "Jika cadangan aktif, layanan tetap berjalan saat server utama gagal. Karena layanan berhenti ketika server utama gagal, cadangan tidak aktif dalam kondisi yang digambarkan."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 120, 150, 180, 210, 240, 270, ... Angka berikutnya adalah ...",
        "choices": [
          "307",
          "313",
          "300",
          "600",
          "296"
        ],
        "answer": 2,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Setiap suku bertambah 30. Hasilnya 300."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 5, 9, 17, 33, 65, 129, ... Angka berikutnya adalah ...",
        "choices": [
          "253",
          "270",
          "514",
          "257",
          "264"
        ],
        "answer": 3,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Setiap suku dikali 2 lalu dikurangi 1. Hasilnya 257."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 3, 6, 11, 18, 27, 38, ... Angka berikutnya adalah ...",
        "choices": [
          "51",
          "64",
          "47",
          "58",
          "102"
        ],
        "answer": 0,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Selisih berturut-turut adalah 3, 5, 7, 9, 11, sehingga selisih berikutnya 13. Hasilnya 51."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 2, 6, 18, 54, 162, 486, ... Angka berikutnya adalah ...",
        "choices": [
          "1454",
          "1465",
          "2916",
          "1471",
          "1458"
        ],
        "answer": 4,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Setiap suku dikali 3. Hasilnya 1458."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 81, 72, 64, 57, 51, 46, ... Angka berikutnya adalah ...",
        "choices": [
          "42",
          "84",
          "49",
          "38",
          "55"
        ],
        "answer": 0,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Pengurangan berturut-turut adalah 9, 8, 7, 6, 5, lalu 4. Hasilnya 42."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 4, 7, 13, 25, 49, 97, ... Angka berikutnya adalah ...",
        "choices": [
          "200",
          "206",
          "386",
          "193",
          "189"
        ],
        "answer": 3,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Setiap suku dikali 2 lalu dikurangi 1. Hasilnya 193."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 1, 4, 10, 22, 46, 94, ... Angka berikutnya adalah ...",
        "choices": [
          "203",
          "186",
          "190",
          "380",
          "197"
        ],
        "answer": 2,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Selisihnya 3, 6, 12, 24, 48, 96. Hasilnya 190."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 7, 14, 28, 56, 112, 224, ... Angka berikutnya adalah ...",
        "choices": [
          "444",
          "448",
          "455",
          "461",
          "896"
        ],
        "answer": 1,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Setiap suku dikali 2. Hasilnya 448."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 100, 90, 81, 73, 66, 60, ... Angka berikutnya adalah ...",
        "choices": [
          "110",
          "62",
          "68",
          "51",
          "55"
        ],
        "answer": 4,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Pengurangan berturut-turut 10, 9, 8, 7, 6, 5. Hasilnya 55."
      },
      {
        "topic": "Pola bilangan",
        "q": "Perhatikan pola berikut: 2, 5, 11, 23, 47, 95, ... Angka berikutnya adalah ...",
        "choices": [
          "187",
          "198",
          "382",
          "191",
          "204"
        ],
        "answer": 3,
        "explain": "Pola pada deret ini mengikuti aturan yang konsisten. Setiap suku dikali 2 lalu ditambah 1. Hasilnya 191."
      },
      {
        "topic": "Interpretasi kuantitatif",
        "q": "Indeks partisipasi sebuah program naik dari 80 menjadi 88. Berapa persen kenaikannya?",
        "choices": [
          "15",
          "8",
          "20",
          "10",
          "5"
        ],
        "answer": 3,
        "explain": "Persentase kenaikan = (nilai akhir − nilai awal) ÷ nilai awal × 100%. Hasilnya 10%."
      },
      {
        "topic": "Interpretasi kuantitatif",
        "q": "Indeks partisipasi sebuah program naik dari 100 menjadi 115. Berapa persen kenaikannya?",
        "choices": [
          "13",
          "20",
          "10",
          "25",
          "15"
        ],
        "answer": 4,
        "explain": "Persentase kenaikan = (nilai akhir − nilai awal) ÷ nilai awal × 100%. Hasilnya 15%."
      },
      {
        "topic": "Interpretasi kuantitatif",
        "q": "Indeks partisipasi sebuah program naik dari 120 menjadi 144. Berapa persen kenaikannya?",
        "choices": [
          "20",
          "30",
          "25",
          "15",
          "18"
        ],
        "answer": 0,
        "explain": "Persentase kenaikan = (nilai akhir − nilai awal) ÷ nilai awal × 100%. Hasilnya 20%."
      },
      {
        "topic": "Interpretasi kuantitatif",
        "q": "Indeks partisipasi sebuah program naik dari 140 menjadi 175. Berapa persen kenaikannya?",
        "choices": [
          "20",
          "35",
          "25",
          "23",
          "30"
        ],
        "answer": 2,
        "explain": "Persentase kenaikan = (nilai akhir − nilai awal) ÷ nilai awal × 100%. Hasilnya 25%."
      },
      {
        "topic": "Interpretasi kuantitatif",
        "q": "Indeks partisipasi sebuah program naik dari 160 menjadi 208. Berapa persen kenaikannya?",
        "choices": [
          "35",
          "28",
          "25",
          "30",
          "40"
        ],
        "answer": 3,
        "explain": "Persentase kenaikan = (nilai akhir − nilai awal) ÷ nilai awal × 100%. Hasilnya 30%."
      },
      {
        "topic": "Analisis pernyataan",
        "q": "Sebuah perpustakaan mencatat bahwa setelah jam buka diperpanjang, jumlah kunjungan naik 25%. Pada periode yang sama, sekolah juga meluncurkan program membaca wajib. Pernyataan yang paling tepat tentang data tersebut adalah ...",
        "choices": [
          "Data tersebut membuktikan perpustakaan tidak memerlukan evaluasi lanjutan.",
          "Kenaikan kunjungan terjadi bersamaan dengan dua perubahan, sehingga kontribusi masing-masing belum dapat dipisahkan.",
          "Program membaca wajib pasti tidak berpengaruh.",
          "Kenaikan kunjungan membuktikan semua siswa membaca lebih banyak.",
          "Perpanjangan jam buka pasti menjadi satu-satunya penyebab kenaikan kunjungan."
        ],
        "answer": 1,
        "explain": "Dua kebijakan diterapkan pada periode yang sama. Tanpa rancangan pembanding atau pengukuran tambahan, pengaruh masing-masing kebijakan belum dapat dipisahkan."
      },
      {
        "topic": "Penalaran perbandingan",
        "q": "Dalam survei, 60 dari 100 responden di Wilayah P memilih angkutan umum. Di Wilayah Q, 84 dari 140 responden memilih angkutan umum. Kesimpulan yang tepat adalah ...",
        "choices": [
          "Proporsi pemilih angkutan umum di Q lebih tinggi.",
          "Jumlah pemilih di P dan Q sama.",
          "Data tidak dapat dibandingkan karena ukuran sampel berbeda.",
          "Proporsi pemilih angkutan umum di P lebih tinggi.",
          "Proporsi di kedua wilayah sama."
        ],
        "answer": 4,
        "explain": "Proporsi P = 60/100 = 60%. Proporsi Q = 84/140 = 60%. Jadi proporsinya sama, meskipun jumlah responden berbeda."
      }
    ]
  },
  "ppu": {
    "name": "Pengetahuan dan Pemahaman Umum",
    "count": 20,
    "minutes": 15,
    "note": "Kosakata, makna kontekstual, dan relasi gagasan",
    "questions": [
      {
        "topic": "Kosakata dalam konteks",
        "q": "Pemerintah menilai aksesibilitas layanan publik bagi warga lanjut usia. Makna kata aksesibilitas adalah ...",
        "choices": [
          "Kewenangan mengambil keputusan.",
          "Kecepatan penyelesaian administrasi.",
          "Kemudahan untuk dijangkau atau digunakan.",
          "Kesamaan pendapat seluruh warga.",
          "Kewajiban membayar layanan."
        ],
        "answer": 2,
        "explain": "Aksesibilitas merujuk pada tingkat kemudahan suatu layanan atau fasilitas untuk dicapai dan digunakan."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Program mitigasi banjir dilakukan sebelum musim hujan tiba. Makna kata mitigasi adalah ...",
        "choices": [
          "Pencatatan kejadian setelah bencana.",
          "Pemindahan tanggung jawab.",
          "Penghapusan seluruh aturan.",
          "Upaya mengurangi risiko atau dampak.",
          "Proses memperbesar kerusakan."
        ],
        "answer": 3,
        "explain": "Mitigasi adalah tindakan untuk mengurangi risiko atau dampak suatu ancaman."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Laporan penggunaan dana harus transparan dan akuntabel. Kata akuntabel bermakna ...",
        "choices": [
          "Dapat dipertanggungjawabkan.",
          "Tidak memiliki tujuan.",
          "Tidak dapat diperiksa.",
          "Sulit dipahami.",
          "Bersifat sementara."
        ],
        "answer": 0,
        "explain": "Akuntabel berarti dapat dipertanggungjawabkan, termasuk dari segi proses dan hasil."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Resiliensi masyarakat terlihat ketika warga mampu pulih setelah gangguan ekonomi. Makna resiliensi adalah ...",
        "choices": [
          "Keinginan menghindari perubahan.",
          "Kecenderungan menolak informasi.",
          "Kebiasaan menunda keputusan.",
          "Kemampuan memperluas wilayah.",
          "Kemampuan bertahan dan pulih menghadapi tekanan."
        ],
        "answer": 4,
        "explain": "Resiliensi adalah kemampuan sistem atau masyarakat untuk bertahan, beradaptasi, dan pulih dari gangguan."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Pemerintah memberikan insentif bagi pelaku usaha yang mengurangi limbah. Makna insentif adalah ...",
        "choices": [
          "Dorongan atau penghargaan untuk memicu tindakan.",
          "Penundaan kegiatan.",
          "Larangan yang bersifat mutlak.",
          "Laporan hasil pemeriksaan.",
          "Sanksi atas pelanggaran."
        ],
        "answer": 0,
        "explain": "Insentif merupakan dorongan, keuntungan, atau penghargaan yang diberikan untuk mendorong perilaku tertentu."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Kebijakan itu menunjukkan paradoks: semakin banyak kendaraan dibangun, semakin lambat perjalanan. Makna paradoks adalah ...",
        "choices": [
          "Peristiwa yang selalu berulang.",
          "Kesimpulan yang pasti benar.",
          "Penjelasan yang tidak memiliki data.",
          "Keadaan yang tampak bertentangan dengan dugaan umum.",
          "Perubahan yang tidak terukur."
        ],
        "answer": 3,
        "explain": "Paradoks adalah keadaan yang tampak bertentangan dengan intuisi atau dugaan, tetapi dapat terjadi."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Sumber informasi tersebut dinilai kredibel karena metodenya terbuka. Makna kredibel adalah ...",
        "choices": [
          "Bersifat rahasia.",
          "Tidak relevan.",
          "Dapat dipercaya.",
          "Sulit diakses.",
          "Mudah diubah."
        ],
        "answer": 2,
        "explain": "Kredibel berarti layak dipercaya karena memiliki dasar atau reputasi yang dapat dipertanggungjawabkan."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Evaluasi komprehensif menilai aspek biaya, manfaat, dan dampak sosial. Makna komprehensif adalah ...",
        "choices": [
          "Tidak sistematis.",
          "Menyeluruh.",
          "Terbatas.",
          "Sementara.",
          "Sepihak."
        ],
        "answer": 1,
        "explain": "Komprehensif berarti mencakup berbagai aspek secara luas dan menyeluruh."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Disparitas akses pendidikan antardaerah masih terlihat. Makna disparitas adalah ...",
        "choices": [
          "Penyebaran informasi.",
          "Kesepakatan bersama.",
          "Keseragaman layanan.",
          "Peningkatan kualitas.",
          "Kesenjangan atau perbedaan yang mencolok."
        ],
        "answer": 4,
        "explain": "Disparitas merujuk pada kesenjangan atau perbedaan yang nyata di antara dua kelompok atau wilayah."
      },
      {
        "topic": "Kosakata dalam konteks",
        "q": "Data tiga tahun terakhir lebih relevan untuk menggambarkan kondisi saat ini. Makna relevan adalah ...",
        "choices": [
          "Tidak dapat diverifikasi.",
          "Bersifat permanen.",
          "Terlalu rinci untuk dibaca.",
          "Berkaitan dan sesuai dengan persoalan.",
          "Berlawanan dengan fakta."
        ],
        "answer": 3,
        "explain": "Relevan berarti memiliki hubungan yang sesuai dengan topik atau kebutuhan analisis."
      },
      {
        "topic": "Kontras",
        "q": "Kata yang memiliki hubungan makna berlawanan dengan “stagnan” adalah ...",
        "choices": [
          "Mandek.",
          "Berkembang.",
          "Tidak bergerak.",
          "Tetap.",
          "Terhenti."
        ],
        "answer": 1,
        "explain": "Stagnan berarti tidak berkembang atau tidak bergerak. Lawan maknanya adalah berkembang."
      },
      {
        "topic": "Sinonim",
        "q": "Sinonim paling tepat untuk kata “presisi” dalam konteks pengukuran adalah ...",
        "choices": [
          "Kerumitan.",
          "Kecermatan atau ketelitian.",
          "Kebaruan.",
          "Keluasan.",
          "Kecepatan."
        ],
        "answer": 1,
        "explain": "Presisi berkaitan dengan kecermatan atau konsistensi hasil pengukuran; istilah ini perlu dibedakan dari akurasi yang merujuk pada kedekatan dengan nilai benar."
      },
      {
        "topic": "Makna istilah",
        "q": "Dalam diskusi kebijakan, “implementasi” merujuk pada ...",
        "choices": [
          "Penghapusan tujuan kebijakan.",
          "Penyusunan daftar masalah saja.",
          "Pelaksanaan rencana atau kebijakan.",
          "Penyampaian opini pribadi.",
          "Penilaian tanpa pelaksanaan."
        ],
        "answer": 2,
        "explain": "Implementasi adalah tahap penerapan atau pelaksanaan rencana/kebijakan."
      },
      {
        "topic": "Hubungan kata",
        "q": "Hubungan “dokter : pasien” paling sepadan dengan ...",
        "choices": [
          "Petani : cangkul.",
          "Hujan : payung.",
          "Buku : rak.",
          "Pena : tinta.",
          "Guru : murid."
        ],
        "answer": 4,
        "explain": "Dokter memberikan layanan kepada pasien; guru memberikan layanan pendidikan kepada murid."
      },
      {
        "topic": "Analogi",
        "q": "“Benih : tanaman” memiliki hubungan perkembangan yang paling mirip dengan ...",
        "choices": [
          "Telur : burung.",
          "Akar : pupuk.",
          "Bunga : warna.",
          "Daun : pohon.",
          "Tanah : air."
        ],
        "answer": 0,
        "explain": "Benih berkembang menjadi tanaman, sebagaimana telur berkembang menjadi burung."
      },
      {
        "topic": "Makna konjungsi",
        "q": "Kalimat “Program diperluas, sedangkan evaluasi tetap dilakukan” menggunakan konjungsi yang menyatakan ...",
        "choices": [
          "Sebab-akibat.",
          "Syarat.",
          "Pertentangan atau perbandingan.",
          "Tujuan.",
          "Urutan waktu."
        ],
        "answer": 2,
        "explain": "Sedangkan menghubungkan dua keadaan yang dibandingkan atau dipertentangkan."
      },
      {
        "topic": "Makna imbuhan",
        "q": "Kata “keberlanjutan” dalam konteks program berarti ...",
        "choices": [
          "Kemampuan untuk terus berlangsung.",
          "Jumlah peserta awal.",
          "Penghapusan rencana.",
          "Kegiatan yang dilakukan sekali.",
          "Kecepatan memulai kegiatan."
        ],
        "answer": 0,
        "explain": "Keberlanjutan mengacu pada kemampuan program untuk terus berjalan dalam jangka panjang."
      },
      {
        "topic": "Rujukan kata",
        "q": "“Nadia meminjam buku dari perpustakaan. Buku itu akan dikembalikannya Jumat.” Kata “itu” merujuk pada ...",
        "choices": [
          "Perpustakaan.",
          "Peminjaman.",
          "Buku.",
          "Nadia.",
          "Jumat."
        ],
        "answer": 2,
        "explain": "Kata penunjuk “itu” mengacu pada nomina buku pada kalimat sebelumnya."
      },
      {
        "topic": "Ketepatan diksi",
        "q": "Kalimat yang menggunakan kata baku secara tepat adalah ...",
        "choices": [
          "Ijin kegiatan telah diterbitkan.",
          "Analisa data sudah selesai.",
          "Aktifitas siswa dicatat.",
          "Resiko proyek harus dievaluasi.",
          "Risiko proyek harus dievaluasi."
        ],
        "answer": 4,
        "explain": "Bentuk baku yang tepat adalah risiko. Bentuk baku lainnya: izin, analisis, aktivitas."
      },
      {
        "topic": "Simpulan wacana",
        "q": "Sebuah laporan menyatakan bahwa penggunaan transportasi umum naik, tetapi kemacetan tidak berubah karena jumlah perjalanan kendaraan pribadi juga meningkat. Simpulan paling tepat adalah ...",
        "choices": [
          "Kemacetan hanya dipengaruhi cuaca.",
          "Kenaikan pengguna angkutan umum selalu menghapus kemacetan.",
          "Perubahan satu indikator belum cukup untuk menyimpulkan perbaikan sistem transportasi.",
          "Kendaraan pribadi tidak memengaruhi lalu lintas.",
          "Transportasi umum tidak memiliki manfaat apa pun."
        ],
        "answer": 2,
        "explain": "Simpulan harus mempertimbangkan dua tren. Peningkatan pengguna angkutan umum belum tentu menurunkan kemacetan jika perjalanan kendaraan pribadi ikut meningkat."
      }
    ]
  },
  "pbm": {
    "name": "Pemahaman Bacaan dan Menulis",
    "count": 20,
    "minutes": 25,
    "note": "Kaidah bahasa, penyuntingan, dan organisasi teks",
    "questions": [
      {
        "topic": "Kalimat efektif",
        "q": "Perbaikan paling efektif untuk kalimat “Para peserta-peserta diwajibkan untuk agar mengisi formulir terlebih dahulu” adalah ...",
        "choices": [
          "Para peserta-peserta wajib mengisi formulir terlebih dahulu.",
          "Peserta diwajibkan mengisi formulir terlebih dahulu.",
          "Para peserta diwajibkan agar untuk mengisi formulir terlebih dahulu.",
          "Peserta diwajibkan untuk agar mengisi formulir terlebih dahulu.",
          "Semua para peserta diwajibkan untuk mengisi formulir terlebih dahulu."
        ],
        "answer": 1,
        "explain": "Perbaikan tersebut menghilangkan penanda jamak ganda serta pasangan kata yang mubazir."
      },
      {
        "topic": "Kalimat efektif",
        "q": "Kalimat yang paling hemat dan jelas adalah ...",
        "choices": [
          "Sekolah mengadakan evaluasi demi untuk peningkatan mutu.",
          "Dalam rangka untuk meningkatkan mutu maka evaluasi diadakan sekolah.",
          "Sekolah mengadakan evaluasi yang bertujuan untuk agar mutu meningkat.",
          "Demi untuk meningkatkan mutu, sekolah mengadakan evaluasi.",
          "Untuk meningkatkan mutu, sekolah mengadakan evaluasi."
        ],
        "answer": 4,
        "explain": "Kalimat efektif menghindari pasangan kata mubazir seperti “demi untuk” dan “dalam rangka untuk”."
      },
      {
        "topic": "Ejaan",
        "q": "Penulisan yang tepat adalah ...",
        "choices": [
          "Kerja sama antarsekolah perlu ditingkatkan.",
          "Kerjasama antarsekolah perlu ditingkatkan.",
          "Kerja-sama antarsekolah perlu di tingkatkan.",
          "Kerjasama antar sekolah perlu ditingkatkan.",
          "Kerja sama antar sekolah perlu di tingkatkan."
        ],
        "answer": 0,
        "explain": "Bentuk baku ditulis kerja sama (terpisah), sedangkan bentuk terikat antar- dirangkai dengan kata yang mengikutinya: antarsekolah."
      },
      {
        "topic": "Tanda baca",
        "q": "Penulisan perincian yang tepat adalah ...",
        "choices": [
          "Peserta membawa buku pensil dan, penggaris.",
          "Peserta membawa buku; pensil dan, penggaris.",
          "Peserta membawa: buku pensil, dan penggaris.",
          "Peserta membawa, buku, pensil dan penggaris.",
          "Peserta membawa buku, pensil, dan penggaris."
        ],
        "answer": 4,
        "explain": "Perincian tiga unsur dipisahkan koma, dengan koma sebelum “dan” pada perincian."
      },
      {
        "topic": "Koherensi",
        "q": "Kalimat yang paling tepat untuk melanjutkan paragraf tentang manfaat ruang hijau sekaligus memberi batasan adalah ...",
        "choices": [
          "Dengan demikian, seluruh taman pasti menyelesaikan persoalan polusi.",
          "Sebaliknya, semua kota memiliki kondisi yang sama.",
          "Namun, manfaat tersebut bergantung pada lokasi, kualitas vegetasi, dan pemeliharaan.",
          "Oleh sebab itu, taman tidak perlu dirawat.",
          "Selain itu, harga telepon seluler terus berubah."
        ],
        "answer": 2,
        "explain": "Konjungsi “Namun” memperkenalkan batasan yang masih berkaitan dengan manfaat ruang hijau."
      },
      {
        "topic": "Urutan kalimat",
        "q": "(1) Kompos matang dapat digunakan untuk menyuburkan tanah. (2) Sampah organik dipilah dari bahan anorganik. (3) Bahan organik dicacah. (4) Campuran dijaga kelembapannya selama penguraian. Urutan logis adalah ...",
        "choices": [
          "1–2–3–4",
          "4–3–2–1",
          "3–1–2–4",
          "2–3–4–1",
          "2–4–1–3"
        ],
        "answer": 3,
        "explain": "Urutan proses dimulai dari pemilahan, pencacahan, penguraian, lalu pemanfaatan kompos."
      },
      {
        "topic": "Ide pokok",
        "q": "Paragraf menjelaskan bahwa perpustakaan bukan hanya tempat menyimpan buku, melainkan ruang belajar, diskusi, dan akses sumber digital. Ide pokoknya adalah ...",
        "choices": [
          "Semua diskusi harus dilakukan di perpustakaan.",
          "Sumber digital selalu lebih baik daripada buku.",
          "Perpustakaan memiliki fungsi yang berkembang sebagai pusat belajar.",
          "Perpustakaan hanya digunakan siswa.",
          "Buku cetak tidak lagi dibutuhkan."
        ],
        "answer": 2,
        "explain": "Kalimat-kalimat pendukung menguraikan fungsi perpustakaan yang lebih luas daripada penyimpanan buku."
      },
      {
        "topic": "Kalimat sumbang",
        "q": "Paragraf membahas manfaat transportasi publik bagi mobilitas warga. Kalimat yang paling mungkin menjadi kalimat sumbang adalah ...",
        "choices": [
          "Tarif terjangkau dapat memperluas akses masyarakat.",
          "Angkutan umum dapat mengurangi kebutuhan perjalanan kendaraan pribadi.",
          "Jadwal yang teratur membantu pengguna merencanakan perjalanan.",
          "Integrasi antarmoda memudahkan perpindahan penumpang.",
          "Warna cat rumah dipengaruhi selera pemiliknya."
        ],
        "answer": 4,
        "explain": "Kalimat tentang warna cat rumah tidak berhubungan dengan topik transportasi publik."
      },
      {
        "topic": "Perbaikan diksi",
        "q": "Kalimat “Peneliti melakukan pengamatan terhadap fenomena yang terjadi di lapangan” dapat dipadatkan menjadi ...",
        "choices": [
          "Pengamatan dilakukan peneliti terhadap yang terjadi.",
          "Peneliti melakukan pengamatan yang terhadap fenomena lapangan.",
          "Fenomena melakukan peneliti pengamatan di lapangan.",
          "Peneliti terhadap pengamatan fenomena terjadi.",
          "Peneliti mengamati fenomena di lapangan."
        ],
        "answer": 4,
        "explain": "Kata kerja “mengamati” menyampaikan makna secara langsung dan menghindari nominalisasi yang tidak diperlukan."
      },
      {
        "topic": "Kepaduan",
        "q": "Kalimat penutup yang paling tepat untuk paragraf tentang pentingnya data sebelum membuat kebijakan adalah ...",
        "choices": [
          "Meskipun demikian, warna gedung harus selalu biru.",
          "Sebaliknya, kebijakan tidak berhubungan dengan masyarakat.",
          "Selanjutnya, semua masalah pasti selesai sendiri.",
          "Oleh karena itu, keputusan perlu didasarkan pada data yang relevan dan dapat diuji.",
          "Di sisi lain, data tidak pernah diperlukan."
        ],
        "answer": 3,
        "explain": "Kalimat penutup yang dipilih merangkum gagasan paragraf dan memberi penegasan yang logis."
      },
      {
        "topic": "Kalimat efektif",
        "q": "Kalimat yang paling efektif adalah ...",
        "choices": [
          "Banyak warga-warga menghadiri forum itu.",
          "Para warga-warga banyak menghadiri forum itu.",
          "Banyak para warga menghadiri forum itu.",
          "Banyak warga menghadiri forum itu.",
          "Warga banyak-banyak menghadiri forum itu."
        ],
        "answer": 3,
        "explain": "“Banyak” sudah menyatakan jamak sehingga “warga-warga” tidak diperlukan."
      },
      {
        "topic": "Ejaan",
        "q": "Penulisan kata depan yang tepat terdapat pada kalimat ...",
        "choices": [
          "Buku itu di dalam simpan lemari.",
          "Buku itu disimpan di dalam lemari.",
          "Buku itu di-simpan di dalam lemari.",
          "Buku itu disimpan didalam lemari.",
          "Buku itu di simpan didalam lemari."
        ],
        "answer": 1,
        "explain": "Kata depan di ditulis terpisah: di dalam. Imbuhan di- pada disimpan ditulis serangkai."
      },
      {
        "topic": "Konjungsi",
        "q": "Konjungsi yang tepat untuk melengkapi “Data sudah terkumpul, ... analisis belum dapat dilakukan karena beberapa variabel belum lengkap” adalah ...",
        "choices": [
          "agar",
          "namun",
          "sehingga",
          "supaya",
          "karena"
        ],
        "answer": 1,
        "explain": "Hubungan antarklausa menyatakan pertentangan antara data terkumpul dan analisis yang belum dapat dilakukan."
      },
      {
        "topic": "Susunan gagasan",
        "q": "Urutan gagasan yang logis untuk paragraf prosedur adalah ...",
        "choices": [
          "Langkah, hasil, persiapan, tujuan.",
          "Persiapan, hasil, tujuan, langkah.",
          "Hasil, tujuan, langkah, persiapan.",
          "Hasil, langkah, tujuan, persiapan.",
          "Tujuan, persiapan, langkah pelaksanaan, hasil."
        ],
        "answer": 4,
        "explain": "Paragraf prosedur umumnya memperkenalkan tujuan, menyebut persiapan, menjelaskan langkah, lalu menyampaikan hasil/penutup."
      },
      {
        "topic": "Kalimat utama",
        "q": "Kalimat “Pengelolaan sampah memerlukan perubahan perilaku dan dukungan infrastruktur” paling tepat dikembangkan dengan ...",
        "choices": [
          "Uraian tentang pemilahan, fasilitas pengolahan, dan partisipasi warga.",
          "Pendapat tanpa hubungan dengan sampah.",
          "Deskripsi cuaca di negara lain.",
          "Daftar warna kendaraan di pusat kota.",
          "Riwayat penemuan alat musik."
        ],
        "answer": 0,
        "explain": "Kalimat pengembang harus menjelaskan dua unsur utama: perilaku masyarakat dan infrastruktur."
      },
      {
        "topic": "Makna rujukan",
        "q": "“Program tersebut dievaluasi setiap semester. Hasil evaluasi digunakan untuk memperbaiki pelaksanaan.” Frasa “hasil evaluasi” merujuk pada ...",
        "choices": [
          "Temuan dari proses penilaian program.",
          "Pelaksanaan yang belum dimulai.",
          "Program tersebut.",
          "Setiap semester sebagai waktu.",
          "Pihak yang tidak terlibat."
        ],
        "answer": 0,
        "explain": "Frasa tersebut menunjuk pada temuan atau keluaran dari kegiatan evaluasi."
      },
      {
        "topic": "Kalimat baku",
        "q": "Kalimat baku adalah ...",
        "choices": [
          "Ia sekadar menyampaikan usulan.",
          "Dia merubah susunan laporan.",
          "Aktifitas itu berlangsung rutin.",
          "Mereka menganalisa hasil survei.",
          "Ia sekedar menyampaikan usulan."
        ],
        "answer": 0,
        "explain": "Bentuk baku: sekadar, mengubah, menganalisis, aktivitas."
      },
      {
        "topic": "Paragraf padu",
        "q": "Kalimat yang paling tepat menjadi kalimat kedua setelah “Ketersediaan air bersih merupakan kebutuhan dasar masyarakat” adalah ...",
        "choices": [
          "Sementara itu, film terbaru mendapat penghargaan.",
          "Dengan demikian, semua sungai harus ditutup.",
          "Selain itu, warna seragam berbeda-beda.",
          "Karena itu, kualitas sumber air dan jaringan distribusi perlu dijaga.",
          "Namun, kebutuhan air tidak berkaitan dengan kesehatan."
        ],
        "answer": 3,
        "explain": "Kalimat tersebut menjelaskan implikasi langsung dari pentingnya air bersih."
      },
      {
        "topic": "Tanda baca",
        "q": "Kalimat dengan penggunaan koma yang tepat adalah ...",
        "choices": [
          "Setelah rapat, selesai panitia menyusun laporan.",
          "Setelah rapat selesai panitia, menyusun laporan.",
          "Setelah rapat selesai panitia menyusun, laporan.",
          "Setelah, rapat selesai panitia menyusun laporan.",
          "Setelah rapat selesai, panitia menyusun laporan."
        ],
        "answer": 4,
        "explain": "Koma digunakan setelah anak kalimat yang mendahului induk kalimat."
      },
      {
        "topic": "Tujuan teks",
        "q": "Teks yang menyajikan masalah, data pendukung, analisis, dan rekomendasi terutama bertujuan untuk ...",
        "choices": [
          "Menceritakan pengalaman pribadi semata.",
          "Menyampaikan hasil kajian dan dasar rekomendasi.",
          "Menghibur pembaca melalui tokoh fiksi.",
          "Membuat pembaca menghafal daftar kata.",
          "Menggambarkan suasana tanpa tujuan."
        ],
        "answer": 1,
        "explain": "Struktur tersebut merupakan pola laporan analitis atau argumentatif yang mengarah pada rekomendasi."
      }
    ]
  },
  "pk": {
    "name": "Pengetahuan Kuantitatif",
    "count": 20,
    "minutes": 20,
    "note": "Rasio, persentase, aljabar, statistika, dan geometri",
    "questions": [
      {
        "topic": "Rasio",
        "q": "Perbandingan buku fiksi dan nonfiksi di perpustakaan adalah 3 : 5. Jika jumlah seluruh buku 640, jumlah buku nonfiksi adalah ...",
        "choices": [
          "360",
          "320",
          "240",
          "400",
          "480"
        ],
        "answer": 3,
        "explain": "Jumlah bagian = 8. Satu bagian = 640/8 = 80. Buku nonfiksi = 5×80 = 400."
      },
      {
        "topic": "Persentase",
        "q": "Harga barang Rp240.000 mendapat diskon 15%. Harga setelah diskon adalah ...",
        "choices": [
          "204000",
          "210000",
          "216000",
          "196000",
          "200000"
        ],
        "answer": 0,
        "explain": "Diskon = 0,15×240.000 = 36.000. Harga akhir = 204.000."
      },
      {
        "topic": "Rata-rata",
        "q": "Rata-rata lima nilai adalah 76. Empat nilai pertama berjumlah 292. Nilai kelima adalah ...",
        "choices": [
          "78",
          "88",
          "82",
          "80",
          "86"
        ],
        "answer": 1,
        "explain": "Jumlah seluruh nilai = 5×76 = 380. Nilai kelima = 380−292 = 88."
      },
      {
        "topic": "Persamaan",
        "q": "Jika 3x − 7 = 2x + 9, nilai x adalah ...",
        "choices": [
          "15",
          "17",
          "18",
          "16",
          "14"
        ],
        "answer": 3,
        "explain": "3x−7=2x+9, sehingga x=16."
      },
      {
        "topic": "Perbandingan",
        "q": "Sebuah pekerjaan selesai dalam 12 hari oleh 8 pekerja dengan produktivitas sama. Jika pekerjanya menjadi 6, waktu yang dibutuhkan adalah ...",
        "choices": [
          "14",
          "18",
          "15",
          "17",
          "16"
        ],
        "answer": 4,
        "explain": "Total beban kerja = 8×12 = 96 hari-orang. Dengan 6 pekerja, waktu = 96/6 = 16 hari."
      },
      {
        "topic": "Peluang",
        "q": "Sebuah kotak berisi 4 bola merah, 3 biru, dan 5 putih. Peluang mengambil bola biru dalam satu pengambilan acak adalah ...",
        "choices": [
          "1/4",
          "3/5",
          "1/3",
          "1/5",
          "5/12"
        ],
        "answer": 0,
        "explain": "Jumlah bola = 12. Peluang biru = 3/12 = 1/4."
      },
      {
        "topic": "Barisan",
        "q": "Barisan aritmetika memiliki suku pertama 7 dan beda 4. Suku ke-12 adalah ...",
        "choices": [
          "51",
          "53",
          "47",
          "55",
          "49"
        ],
        "answer": 0,
        "explain": "Un = a+(n−1)b = 7+11×4 = 51."
      },
      {
        "topic": "Luas",
        "q": "Persegi panjang memiliki panjang 18 cm dan lebar 11 cm. Kelilingnya adalah ...",
        "choices": [
          "62",
          "48",
          "52",
          "56",
          "58"
        ],
        "answer": 4,
        "explain": "Keliling = 2(p+l)=2(18+11)=58 cm."
      },
      {
        "topic": "Sistem persamaan",
        "q": "x+y=17 dan x−y=5. Nilai x adalah ...",
        "choices": [
          "14",
          "9",
          "11",
          "12",
          "6"
        ],
        "answer": 2,
        "explain": "Menjumlahkan kedua persamaan menghasilkan 2x=22, sehingga x=11."
      },
      {
        "topic": "Statistika",
        "q": "Data 4, 6, 7, 9, 14 memiliki median ...",
        "choices": [
          "7",
          "14",
          "9",
          "6",
          "8"
        ],
        "answer": 0,
        "explain": "Data berjumlah lima dan sudah berurutan. Nilai tengah adalah 7."
      },
      {
        "topic": "Pangkat",
        "q": "Nilai 2³ × 2⁴ adalah ...",
        "choices": [
          "64",
          "128",
          "256",
          "96",
          "512"
        ],
        "answer": 1,
        "explain": "Jika basis sama, pangkat dijumlahkan: 2^(3+4)=2^7=128."
      },
      {
        "topic": "Akar",
        "q": "Nilai √196 adalah ...",
        "choices": [
          "16",
          "12",
          "15",
          "14",
          "13"
        ],
        "answer": 3,
        "explain": "Karena 14×14=196, maka √196=14."
      },
      {
        "topic": "Persentase perubahan",
        "q": "Jumlah peserta naik dari 80 menjadi 100. Persentase kenaikannya adalah ...",
        "choices": [
          "30",
          "25",
          "20",
          "40",
          "35"
        ],
        "answer": 1,
        "explain": "Kenaikan 20 dari nilai awal 80. Persentase = 20/80×100%=25%."
      },
      {
        "topic": "Rata-rata tertimbang",
        "q": "Nilai tugas berbobot 40% adalah 80 dan ujian berbobot 60% adalah 90. Nilai akhir adalah ...",
        "choices": [
          "86",
          "87",
          "85",
          "88",
          "84"
        ],
        "answer": 0,
        "explain": "Nilai akhir = 0,4×80 + 0,6×90 = 32+54 = 86."
      },
      {
        "topic": "Keliling lingkaran",
        "q": "Lingkaran berjari-jari 7 cm. Dengan π=22/7, kelilingnya adalah ...",
        "choices": [
          "22",
          "49",
          "154",
          "33",
          "44"
        ],
        "answer": 4,
        "explain": "Keliling = 2πr = 2×22/7×7 = 44 cm."
      },
      {
        "topic": "Fungsi",
        "q": "Jika f(x)=2x²−3, maka f(4)= ...",
        "choices": [
          "25",
          "32",
          "21",
          "29",
          "35"
        ],
        "answer": 3,
        "explain": "f(4)=2×16−3=29."
      },
      {
        "topic": "Peluang komplemen",
        "q": "Peluang hujan besok 0,35. Peluang tidak hujan adalah ...",
        "choices": [
          "0,35",
          "0,60",
          "0,75",
          "0,65",
          "0,55"
        ],
        "answer": 3,
        "explain": "Peluang komplemen = 1−0,35=0,65."
      },
      {
        "topic": "Kecepatan",
        "q": "Mobil menempuh 150 km dalam 2,5 jam. Kecepatan rata-ratanya adalah ...",
        "choices": [
          "55",
          "70",
          "60",
          "50",
          "65"
        ],
        "answer": 2,
        "explain": "Kecepatan rata-rata = jarak/waktu = 150/2,5 = 60 km/jam."
      },
      {
        "topic": "Perbandingan skala",
        "q": "Skala peta 1:250.000. Jarak pada peta 4 cm mewakili jarak sebenarnya ...",
        "choices": [
          "10 km",
          "25 km",
          "100 km",
          "5 km",
          "1 km"
        ],
        "answer": 0,
        "explain": "Jarak sebenarnya = 4×250.000 cm = 1.000.000 cm = 10 km."
      },
      {
        "topic": "Median",
        "q": "Data 3, 5, 8, 10, 12, 14 memiliki median ...",
        "choices": [
          "10",
          "7",
          "8",
          "11",
          "9"
        ],
        "answer": 4,
        "explain": "Median genap adalah rata-rata nilai ke-3 dan ke-4: (8+10)/2=9."
      }
    ]
  },
  "lbi": {
    "name": "Literasi dalam Bahasa Indonesia",
    "count": 30,
    "minutes": 42.5,
    "note": "Tiga bacaan panjang tentang lingkungan, ekonomi, dan ruang digital",
    "questions": [
      {
        "topic": "Gagasan utama",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Gagasan utama bacaan adalah ...",
        "choices": [
          "Pulau panas perkotaan hanya dipengaruhi jumlah kendaraan.",
          "Panas perkotaan memiliki penyebab fisik dan dampak sosial sehingga perlu ditangani dengan strategi yang sesuai kondisi lokal.",
          "Semua warga mengalami dampak panas yang sama.",
          "Data satelit tidak berguna bagi perencanaan kota.",
          "Penanaman pohon selalu berhasil tanpa pemeliharaan."
        ],
        "answer": 1,
        "explain": "Bacaan menguraikan penyebab fisik, ketimpangan dampak, strategi adaptasi, dan pentingnya data serta pengetahuan lokal."
      },
      {
        "topic": "Informasi tersurat",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Permukaan aspal dan beton berkontribusi terhadap pulau panas karena ...",
        "choices": [
          "Menyerap dan menyimpan panas, lalu melepaskannya perlahan.",
          "Menghentikan seluruh radiasi matahari.",
          "Meningkatkan penguapan air dari pepohonan.",
          "Menghasilkan oksigen dalam jumlah besar.",
          "Mengubah arah angin secara permanen."
        ],
        "answer": 0,
        "explain": "Paragraf pertama menjelaskan bahwa aspal dan beton menyimpan panas dan melepaskannya secara perlahan."
      },
      {
        "topic": "Inferensi",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Mengapa dampak panas disebut berkaitan dengan keadilan sosial?",
        "choices": [
          "Karena semua kawasan memiliki fasilitas pendingin yang sama.",
          "Karena suhu hanya ditentukan pendapatan warga.",
          "Karena warga tidak dapat beradaptasi.",
          "Karena semua pohon tumbuh di kawasan kaya.",
          "Karena kelompok dan kawasan dengan sumber daya terbatas dapat menanggung risiko lebih besar."
        ],
        "answer": 4,
        "explain": "Teks menyebut risiko lebih tinggi pada kawasan padat dan kelompok yang aksesnya terbatas terhadap ruang sejuk."
      },
      {
        "topic": "Evaluasi",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Data yang paling tepat untuk menilai keberhasilan penanaman pohon adalah ...",
        "choices": [
          "Perubahan suhu lokal, tingkat hidup pohon, dan kondisi pembanding.",
          "Jumlah bibit yang dibeli saja.",
          "Luas kantor dinas.",
          "Jumlah peserta seremoni.",
          "Jumlah poster kampanye."
        ],
        "answer": 0,
        "explain": "Jumlah bibit tidak membuktikan pohon bertahan atau menurunkan suhu. Ukuran hasil dan pembanding lebih informatif."
      },
      {
        "topic": "Makna kata",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Makna “intervensi” pada paragraf terakhir paling dekat dengan ...",
        "choices": [
          "Penghapusan data.",
          "Pengamatan tanpa tindakan.",
          "Pengulangan peristiwa.",
          "Perubahan bahasa.",
          "Campur tangan atau tindakan terencana."
        ],
        "answer": 4,
        "explain": "Intervensi adalah tindakan terencana untuk memengaruhi atau memperbaiki suatu keadaan."
      },
      {
        "topic": "Tujuan penulis",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Tujuan utama penulis adalah ...",
        "choices": [
          "Menolak penggunaan data satelit.",
          "Mengiklankan teknologi atap tertentu.",
          "Menjelaskan fenomena pulau panas dan menekankan perlunya respons yang mempertimbangkan aspek lingkungan serta sosial.",
          "Menyalahkan warga atas kenaikan suhu.",
          "Membuktikan bahwa semua kota harus memiliki iklim sama."
        ],
        "answer": 2,
        "explain": "Penulis memberikan penjelasan sebab, dampak, strategi, serta pendekatan perencanaan yang lebih menyeluruh."
      },
      {
        "topic": "Hubungan gagasan",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Paragraf ketiga berfungsi untuk ...",
        "choices": [
          "Menguraikan strategi penanganan sekaligus batas keberhasilannya.",
          "Mengulang definisi tanpa informasi baru.",
          "Mengalihkan pembahasan ke transportasi.",
          "Menyangkal bahwa suhu kota meningkat.",
          "Menyimpulkan bahwa pohon tidak bermanfaat."
        ],
        "answer": 0,
        "explain": "Paragraf ketiga membahas strategi adaptasi dan faktor yang menentukan efektivitasnya."
      },
      {
        "topic": "Sikap penulis",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Sikap penulis terhadap penanaman pohon adalah ...",
        "choices": [
          "Menganggapnya selalu merugikan.",
          "Menganggapnya tidak berkaitan dengan suhu.",
          "Menolak sepenuhnya.",
          "Menganggapnya satu-satunya solusi.",
          "Mendukung secara bersyarat dengan memperhatikan lokasi dan pemeliharaan."
        ],
        "answer": 4,
        "explain": "Penulis mengakui manfaat pohon tetapi menekankan syarat keberhasilan."
      },
      {
        "topic": "Penerapan",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Jika anggaran terbatas, pemerintah sebaiknya ...",
        "choices": [
          "Memilih lokasi hanya berdasarkan kemudahan seremoni.",
          "Membagi bibit secara acak tanpa pemetaan.",
          "Menggabungkan peta suhu dan laporan warga untuk memprioritaskan kawasan berisiko tinggi.",
          "Menghentikan pengukuran suhu.",
          "Mengabaikan kelompok rentan."
        ],
        "answer": 2,
        "explain": "Teks menekankan perpaduan data ilmiah dan pengetahuan lokal untuk menentukan prioritas."
      },
      {
        "topic": "Judul alternatif",
        "stimulusHtml": "<h3>Kota yang Semakin Panas</h3><p>Banyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.</p><p>Dampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.</p><p>Pemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.</p><p>Data satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.</p>",
        "stimulus": "Kota yang Semakin Panas\n\nBanyak kota mengalami peningkatan suhu permukaan yang lebih cepat daripada wilayah sekitarnya. Fenomena pulau panas perkotaan berkaitan dengan dominasi permukaan seperti aspal dan beton yang menyerap serta menyimpan panas. Pada siang hari, permukaan tersebut menerima energi matahari, lalu melepaskannya secara perlahan. Berkurangnya pepohonan juga mengurangi naungan dan pendinginan melalui penguapan air.\n\nDampak panas tidak tersebar secara merata. Kawasan dengan bangunan rapat, ruang hijau terbatas, dan hunian yang kurang memadai cenderung menghadapi risiko lebih tinggi. Pekerja luar ruang, anak-anak, lansia, dan kelompok dengan akses terbatas terhadap ruang sejuk dapat mengalami beban panas yang lebih berat. Dengan demikian, suhu kota juga berkaitan dengan keadilan sosial.\n\nPemerintah mengembangkan beragam strategi, mulai dari penanaman pohon peneduh, atap reflektif, peningkatan ventilasi, hingga ruang publik yang nyaman. Namun, keberhasilan program bergantung pada lokasi, jenis vegetasi, ketersediaan air, dan pemeliharaan. Penanaman pohon tanpa memperhatikan kondisi tanah dapat berakhir dengan tingkat kelangsungan hidup yang rendah.\n\nData satelit dapat menunjukkan pola suhu permukaan pada skala luas. Meski demikian, pengalaman warga tetap penting untuk mengenali lokasi yang paling mengganggu aktivitas sehari-hari. Perpaduan pengukuran ilmiah dan pengetahuan lokal dapat membantu pemerintah menentukan prioritas intervensi.",
        "q": "Judul alternatif paling sesuai adalah ...",
        "choices": [
          "Pulau Panas Perkotaan: Lingkungan, Ketimpangan, dan Adaptasi",
          "Cara Menanam Pohon di Rumah",
          "Sejarah Penemuan Satelit",
          "Perubahan Warna Aspal",
          "Kendaraan dan Jalan Raya Modern"
        ],
        "answer": 0,
        "explain": "Judul ini merangkum aspek penyebab, dampak sosial, dan strategi adaptasi yang menjadi isi bacaan."
      },
      {
        "topic": "Gagasan utama",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Bacaan terutama membahas ...",
        "choices": [
          "Cara menyimpan perangkat usang di rumah.",
          "Proses produksi telepon pintar.",
          "Keunggulan perangkat elektronik terbaru.",
          "Pentingnya pendekatan terpadu dalam mengelola sampah elektronik melalui prinsip ekonomi sirkular.",
          "Larangan penggunaan semua perangkat elektronik."
        ],
        "answer": 3,
        "explain": "Isi bacaan menjelaskan masalah sampah elektronik, prinsip sirkular, dan peran berbagai pihak."
      },
      {
        "topic": "Perbandingan",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Perbedaan utama ekonomi sirkular dan pola linear adalah ...",
        "choices": [
          "Sirkular hanya berlaku untuk makanan.",
          "Sirkular mempertahankan nilai bahan, sedangkan linear berakhir pada pembuangan.",
          "Sirkular tidak membutuhkan bahan baku.",
          "Linear selalu lebih hemat energi.",
          "Linear mengutamakan perbaikan barang."
        ],
        "answer": 1,
        "explain": "Teks menyatakan ekonomi sirkular memperpanjang nilai bahan, sementara pola linear mengambil, memproduksi, lalu membuang."
      },
      {
        "topic": "Inferensi",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Mengapa daur ulang bukan satu-satunya jawaban?",
        "choices": [
          "Karena semua bahan elektronik tidak bernilai.",
          "Karena sampah elektronik tidak mengandung bahan khusus.",
          "Karena konsumen tidak memiliki peran.",
          "Karena perangkat tidak dapat dibongkar.",
          "Karena pemulihan bahan juga membutuhkan energi dan fasilitas."
        ],
        "answer": 4,
        "explain": "Paragraf kedua menyebut proses pemulihan membutuhkan energi dan fasilitas sehingga perlu strategi lain seperti perbaikan dan penggunaan kembali."
      },
      {
        "topic": "Informasi tersurat",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Pihak yang disebut berperan dalam kebijakan efektif adalah ...",
        "choices": [
          "Hanya konsumen.",
          "Hanya perusahaan teknologi asing.",
          "Hanya petugas kebersihan.",
          "Produsen, pemerintah, pelaku daur ulang, dan konsumen.",
          "Hanya sekolah."
        ],
        "answer": 3,
        "explain": "Paragraf terakhir secara eksplisit menyebut empat kelompok tersebut."
      },
      {
        "topic": "Makna istilah",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "“Siklus hidup” perangkat dalam bacaan merujuk pada ...",
        "choices": [
          "Waktu pengiriman barang.",
          "Perputaran uang di toko.",
          "Jadwal pembaruan aplikasi.",
          "Masa hidup pengguna perangkat.",
          "Tahapan keberadaan produk dari digunakan hingga tidak digunakan lagi."
        ],
        "answer": 4,
        "explain": "Siklus hidup produk adalah rangkaian tahap keberadaan produk, termasuk penggunaan dan akhir masa pakai."
      },
      {
        "topic": "Evaluasi kebijakan",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Indikator yang paling tepat untuk mengevaluasi sistem pengumpulan adalah ...",
        "choices": [
          "Proporsi perangkat usang yang masuk ke fasilitas resmi.",
          "Jumlah iklan perangkat baru.",
          "Jumlah model yang diluncurkan.",
          "Harga perangkat bekas di luar negeri.",
          "Warna tempat pengumpulan."
        ],
        "answer": 0,
        "explain": "Proporsi perangkat yang terkumpul melalui jalur resmi langsung mengukur jangkauan dan efektivitas sistem pengumpulan."
      },
      {
        "topic": "Sikap penulis",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Sikap penulis terhadap ekonomi sirkular adalah ...",
        "choices": [
          "Menganggap daur ulang selalu tanpa dampak.",
          "Menolak karena tidak mungkin diterapkan.",
          "Mendukung, tetapi mengakui perlunya infrastruktur dan koordinasi.",
          "Menganggap konsumen tidak penting.",
          "Menganggap pola linear lebih berkelanjutan."
        ],
        "answer": 2,
        "explain": "Penulis menunjukkan potensi ekonomi sirkular sekaligus menyebut batasan dan syarat implementasi."
      },
      {
        "topic": "Sebab-akibat",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Jika saluran pengumpulan resmi sulit dijangkau, akibat yang mungkin terjadi adalah ...",
        "choices": [
          "Produsen berhenti membuat perangkat.",
          "Konsumen tidak lagi membeli elektronik.",
          "Risiko lingkungan otomatis hilang.",
          "Semua perangkat langsung didaur ulang.",
          "Perangkat bekas tersimpan atau masuk ke jalur informal."
        ],
        "answer": 4,
        "explain": "Paragraf terakhir menyebut dua kemungkinan tersebut ketika akses pengumpulan terbatas."
      },
      {
        "topic": "Penerapan",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Kebijakan desain produk yang paling sejalan dengan bacaan adalah ...",
        "choices": [
          "Membuat komponen sulit dilepas.",
          "Mendorong pembuangan lebih cepat.",
          "Mengurangi informasi bahan produk.",
          "Mendorong produk tahan lama dan mudah diperbaiki atau dibongkar.",
          "Memperpendek masa dukungan perangkat."
        ],
        "answer": 3,
        "explain": "Desain yang tahan lama dan mudah dibongkar mendukung perbaikan, penggunaan kembali, dan pemulihan komponen."
      },
      {
        "topic": "Simpulan",
        "stimulusHtml": "<h3>Ekonomi Sirkular dan Sampah Elektronik</h3><p>Perangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.</p><p>Pendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.</p><p>Keberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.</p><p>Kebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.</p>",
        "stimulus": "Ekonomi Sirkular dan Sampah Elektronik\n\nPerangkat elektronik memiliki siklus hidup yang relatif singkat karena perubahan teknologi dan pola konsumsi. Ketika perangkat tidak lagi digunakan, sebagian berakhir sebagai sampah elektronik. Sampah jenis ini dapat mengandung bahan bernilai, tetapi juga komponen yang memerlukan penanganan khusus. Pembuangan tanpa pengelolaan dapat menimbulkan risiko bagi lingkungan dan kesehatan.\n\nPendekatan ekonomi sirkular berupaya mempertahankan nilai bahan selama mungkin melalui perbaikan, penggunaan kembali, pemulihan komponen, dan daur ulang. Strategi tersebut berbeda dari pola linear yang mengambil bahan baku, memproduksi barang, lalu membuangnya setelah digunakan. Namun, daur ulang bukan jawaban tunggal karena proses pemulihan bahan juga membutuhkan energi dan fasilitas yang memadai.\n\nKeberhasilan pengelolaan sampah elektronik bergantung pada desain produk, kemudahan pembongkaran, sistem pengumpulan, dan tanggung jawab produsen. Konsumen juga memegang peran melalui pemilihan produk yang tahan lama dan penyerahan perangkat usang ke saluran pengumpulan resmi.\n\nKebijakan yang efektif perlu menghubungkan produsen, pemerintah, pelaku daur ulang, dan konsumen. Tanpa sistem pengumpulan yang mudah dijangkau, perangkat bekas berisiko disimpan terlalu lama atau masuk ke jalur informal yang tidak aman.",
        "q": "Simpulan paling tepat adalah ...",
        "choices": [
          "Teknologi daur ulang dapat menggantikan seluruh kebijakan.",
          "Sampah elektronik tidak memiliki nilai material.",
          "Semua perangkat usang harus dibuang.",
          "Pengurangan dampak sampah elektronik membutuhkan desain, sistem pengumpulan, dan tanggung jawab bersama.",
          "Pengelolaan sampah elektronik hanya tanggung jawab konsumen."
        ],
        "answer": 3,
        "explain": "Keseluruhan bacaan menekankan pendekatan sistemik dan keterlibatan berbagai pihak."
      },
      {
        "topic": "Gagasan utama",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Bacaan menekankan bahwa ...",
        "choices": [
          "Kecepatan berbagi informasi selalu menjamin akurasi.",
          "Pendidikan literasi hanya mengajarkan penggunaan perangkat.",
          "Literasi digital memerlukan kemampuan kritis dan tanggung jawab bersama.",
          "Informasi emosional selalu benar.",
          "Platform harus menghapus semua pendapat berbeda."
        ],
        "answer": 2,
        "explain": "Bacaan membedakan kemampuan teknis dari literasi kritis dan menekankan peran pengguna serta platform."
      },
      {
        "topic": "Inferensi",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Informasi emosional mudah tersebar karena ...",
        "choices": [
          "Sering memancing reaksi sehingga lebih mudah dibagikan.",
          "Semua pengguna menyetujuinya.",
          "Tidak dapat diperiksa.",
          "Selalu disertai bukti kuat.",
          "Koreksi selalu lebih cepat."
        ],
        "answer": 0,
        "explain": "Paragraf pertama menyatakan pesan singkat dan emosional sering lebih mudah dibagikan daripada penjelasan kontekstual."
      },
      {
        "topic": "Informasi tersurat",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Salah satu unsur literasi digital menurut bacaan adalah ...",
        "choices": [
          "Membagikan pesan secepat mungkin.",
          "Mengikuti semua rekomendasi platform.",
          "Menghindari seluruh sumber berita.",
          "Menghapus perbedaan pendapat.",
          "Membedakan fakta dan opini."
        ],
        "answer": 4,
        "explain": "Paragraf kedua secara eksplisit menyebut kemampuan membedakan fakta dan opini."
      },
      {
        "topic": "Tujuan",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Contoh tindakan yang paling sesuai dengan pesan penulis adalah ...",
        "choices": [
          "Menghapus semua sumber yang berbeda.",
          "Meneruskan pesan karena judulnya mengejutkan.",
          "Memeriksa asal dan membandingkan informasi sebelum membagikannya.",
          "Menganggap komentar terbanyak pasti benar.",
          "Mengabaikan koreksi."
        ],
        "answer": 2,
        "explain": "Penulis mendorong kebiasaan memeriksa sumber dan konteks sebelum membagikan informasi."
      },
      {
        "topic": "Makna kata",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Kata “kredibel” paling dekat maknanya dengan ...",
        "choices": [
          "Sulit dibaca.",
          "Mudah viral.",
          "Tidak dikenal.",
          "Bersifat emosional.",
          "Dapat dipercaya."
        ],
        "answer": 4,
        "explain": "Kredibel berarti dapat dipercaya atau memiliki dasar yang dapat dipertanggungjawabkan."
      },
      {
        "topic": "Hubungan gagasan",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Paragraf ketiga menjelaskan ...",
        "choices": [
          "Sejarah internet.",
          "Perbedaan bahasa daerah.",
          "Alasan kebebasan berekspresi harus dihapus.",
          "Peran platform dan keterbatasan solusi teknis.",
          "Cara membuat perangkat keras."
        ],
        "answer": 3,
        "explain": "Paragraf ketiga membahas dukungan platform sekaligus menegaskan bahwa tanggung jawab pengguna tetap diperlukan."
      },
      {
        "topic": "Sikap penulis",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Penulis memandang kebebasan berekspresi sebagai ...",
        "choices": [
          "Tidak penting dalam ruang digital.",
          "Alasan untuk menyebarkan informasi apa pun.",
          "Pengganti verifikasi informasi.",
          "Penting, tetapi perlu berjalan bersama akurasi dan penghormatan terhadap hak orang lain.",
          "Sesuatu yang hanya berlaku bagi platform."
        ],
        "answer": 3,
        "explain": "Paragraf terakhir menegaskan kebebasan berekspresi tetap penting dengan tanggung jawab terhadap akurasi dan hak orang lain."
      },
      {
        "topic": "Evaluasi",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Langkah yang paling kuat untuk memeriksa klaim viral adalah ...",
        "choices": [
          "Mengikuti komentar paling populer.",
          "Menghitung jumlah tanda suka saja.",
          "Memeriksa warna desain unggahan.",
          "Melihat apakah pengirimnya teman dekat.",
          "Menelusuri sumber primer dan membandingkan dengan sumber independen."
        ],
        "answer": 4,
        "explain": "Sumber primer dan pembanding independen memberi dasar verifikasi lebih kuat daripada popularitas atau kedekatan pengirim."
      },
      {
        "topic": "Simpulan",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Apa hubungan kecepatan dan ketepatan informasi menurut bacaan?",
        "choices": [
          "Ketepatan tidak penting jika informasi cepat.",
          "Kecepatan penyebaran dapat mendahului verifikasi sehingga ketepatan perlu diperiksa terpisah.",
          "Keduanya selalu meningkat bersamaan.",
          "Koreksi tidak pernah diperlukan.",
          "Informasi lambat selalu salah."
        ],
        "answer": 1,
        "explain": "Teks menyatakan kecepatan tidak selalu sejalan dengan ketepatan dan informasi dapat beredar sebelum diverifikasi."
      },
      {
        "topic": "Judul alternatif",
        "stimulusHtml": "<h3>Bahasa, Informasi, dan Ruang Digital</h3><p>Ruang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.</p><p>Literasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.</p><p>Platform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.</p><p>Kebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.</p>",
        "stimulus": "Bahasa, Informasi, dan Ruang Digital\n\nRuang digital mempercepat pertukaran informasi, tetapi kecepatan tidak selalu sejalan dengan ketepatan. Pesan yang singkat dan emosional sering lebih mudah dibagikan daripada penjelasan yang memuat konteks dan batasan. Akibatnya, informasi yang belum diverifikasi dapat beredar luas sebelum koreksi tersedia.\n\nLiterasi digital bukan sekadar kemampuan mengoperasikan perangkat. Literasi juga mencakup kemampuan menilai sumber, membedakan fakta dan opini, memeriksa konteks, serta mengenali teknik persuasi. Pembaca perlu menelusuri asal informasi dan membandingkannya dengan sumber lain yang kredibel.\n\nPlatform digital dapat membantu melalui label konteks, mekanisme pelaporan, dan transparansi rekomendasi konten. Namun, perangkat teknis tidak menggantikan tanggung jawab pengguna. Pendidikan literasi perlu melatih kebiasaan berhenti sejenak sebelum membagikan informasi, terutama ketika pesan memancing reaksi emosional.\n\nKebebasan berekspresi tetap penting dalam ruang publik digital. Tantangannya adalah membangun lingkungan yang memungkinkan perbedaan pendapat tanpa mengabaikan akurasi, keselamatan, dan hak orang lain.",
        "q": "Judul yang paling tepat adalah ...",
        "choices": [
          "Sejarah Media Cetak",
          "Menghapus Perbedaan Pendapat",
          "Perangkat Digital Paling Populer",
          "Kecepatan Internet dan Harga Data",
          "Membangun Literasi Kritis di Ruang Digital"
        ],
        "answer": 4,
        "explain": "Judul ini mewakili fokus bacaan pada verifikasi, tanggung jawab, dan kemampuan kritis."
      }
    ]
  },
  "lbe": {
    "name": "Literasi dalam Bahasa Inggris",
    "count": 20,
    "minutes": 20,
    "note": "Dua bacaan panjang tentang sungai perkotaan dan perpustakaan",
    "questions": [
      {
        "topic": "Main idea",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "Which statement best expresses the passage’s central argument?",
        "choices": [
          "Every concrete riverbank must be removed immediately.",
          "Urban river management should combine ecological methods, local technical conditions, and social considerations.",
          "Public participation slows every project.",
          "River projects should focus only on property values.",
          "Wetlands always replace drainage infrastructure."
        ],
        "answer": 1,
        "explain": "The passage combines ecological functions, practical constraints, and social consequences. Option B covers all three."
      },
      {
        "topic": "Detail",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "According to the passage, wetlands can ...",
        "choices": [
          "Temporarily store rainwater and provide habitats.",
          "Eliminate the need for maintenance.",
          "Prevent all extreme rainfall.",
          "Increase the speed of runoff.",
          "Replace every urban road."
        ],
        "answer": 0,
        "explain": "The second paragraph explicitly identifies water storage and habitat provision as wetland functions."
      },
      {
        "topic": "Inference",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "Why might smaller interventions be more practical in dense neighborhoods?",
        "choices": [
          "There may be insufficient land for a large wetland.",
          "Residents reject all green spaces.",
          "Soil conditions are identical everywhere.",
          "Small measures require no maintenance.",
          "Rainfall never occurs in cities."
        ],
        "answer": 0,
        "explain": "The third paragraph states that dense areas may lack space for a large wetland, making combined smaller measures more practical."
      },
      {
        "topic": "Vocabulary",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "The word “permeable” is closest in meaning to ...",
        "choices": [
          "Completely sealed.",
          "Allowing water to pass through.",
          "Difficult to maintain.",
          "Extremely steep.",
          "Artificially heated."
        ],
        "answer": 1,
        "explain": "Permeable surfaces allow water to pass through rather than forcing all of it to run off."
      },
      {
        "topic": "Author’s purpose",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "Why does the author mention rising property values?",
        "choices": [
          "To prove that residents oppose parks.",
          "To argue that property prices measure river health.",
          "To claim that engineering is unnecessary.",
          "To explain how wetlands are built.",
          "To show that restoration can create unequal social effects."
        ],
        "answer": 4,
        "explain": "The example illustrates a possible social cost: improvements may increase housing pressure on lower-income residents."
      },
      {
        "topic": "Tone",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "The author’s tone is best described as ...",
        "choices": [
          "Uncertain about every claim.",
          "Angry and accusatory.",
          "Sarcastic and dismissive.",
          "Analytical and balanced.",
          "Entirely celebratory."
        ],
        "answer": 3,
        "explain": "The author acknowledges benefits while discussing limitations and social risks."
      },
      {
        "topic": "Best evidence",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "Which finding would best support a claim that a rain garden reduces runoff?",
        "choices": [
          "A before-and-after runoff comparison with a similar untreated site.",
          "A list of nearby shops.",
          "The garden’s paint color.",
          "The number of visitors at the opening ceremony.",
          "A single unverified comment."
        ],
        "answer": 0,
        "explain": "A comparison with an untreated site helps assess whether runoff changes are associated with the intervention."
      },
      {
        "topic": "Reference",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "In paragraph three, “they” in “they may be more practical” refers to ...",
        "choices": [
          "The rainfall events.",
          "The conventional roads.",
          "The dense neighborhoods.",
          "The property values.",
          "The smaller combined measures."
        ],
        "answer": 4,
        "explain": "The pronoun refers to the listed combination of smaller interventions."
      },
      {
        "topic": "Inference",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "The passage suggests that river restoration is most effective when ...",
        "choices": [
          "It is designed without local input.",
          "Property prices are allowed to rise without safeguards.",
          "Technical design and community participation are considered together.",
          "Maintenance is postponed.",
          "All cities use exactly the same plan."
        ],
        "answer": 2,
        "explain": "The final paragraph calls for engineering knowledge and meaningful public participation."
      },
      {
        "topic": "Title",
        "stimulusHtml": "<h3>Urban Rivers as Living Infrastructure</h3><p>For much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.</p><p>Some planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.</p><p>Nature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.</p><p>Social consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.</p>",
        "stimulus": "Urban Rivers as Living Infrastructure\n\nFor much of the twentieth century, urban rivers were treated mainly as channels for moving water away from settlements. Many cities straightened riverbanks, built concrete embankments, and reduced wetlands to make room for roads and buildings. These changes sometimes improved drainage in particular locations, but they also weakened ecological functions and reduced the space available for floodwater.\n\nSome planners now regard rivers as living systems connected to surrounding landscapes. Wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats. They may also create recreational areas for residents.\n\nNature-based solutions are not universal replacements for conventional infrastructure. Soil conditions, available land, maintenance capacity, and rainfall intensity influence whether an intervention will work. In dense neighborhoods, a combination of smaller measures—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical than a large wetland.\n\nSocial consequences matter as well. River restoration can make a neighborhood more attractive, but rising property values may place pressure on lower-income residents. Effective projects therefore require engineering knowledge and meaningful public participation.",
        "q": "Which title best fits the passage?",
        "choices": [
          "Why Cities Should Abandon All Infrastructure",
          "Property Prices in Rural Areas",
          "The History of Road Construction",
          "A Guide to Building Concrete Walls",
          "Urban Rivers: Ecology, Engineering, and Social Choices"
        ],
        "answer": 4,
        "explain": "The title captures the ecological, technical, and social dimensions of the discussion."
      },
      {
        "topic": "Main idea",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "What is the passage mainly about?",
        "choices": [
          "Libraries should operate only online.",
          "All libraries have equal access conditions.",
          "Libraries should stop lending printed books.",
          "Modern libraries combine traditional reading services with broader learning and digital support.",
          "Digital collections make trained staff unnecessary."
        ],
        "answer": 3,
        "explain": "The passage explains the expansion of library roles while retaining traditional services."
      },
      {
        "topic": "Detail",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "Which service is mentioned as an expanded library function?",
        "choices": [
          "Airport security.",
          "Vehicle registration.",
          "Language support.",
          "Private banking.",
          "Medical surgery."
        ],
        "answer": 2,
        "explain": "The first paragraph lists language support among newer library services."
      },
      {
        "topic": "Inference",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "Why is access to technology alone insufficient?",
        "choices": [
          "Users may lack skills to evaluate information and protect personal data.",
          "All users have identical digital skills.",
          "Libraries cannot provide internet access.",
          "Printed books are illegal.",
          "Technology always prevents learning."
        ],
        "answer": 0,
        "explain": "The second paragraph explains that meaningful use requires guidance and digital skills, not merely equipment."
      },
      {
        "topic": "Vocabulary",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "The word “inclusion” is closest in meaning to ...",
        "choices": [
          "Restricting access to selected users.",
          "Removing community feedback.",
          "Reducing the number of services.",
          "Ensuring people can participate and access services.",
          "Replacing all staff."
        ],
        "answer": 3,
        "explain": "Inclusion means making participation and access possible for different groups."
      },
      {
        "topic": "Inference",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "A library with a large digital collection but limited opening hours may ...",
        "choices": [
          "Be more inclusive by definition.",
          "No longer need community consultation.",
          "Have solved every accessibility issue.",
          "Automatically serve everyone.",
          "Still exclude people whose schedules prevent them from visiting."
        ],
        "answer": 4,
        "explain": "The third paragraph states that opening hours affect who can benefit from services."
      },
      {
        "topic": "Author’s purpose",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "The author mentions traditional reading services to emphasize that ...",
        "choices": [
          "Expansion should connect with, not replace, core library functions.",
          "They should be removed.",
          "They require no funding.",
          "They prevent digital learning.",
          "They are less valuable than technology."
        ],
        "answer": 0,
        "explain": "The final paragraph explicitly says the goal is not to abandon traditional reading services."
      },
      {
        "topic": "Best policy",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "Which policy best follows the passage?",
        "choices": [
          "Close physical branches and offer one website.",
          "Consult users and combine accessible hours, digital guidance, and reading services.",
          "Provide devices but no instruction.",
          "Limit services to experienced users.",
          "Remove language support."
        ],
        "answer": 1,
        "explain": "The passage emphasizes consultation, accessibility, instruction, and continuity of traditional services."
      },
      {
        "topic": "Tone",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "The author’s attitude toward expanded library services is ...",
        "choices": [
          "Indifferent to community needs.",
          "Entirely opposed to printed books.",
          "Uncritically enthusiastic about technology.",
          "Supportive but attentive to practical barriers.",
          "Hostile to all digital services."
        ],
        "answer": 3,
        "explain": "The author supports expansion while pointing out access and inclusion challenges."
      },
      {
        "topic": "Reference",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "In paragraph four, “them” in “connect them with broader opportunities” refers to ...",
        "choices": [
          "Local communities.",
          "Trained staff.",
          "Opening hours.",
          "Traditional reading services.",
          "Digital collections."
        ],
        "answer": 3,
        "explain": "The pronoun refers to traditional reading services, the subject of the preceding sentence."
      },
      {
        "topic": "Conclusion",
        "stimulusHtml": "<h3>The Changing Meaning of Public Libraries</h3><p>Public libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.</p><p>Access to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.</p><p>The expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.</p><p>For this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.</p>",
        "stimulus": "The Changing Meaning of Public Libraries\n\nPublic libraries were once commonly associated with lending printed books and providing quiet reading rooms. Those functions remain important, but the role of libraries has expanded as communities face changing information needs. Many libraries now provide digital access, learning workshops, language support, and spaces for collaborative activities.\n\nAccess to technology alone does not guarantee meaningful participation. Users may need guidance to evaluate online information, protect personal data, and use digital services. Libraries can help by combining equipment with instruction and support from trained staff.\n\nThe expansion of services also raises questions about inclusion. Opening hours, building accessibility, language choices, and the availability of reliable internet affect who can benefit. A library may offer an impressive digital collection while remaining difficult to use for people who cannot visit during working hours.\n\nFor this reason, library planning increasingly involves consultation with local communities. The goal is not to abandon traditional reading services, but to connect them with broader opportunities for learning and participation.",
        "q": "The best conclusion is that public libraries ...",
        "choices": [
          "Remain relevant by adapting services to community needs while preserving core functions.",
          "Can ignore accessibility if collections are large.",
          "Must operate identically in every community.",
          "Should focus only on silent reading.",
          "Should become technology shops."
        ],
        "answer": 0,
        "explain": "The passage advocates adaptation, inclusion, and continuity of core library functions."
      }
    ]
  },
  "pm": {
    "name": "Penalaran Matematika",
    "count": 20,
    "minutes": 42.5,
    "note": "Penalaran matematika dalam konteks dan pemodelan",
    "questions": [
      {
        "topic": "Pemodelan volume",
        "q": "Atap seluas 200 m² menerima hujan 30 mm. Jika 75% air berhasil ditampung, volume air yang terkumpul adalah ...",
        "choices": [
          "4.500 liter",
          "4.000 liter",
          "3.000 liter",
          "5.000 liter",
          "6.000 liter"
        ],
        "answer": 0,
        "explain": "Setiap 1 mm hujan pada 1 m² menghasilkan 1 liter. Volume = 200×30×0,75 = 4.500 liter."
      },
      {
        "topic": "Kapasitas",
        "q": "Tangki berkapasitas 2.400 liter terisi 85%. Volume air di dalam tangki adalah ...",
        "choices": [
          "2.040 liter",
          "2.140 liter",
          "2.240 liter",
          "1.840 liter",
          "1.940 liter"
        ],
        "answer": 0,
        "explain": "Volume = 0,85×2.400 = 2.040 liter."
      },
      {
        "topic": "Laju",
        "q": "Pompa mengalirkan 18 liter air per menit. Waktu untuk mengisi 540 liter adalah ...",
        "choices": [
          "20 menit",
          "40 menit",
          "30 menit",
          "25 menit",
          "35 menit"
        ],
        "answer": 2,
        "explain": "Waktu = volume/laju = 540/18 = 30 menit."
      },
      {
        "topic": "Optimasi sederhana",
        "q": "Sebuah taman berbentuk persegi panjang memiliki keliling 40 m. Jika panjangnya 12 m, luas taman adalah ...",
        "choices": [
          "80 m²",
          "112 m²",
          "120 m²",
          "96 m²",
          "64 m²"
        ],
        "answer": 3,
        "explain": "2(p+l)=40 sehingga p+l=20. Lebar=8 m. Luas=12×8=96 m²."
      },
      {
        "topic": "Persentase",
        "q": "Jumlah pengunjung naik dari 1.200 menjadi 1.500. Persentase kenaikannya adalah ...",
        "choices": [
          "20%",
          "30%",
          "22,5%",
          "27,5%",
          "25%"
        ],
        "answer": 4,
        "explain": "Kenaikan 300 dari nilai awal 1.200. Persentase = 300/1.200×100%=25%."
      },
      {
        "topic": "Model linear",
        "q": "Biaya sewa sepeda terdiri dari biaya awal Rp5.000 dan Rp3.000 per jam. Biaya untuk 4 jam adalah ...",
        "choices": [
          "Rp15.000",
          "Rp18.000",
          "Rp17.000",
          "Rp12.000",
          "Rp20.000"
        ],
        "answer": 2,
        "explain": "Biaya = 5.000 + 3.000×4 = Rp17.000."
      },
      {
        "topic": "Rasio campuran",
        "q": "Larutan A dan B dicampur dengan rasio 2:3. Jika volume total 25 liter, volume B adalah ...",
        "choices": [
          "15 liter",
          "18 liter",
          "10 liter",
          "20 liter",
          "12 liter"
        ],
        "answer": 0,
        "explain": "Jumlah bagian 5; tiap bagian 5 liter. Bagian B = 3×5 = 15 liter."
      },
      {
        "topic": "Jarak-waktu",
        "q": "Bus menempuh 90 km dalam 1,5 jam. Dengan kecepatan sama, jarak dalam 2 jam adalah ...",
        "choices": [
          "140 km",
          "100 km",
          "110 km",
          "120 km",
          "130 km"
        ],
        "answer": 3,
        "explain": "Kecepatan = 90/1,5=60 km/jam. Dalam 2 jam menempuh 120 km."
      },
      {
        "topic": "Peluang",
        "q": "Dari 5 kartu bernomor 1 sampai 5, satu kartu diambil acak. Peluang mendapat bilangan prima adalah ...",
        "choices": [
          "1",
          "2/5",
          "3/5",
          "4/5",
          "1/5"
        ],
        "answer": 2,
        "explain": "Bilangan prima adalah 2, 3, dan 5. Ada 3 dari 5 kartu, sehingga peluang 3/5."
      },
      {
        "topic": "Luas gabungan",
        "q": "Sebuah halaman terdiri atas persegi 8 m × 8 m dan persegi panjang 8 m × 5 m yang menempel tanpa tumpang tindih. Luas totalnya adalah ...",
        "choices": [
          "88 m²",
          "112 m²",
          "104 m²",
          "84 m²",
          "96 m²"
        ],
        "answer": 2,
        "explain": "Luas total = 8×8 + 8×5 = 64+40 = 104 m²."
      },
      {
        "topic": "Aljabar kontekstual",
        "q": "Paket A berisi 3 buku dan 2 pena seharga Rp54.000. Paket B berisi 2 buku dan 1 pena seharga Rp34.000. Harga satu buku adalah ...",
        "choices": [
          "Rp10.000",
          "Rp14.000",
          "Rp16.000",
          "Rp12.000",
          "Rp18.000"
        ],
        "answer": 1,
        "explain": "Misalkan b harga buku dan p harga pena. 3b+2p=54 dan 2b+p=34. Dari persamaan kedua p=34−2b. Substitusi: 3b+68−4b=54, sehingga b=14."
      },
      {
        "topic": "Eksponen",
        "q": "Bakteri berjumlah 200 dan menjadi dua kali lipat setiap jam. Jumlah setelah 4 jam adalah ...",
        "choices": [
          "4000",
          "800",
          "3200",
          "2400",
          "1600"
        ],
        "answer": 2,
        "explain": "Jumlah = 200×2⁴ = 200×16 = 3.200."
      },
      {
        "topic": "Fungsi linear",
        "q": "Suhu air turun 3°C setiap 5 menit. Jika mula-mula 90°C, suhu setelah 20 menit adalah ...",
        "choices": [
          "78",
          "75",
          "72",
          "84",
          "81"
        ],
        "answer": 0,
        "explain": "Dalam 20 menit ada 4 interval lima menit. Penurunan 4×3=12°C, sehingga suhu 78°C."
      },
      {
        "topic": "Perbandingan kerja",
        "q": "Empat mesin identik menyelesaikan pekerjaan dalam 9 jam. Jika enam mesin bekerja dengan laju sama, waktu yang diperlukan adalah ...",
        "choices": [
          "7",
          "8",
          "6",
          "9",
          "5"
        ],
        "answer": 2,
        "explain": "Total pekerjaan = 4×9=36 mesin-jam. Dengan 6 mesin, waktu =36/6=6 jam."
      },
      {
        "topic": "Statistika",
        "q": "Nilai 60, 70, 70, 80, 90 memiliki rata-rata ...",
        "choices": [
          "70",
          "76",
          "78",
          "72",
          "74"
        ],
        "answer": 4,
        "explain": "Jumlah nilai 370. Rata-rata =370/5=74."
      },
      {
        "topic": "Geometri",
        "q": "Sebuah segitiga memiliki alas 12 cm dan tinggi 9 cm. Luasnya adalah ...",
        "choices": [
          "50 cm²",
          "60 cm²",
          "48 cm²",
          "54 cm²",
          "108 cm²"
        ],
        "answer": 3,
        "explain": "Luas segitiga = 1/2×12×9 =54 cm²."
      },
      {
        "topic": "Model persentase",
        "q": "Setelah diskon 20%, harga barang menjadi Rp160.000. Harga sebelum diskon adalah ...",
        "choices": [
          "Rp180.000",
          "Rp200.000",
          "Rp220.000",
          "Rp210.000",
          "Rp190.000"
        ],
        "answer": 1,
        "explain": "Harga setelah diskon adalah 80% dari harga awal. Harga awal=160.000/0,8=200.000."
      },
      {
        "topic": "Kombinatorika",
        "q": "Empat siswa akan berbaris untuk foto. Banyak susunan berbeda jika semua siswa berbeda adalah ...",
        "choices": [
          "16",
          "32",
          "20",
          "12",
          "24"
        ],
        "answer": 4,
        "explain": "Banyak permutasi 4 objek berbeda adalah 4! = 24."
      },
      {
        "topic": "Pola kuadrat",
        "q": "Pola ubin membentuk persegi n×n. Jika pola ke-7 memiliki ... ubin, banyak ubinnya adalah ...",
        "choices": [
          "56",
          "64",
          "72",
          "49",
          "42"
        ],
        "answer": 3,
        "explain": "Pola persegi n×n memiliki n² ubin. Untuk n=7, jumlahnya 49."
      },
      {
        "topic": "Persamaan kuadrat",
        "q": "Sebuah persegi panjang memiliki luas 48 cm² dan panjang 2 cm lebih besar daripada lebarnya. Lebarnya adalah ...",
        "choices": [
          "7 cm",
          "4 cm",
          "5 cm",
          "8 cm",
          "6 cm"
        ],
        "answer": 4,
        "explain": "Misalkan lebar w. Maka w(w+2)=48, sehingga w²+2w−48=0=(w+8)(w−6). Lebar positif 6 cm."
      }
    ]
  }
};
