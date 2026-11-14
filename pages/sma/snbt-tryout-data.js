// Paket 1 memakai soal, stimulus, kunci, dan pembahasan dari fjis_utbk_literasi_semua_subtes.html. Total 15 soal dari sumber.
// Durasi disesuaikan proporsional untuk paket mini; bukan alokasi resmi tryout UTBK.
export const SNBT_TRYOUT_DATA = {
  "pu": {
    "name": "Penalaran Umum",
    "count": 3,
    "minutes": 3,
    "note": "Inferensi, evaluasi argumen, dan membaca data",
    "questions": [
      {
        "topic": "Penalaran induktif · analisis sebab-akibat",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Program pemulihan daerah aliran sungai</h3>\n<p>Dalam enam tahun terakhir, sebuah kabupaten mengalami peningkatan kejadian banjir di tiga kecamatan yang dilalui sungai utama. Pemerintah daerah kemudian membandingkan kondisi dua wilayah tangkapan air. Wilayah A menjalankan rehabilitasi vegetasi di lereng, membatasi pembukaan lahan, dan memperbaiki saluran air. Wilayah B tidak menjalankan program terpadu, meskipun curah hujan tahunan kedua wilayah relatif serupa.</p>\n<p>Setelah tiga tahun, pengukuran menunjukkan bahwa tutupan vegetasi Wilayah A meningkat dari 31% menjadi 48%. Pada periode yang sama, rata-rata limpasan permukaan saat hujan lebat menurun 18%. Di Wilayah B, tutupan vegetasi relatif tetap dan limpasan permukaan tidak menunjukkan penurunan berarti. Tim peneliti mengingatkan bahwa perbedaan jenis tanah, kemiringan lereng, dan kepadatan bangunan tetap perlu diperhitungkan sebelum menyatakan satu faktor sebagai penyebab tunggal.</p>\n<p>Dalam laporan lanjutan, tim juga menemukan bahwa beberapa titik banjir di hilir tetap terjadi ketika hujan ekstrem. Mereka menduga kapasitas drainase perkotaan dan penyempitan badan sungai turut memengaruhi risiko banjir, sehingga rehabilitasi di hulu tidak dapat dipandang sebagai satu-satunya solusi.</p>",
        "q": "Simpulan yang paling kuat didukung oleh informasi dalam stimulus adalah ...",
        "choices": [
          "Rehabilitasi vegetasi pasti menghilangkan seluruh kejadian banjir di hilir.",
          "Kesamaan curah hujan membuktikan bahwa tutupan vegetasi merupakan satu-satunya faktor yang menentukan limpasan.",
          "Program terpadu di Wilayah A berkaitan dengan peningkatan tutupan vegetasi dan penurunan limpasan, tetapi faktor lain tetap perlu diuji.",
          "Wilayah B mengalami banjir karena tidak memiliki saluran air sama sekali.",
          "Penyempitan sungai tidak berhubungan dengan risiko banjir di wilayah hilir."
        ],
        "answer": 2,
        "explain": "Data menunjukkan perubahan yang terjadi bersamaan di Wilayah A, tetapi teks secara eksplisit menyebut variabel lain yang perlu diperhitungkan. Karena itu, simpulan korelasional yang berhati-hati paling tepat; klaim sebab tunggal atau kepastian menghilangkan banjir terlalu jauh."
      },
      {
        "topic": "Penalaran deduktif · evaluasi argumen",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Kebijakan perpustakaan sekolah</h3>\n<p>Sebuah sekolah menerapkan kebijakan peminjaman buku digital untuk memperluas akses bacaan. Kepala perpustakaan menyatakan bahwa apabila siswa memperoleh akses bacaan yang lebih mudah, frekuensi membaca mandiri akan meningkat. Ia mendasarkan pendapatnya pada catatan uji coba selama satu semester: kelas yang memperoleh akses digital mencatat kenaikan jumlah bacaan yang diselesaikan.</p>\n<p>Namun, uji coba tersebut tidak dilakukan secara acak. Kelas yang mendapat akses digital juga mengikuti program pendampingan membaca mingguan, sedangkan kelas pembanding tidak memperoleh pendampingan serupa. Selain itu, pencatatan jumlah bacaan hanya menghitung buku yang ditandai selesai, bukan tingkat pemahaman siswa terhadap isi bacaan.</p>\n<p>Seorang guru mengusulkan uji coba lanjutan dengan membagi kelas secara sebanding, menyamakan intensitas pendampingan, dan menggunakan tes pemahaman bacaan. Dengan rancangan tersebut, sekolah dapat memisahkan pengaruh akses digital dari pengaruh pendampingan.</p>",
        "q": "Informasi tambahan yang paling diperlukan untuk menguji klaim kepala perpustakaan secara lebih kuat adalah ...",
        "choices": [
          "Daftar judul buku digital yang paling populer di kalangan siswa.",
          "Perbandingan hasil kelompok dengan akses digital dan kelompok tanpa akses digital yang memperoleh pendampingan setara serta diukur pemahamannya.",
          "Jumlah perangkat digital yang dimiliki guru di rumah.",
          "Pendapat penerbit mengenai masa depan buku cetak.",
          "Warna dan tata letak aplikasi perpustakaan digital."
        ],
        "answer": 1,
        "explain": "Perbandingan yang adil perlu mengendalikan faktor pendampingan dan mengukur hasil yang relevan, yaitu pemahaman bacaan. Opsi lain tidak mengatasi faktor perancu utama dalam uji coba."
      },
      {
        "topic": "Penalaran kuantitatif · membaca data",
        "level": "Sedang",
        "stimulusHtml": "<h3>Stimulus — Penggunaan air di fasilitas umum</h3>\n<p>Pengelola tiga gedung publik mencatat konsumsi air harian rata-rata sebelum dan sesudah pemasangan perangkat hemat air. Jumlah pengunjung rata-rata per hari relatif stabil selama pengamatan.</p>\n<table><tr><th>Gedung</th><th>Sebelum (liter)</th><th>Sesudah (liter)</th></tr><tr><td>A</td><td>2.400</td><td>1.920</td></tr><tr><td>B</td><td>1.800</td><td>1.530</td></tr><tr><td>C</td><td>3.000</td><td>2.400</td></tr></table>\n<p>Pengelola ingin menentukan gedung yang mengalami persentase penghematan terbesar, bukan sekadar pengurangan volume terbesar.</p>",
        "q": "Gedung yang mengalami persentase penghematan air terbesar adalah ...",
        "choices": [
          "Gedung A saja",
          "Gedung B saja",
          "Gedung C saja",
          "Gedung A dan C sama besar",
          "Ketiganya sama besar"
        ],
        "answer": 3,
        "explain": "A: (2.400−1.920)/2.400 = 20%. B: (1.800−1.530)/1.800 = 15%. C: (3.000−2.400)/3.000 = 20%. Jadi A dan C sama-sama 20%, sedangkan B 15%."
      }
    ]
  },
  "ppu": {
    "name": "Pengetahuan dan Pemahaman Umum",
    "count": 2,
    "minutes": 1.5,
    "note": "Makna kata dan simpulan wacana",
    "questions": [
      {
        "topic": "Makna kata dan hubungan gagasan",
        "level": "Sedang",
        "stimulusHtml": "<h3>Stimulus — Bahasa kebijakan publik</h3>\n<p>Dalam perencanaan kota, istilah <i>inklusif</i> kerap digunakan untuk menggambarkan layanan yang dapat diakses oleh kelompok masyarakat dengan kebutuhan berbeda. Akan tetapi, penggunaan istilah tersebut tidak otomatis menjadikan sebuah kebijakan inklusif. Sebuah halte, misalnya, mungkin tersedia di banyak titik, tetapi belum tentu mudah digunakan oleh lansia, penyandang disabilitas, atau orang tua yang membawa anak kecil.</p>\n<p>Karena itu, evaluasi kebijakan perlu bergerak melampaui indikator kuantitatif seperti jumlah fasilitas. Pemerintah juga perlu menilai keterjangkauan, keamanan, kemudahan penggunaan, dan pengalaman warga. Pendekatan ini membuat istilah inklusif tidak berhenti sebagai slogan, melainkan menjadi prinsip yang dapat diuji melalui kondisi nyata.</p>",
        "q": "Makna kata melampaui dalam paragraf kedua paling dekat dengan ...",
        "choices": [
          "Menghindari sepenuhnya",
          "Bergerak lebih jauh daripada",
          "Mengurangi secara bertahap",
          "Mengulang kembali",
          "Menggantikan seluruhnya"
        ],
        "answer": 1,
        "explain": "Dalam konteks kalimat, evaluasi tidak cukup hanya memakai indikator jumlah fasilitas; evaluasi harus bergerak lebih jauh dengan menilai aspek akses dan pengalaman pengguna. Karena itu, 'melampaui' berarti melewati batas atau lebih jauh daripada."
      },
      {
        "topic": "Simpulan wacana dan relasi antarkalimat",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Ketahanan pangan perkotaan</h3>\n<p>Kebun komunitas di kawasan perkotaan sering dipromosikan sebagai cara memperkuat ketahanan pangan. Kebun tersebut dapat menyediakan sebagian sayuran segar, menjadi ruang belajar, dan mempertemukan warga dalam kegiatan bersama. Meski demikian, luas lahan yang terbatas membuat kebun komunitas tidak realistis jika diposisikan sebagai pengganti seluruh rantai pasok pangan kota.</p>\n<p>Manfaat yang lebih masuk akal muncul ketika kebun komunitas dihubungkan dengan program pendidikan gizi, pengolahan kompos, dan jaringan distribusi pangan lokal. Dengan hubungan tersebut, hasil panen yang jumlahnya terbatas tetap dapat memberi dampak sosial dan pendidikan. Keberlanjutan program juga bergantung pada pembagian tanggung jawab, ketersediaan air, serta kepastian pengelolaan lahan.</p>",
        "q": "Pernyataan yang paling sesuai dengan sikap penulis adalah ...",
        "choices": [
          "Kebun komunitas tidak memiliki manfaat karena luas lahannya terbatas.",
          "Kebun komunitas sebaiknya menggantikan seluruh sistem distribusi pangan kota.",
          "Manfaat kebun komunitas perlu dipahami secara realistis dan diperkuat melalui program pendukung.",
          "Ketahanan pangan hanya dapat dicapai dengan memperluas lahan pertanian di pusat kota.",
          "Program kebun komunitas akan selalu berhasil tanpa pengelolaan."
        ],
        "answer": 2,
        "explain": "Penulis mengakui manfaat kebun komunitas, tetapi menolak klaim berlebihan bahwa kebun dapat menggantikan seluruh pasokan pangan kota. Penulis menekankan integrasi dengan pendidikan, kompos, distribusi, dan tata kelola."
      }
    ]
  },
  "pbm": {
    "name": "Pemahaman Bacaan dan Menulis",
    "count": 2,
    "minutes": 2.5,
    "note": "Keefektifan kalimat dan kepaduan paragraf",
    "questions": [
      {
        "topic": "Perbaikan kalimat dan kehematan",
        "level": "Sedang",
        "stimulusHtml": "<h3>Stimulus — Draf artikel sekolah</h3>\n<p>Perpustakaan sekolah tidak hanya berfungsi sebagai tempat menyimpan buku-buku bacaan, tetapi juga merupakan ruang yang dapat mendorong tumbuhnya kebiasaan belajar mandiri. Dalam beberapa tahun terakhir, perpustakaan SMA Cendekia melakukan pembaruan dengan menyediakan area diskusi, katalog digital, serta koleksi bacaan populer dan ilmiah.</p>\n<p>Meskipun demikian, hasil evaluasi menunjukkan bahwa sebagian siswa masih belum memanfaatkan fasilitas tersebut secara optimal. Hal ini disebabkan karena informasi mengenai koleksi baru belum tersampaikan secara merata kepada seluruh siswa. Oleh sebab itu, pengelola perpustakaan merencanakan kegiatan pengenalan koleksi secara berkala.</p>",
        "q": "Perbaikan paling tepat untuk kalimat 'Hal ini disebabkan karena informasi mengenai koleksi baru belum tersampaikan secara merata kepada seluruh siswa' adalah ...",
        "choices": [
          "Hal ini disebabkan oleh karena informasi koleksi baru belum tersampaikan merata.",
          "Hal ini disebabkan informasi mengenai koleksi baru belum tersampaikan secara merata kepada seluruh siswa.",
          "Hal ini karena disebabkan informasi koleksi baru belum tersampaikan seluruh siswa.",
          "Hal ini disebabkan daripada informasi mengenai koleksi baru belum tersampaikan merata.",
          "Hal ini merupakan disebabkan oleh informasi koleksi baru yang belum tersampaikan."
        ],
        "answer": 1,
        "explain": "Kata 'disebabkan' tidak perlu diikuti 'karena' dalam konstruksi ini. Opsi B mempertahankan makna, memperbaiki hubungan sebab, dan tetap efektif."
      },
      {
        "topic": "Kepaduan paragraf dan penempatan kalimat",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Pengelolaan sampah organik</h3>\n<p>(1) Sampah organik dari rumah tangga sering kali tercampur dengan sampah anorganik sehingga sulit diolah kembali. (2) Pemilahan sejak dari sumber dapat meningkatkan kualitas bahan yang akan diproses menjadi kompos. (3) Proses pengomposan membutuhkan pengaturan kelembapan, sirkulasi udara, dan komposisi bahan. (4) Di sisi lain, sebagian warga menggunakan aplikasi pesan untuk berkomunikasi dengan kerabat. (5) Karena itu, edukasi pemilahan perlu disertai fasilitas pengumpulan yang mudah dijangkau.</p>",
        "q": "Kalimat yang tidak padu dengan keseluruhan paragraf adalah ...",
        "choices": [
          "Kalimat (1)",
          "Kalimat (2)",
          "Kalimat (3)",
          "Kalimat (4)",
          "Kalimat (5)"
        ],
        "answer": 3,
        "explain": "Kalimat (1), (2), (3), dan (5) membahas pemilahan serta pengomposan sampah organik. Kalimat (4) membahas penggunaan aplikasi pesan dan tidak memiliki hubungan logis dengan gagasan paragraf."
      }
    ]
  },
  "pk": {
    "name": "Pengetahuan Kuantitatif",
    "count": 2,
    "minutes": 2,
    "note": "Rasio, persentase, dan statistika",
    "questions": [
      {
        "topic": "Rasio, persentase, dan interpretasi data",
        "level": "Sedang",
        "stimulusHtml": "<h3>Stimulus — Anggaran kegiatan literasi</h3>\n<p>Sebuah sekolah mengalokasikan anggaran kegiatan literasi sebesar Rp48.000.000. Anggaran dibagi untuk pengadaan buku, pelatihan relawan, dan penyediaan ruang baca dengan perbandingan 5 : 3 : 4. Pada tahap evaluasi, sekolah memutuskan mengurangi anggaran ruang baca sebesar 10% dari alokasi awalnya, sementara dua pos lainnya tetap.</p>",
        "q": "Setelah pengurangan tersebut, jumlah anggaran untuk pengadaan buku dan ruang baca adalah ...",
        "choices": [
          "Rp32.000.000",
          "Rp33.600.000",
          "Rp34.400.000",
          "Rp35.200.000",
          "Rp36.000.000"
        ],
        "answer": 2,
        "explain": "Total bagian 5+3+4=12, sehingga satu bagian Rp4.000.000. Buku = 5 bagian = Rp20.000.000. Ruang baca = 4 bagian = Rp16.000.000; setelah dikurangi 10% menjadi Rp14.400.000. Jumlahnya Rp34.400.000."
      },
      {
        "topic": "Statistika dan ukuran pemusatan",
        "level": "Sedang",
        "stimulusHtml": "<h3>Stimulus — Waktu membaca mingguan</h3>\n<p>Dalam survei kecil, enam siswa mencatat waktu membaca mandiri selama satu minggu (dalam menit): 40, 55, 60, 60, 75, dan 130. Guru ingin menggunakan ukuran pemusatan yang paling mewakili kebiasaan tipikal kelompok karena satu nilai yang sangat tinggi mungkin memengaruhi rata-rata.</p>",
        "q": "Ukuran pemusatan yang paling tepat untuk menggambarkan waktu membaca tipikal pada data tersebut adalah ...",
        "choices": [
          "Rata-rata, karena selalu tidak dipengaruhi nilai ekstrem",
          "Median, karena lebih tahan terhadap pengaruh nilai ekstrem",
          "Modus, karena selalu lebih besar daripada median",
          "Jangkauan, karena menunjukkan pusat data",
          "Nilai maksimum, karena mewakili seluruh kelompok"
        ],
        "answer": 1,
        "explain": "Median relatif tahan terhadap nilai ekstrem. Data berurutan memiliki dua nilai tengah, 60 dan 60, sehingga median = 60 menit. Rata-rata akan terdorong naik oleh nilai 130."
      }
    ]
  },
  "lbi": {
    "name": "Literasi dalam Bahasa Indonesia",
    "count": 2,
    "minutes": 2.8,
    "note": "Literasi informasi, bukti, dan penerapan",
    "questions": [
      {
        "topic": "Teks informasi · inferensi dan evaluasi bukti",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Kota, panas, dan ruang hijau</h3>\n<p>Dalam beberapa dekade terakhir, banyak kota mengalami peningkatan suhu permukaan yang lebih cepat dibandingkan wilayah di sekitarnya. Salah satu penjelasan yang sering diajukan adalah perubahan tutupan lahan: permukaan bervegetasi dan tanah terbuka digantikan oleh beton, aspal, serta bangunan yang menyerap dan menyimpan panas. Pada siang hari, material tersebut menerima energi matahari; pada malam hari, sebagian panas dilepaskan kembali ke lingkungan. Akibatnya, kawasan padat bangunan dapat mempertahankan suhu yang relatif tinggi bahkan setelah matahari terbenam.</p>\n<p>Pohon dan ruang hijau berpotensi mengurangi sebagian dampak tersebut melalui dua mekanisme. Tajuk pohon menghalangi radiasi matahari langsung sehingga permukaan di bawahnya tidak menerima panas sebanyak permukaan terbuka. Selain itu, tumbuhan melepaskan uap air melalui proses evapotranspirasi. Proses ini menggunakan energi dan dapat membantu menurunkan suhu udara di sekitar vegetasi. Meski demikian, besarnya manfaat bergantung pada jenis tanaman, ketersediaan air, luas tajuk, dan kondisi setempat.</p>\n<p>Sejumlah pemerintah kota kemudian menetapkan target peningkatan luas ruang hijau. Namun, angka luas total tidak selalu menggambarkan pengalaman warga. Taman yang luas di pinggir kota belum tentu mudah dijangkau oleh penduduk di permukiman padat. Sebaliknya, jaringan taman kecil, jalur teduh, dan pohon di sepanjang jalan dapat memberi manfaat yang lebih merata apabila tersebar dekat tempat tinggal, sekolah, dan pusat kegiatan.</p>\n<p>Perencanaan ruang hijau karena itu perlu mempertimbangkan lebih dari sekadar jumlah hektare. Pemerintah perlu memetakan wilayah yang paling rentan terhadap panas, mengidentifikasi kelompok yang memiliki akses terbatas, serta merawat vegetasi agar tetap berfungsi. Kebijakan penanaman juga sebaiknya disesuaikan dengan kondisi air dan ekologi lokal. Tanpa pemeliharaan, pohon yang baru ditanam mungkin tidak bertahan cukup lama untuk memberikan manfaat yang diharapkan.</p>",
        "q": "Gagasan utama teks tersebut adalah ...",
        "choices": [
          "Peningkatan suhu kota hanya disebabkan oleh penggunaan kendaraan bermotor.",
          "Ruang hijau dapat membantu mengurangi panas perkotaan, tetapi perencanaan dan aksesnya harus memperhatikan kondisi lokal serta pemerataan.",
          "Pembangunan taman besar di pinggir kota selalu lebih efektif daripada taman kecil.",
          "Evapotranspirasi merupakan satu-satunya mekanisme yang memengaruhi suhu kota.",
          "Penanaman pohon tidak bermanfaat apabila kota memiliki banyak bangunan."
        ],
        "answer": 1,
        "explain": "Keempat paragraf membangun gagasan bahwa ruang hijau membantu mengurangi panas, tetapi efektivitas kebijakan bergantung pada distribusi, akses, pemilihan tanaman, dan pemeliharaan. Opsi B merangkum keseluruhan teks tanpa mempersempit atau melebih-lebihkan klaim."
      },
      {
        "topic": "Teks informasi · simpulan dan penerapan",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Kota, panas, dan ruang hijau (lanjutan)</h3>\n<p>Penelitian di beberapa lingkungan perkotaan menemukan bahwa jalan yang memiliki kanopi pohon cenderung memiliki suhu permukaan lebih rendah daripada jalan yang sepenuhnya terbuka pada waktu pengukuran yang sama. Akan tetapi, peneliti mengingatkan bahwa perbandingan tersebut belum otomatis membuktikan bahwa penanaman pohon menjadi satu-satunya penyebab. Lebar jalan, orientasi bangunan, jenis material, dan lalu lintas dapat memengaruhi hasil pengukuran.</p>\n<p>Untuk memperoleh gambaran yang lebih kuat, tim menyarankan pengukuran berulang pada jam dan musim berbeda, disertai pencatatan karakteristik fisik setiap lokasi. Data suhu juga perlu dipadukan dengan wawancara warga agar kebijakan tidak hanya mengejar penurunan angka suhu, tetapi turut memperhatikan kenyamanan dan akses ruang publik.</p>",
        "q": "Temuan tambahan yang paling kuat untuk memperkuat kesimpulan bahwa kanopi pohon berkontribusi terhadap penurunan suhu permukaan adalah ...",
        "choices": [
          "Foto taman kota yang diambil pada akhir pekan.",
          "Pengukuran berulang pada lokasi sebanding sebelum dan sesudah penanaman, dengan faktor fisik lain dikendalikan.",
          "Pendapat warga bahwa jalan berpohon terlihat lebih indah.",
          "Data jumlah kendaraan dari kota lain yang tidak memiliki karakteristik serupa.",
          "Daftar jenis pohon yang dijual di pusat pembibitan."
        ],
        "answer": 1,
        "explain": "Pengukuran sebelum-sesudah pada lokasi sebanding, dengan variabel lain dikendalikan, memberi dasar perbandingan yang lebih kuat untuk menguji kontribusi kanopi pohon. Foto, opini estetika, dan data kota yang tidak sebanding tidak menguji hubungan tersebut secara langsung."
      }
    ]
  },
  "lbe": {
    "name": "Literasi dalam Bahasa Inggris",
    "count": 2,
    "minutes": 2,
    "note": "Reading comprehension and author reasoning",
    "questions": [
      {
        "topic": "Long passage · main idea and inference",
        "level": "Hard",
        "stimulusHtml": "<h3>Reading passage — Repairing the relationship between cities and rivers</h3>\n<p>For much of the twentieth century, urban rivers were treated primarily as infrastructure problems. In many cities, channels were straightened, banks were covered with concrete, and wetlands were drained in order to move water away from densely populated areas as quickly as possible. These interventions often reduced flooding in specific locations in the short term, but they also changed the way rivers interacted with surrounding ecosystems. When water could no longer spread across natural floodplains, more pressure was sometimes transferred downstream.</p>\n<p>Today, some urban planners are reconsidering this approach. Instead of viewing every riverbank as a boundary that must be hardened, they are exploring designs that give water more room. Restored wetlands, planted river corridors, and permeable public spaces can temporarily store rainwater, slow its movement, and provide habitats for wildlife. Such measures are often described as nature-based solutions because they use ecological processes to address public challenges.</p>\n<p>However, nature-based solutions are not simple substitutes for conventional drainage systems. Their performance depends on local soil conditions, available land, maintenance, and the intensity of rainfall. In highly built-up districts, there may be little space for a large wetland. A combination of smaller interventions—rain gardens, permeable pavements, green roofs, and carefully designed drainage—may be more practical.</p>\n<p>The success of these projects also depends on social decisions. River restoration can increase the attractiveness of a neighborhood, but rising property values may place pressure on lower-income residents. If communities are excluded from planning, an environmental improvement may produce unequal benefits. For this reason, effective river projects require both engineering knowledge and meaningful public participation.</p>",
        "q": "Which statement best expresses the central argument of the passage?",
        "choices": [
          "Concrete river channels should be removed from every city regardless of local conditions.",
          "Urban river management should combine ecological approaches, technical planning, and attention to social consequences.",
          "Wetlands are always cheaper and more effective than conventional drainage systems.",
          "River restoration is mainly intended to increase nearby property prices.",
          "Public participation is unnecessary when engineers have sufficient technical knowledge."
        ],
        "answer": 1,
        "explain": "The passage develops three connected points: ecological processes can improve water management, interventions must fit local technical conditions, and projects must address social consequences. Option B captures all three."
      },
      {
        "topic": "Long passage · author's purpose and vocabulary",
        "level": "Hard",
        "stimulusHtml": "<h3>Reading passage — Repairing the relationship between cities and rivers (continued)</h3>\n<p>The author notes that nature-based solutions are not simple substitutes for conventional drainage systems. Their performance depends on soil conditions, available land, maintenance, and rainfall intensity. In densely developed areas, planners may need to combine several small interventions rather than rely on one large wetland.</p>\n<p>The passage also warns that river restoration may increase neighborhood attractiveness and property values. Without safeguards and community involvement, existing residents may not share equally in the benefits of environmental improvement.</p>",
        "q": "Why does the author mention rising property values in the final paragraph of the original passage?",
        "choices": [
          "To argue that river restoration should be stopped in all neighborhoods.",
          "To show that environmental projects can create social risks if their benefits are distributed unequally.",
          "To suggest that property prices are the best measure of ecological success.",
          "To explain why wetlands require more concrete barriers.",
          "To claim that residents generally oppose environmental improvements."
        ],
        "answer": 1,
        "explain": "The example introduces a possible unintended consequence: environmental improvements may raise property values and place pressure on lower-income residents. It supports the author's argument that planning must include social considerations."
      }
    ]
  },
  "pm": {
    "name": "Penalaran Matematika",
    "count": 2,
    "minutes": 4.3,
    "note": "Pemodelan dan interpretasi matematika",
    "questions": [
      {
        "topic": "Pemodelan matematika · optimasi sederhana",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Pengelolaan air hujan di sekolah</h3>\n<p>Sebuah sekolah ingin memasang tangki penampung air hujan untuk menyiram taman. Atap gedung yang dapat digunakan memiliki luas 240 m². Dalam suatu periode pengamatan, curah hujan tercatat 25 mm. Sekolah memperkirakan 80% air hujan yang jatuh ke atap dapat dialirkan ke tangki karena sebagian air hilang akibat percikan dan kebocoran.</p>\n<p>Air yang terkumpul akan digunakan untuk menyiram taman. Kebutuhan penyiraman rata-rata adalah 1.200 liter per minggu. Sekolah mempertimbangkan tangki berkapasitas 3.000 liter, tetapi ingin mengetahui apakah satu periode hujan tersebut secara teoritis dapat menyediakan kebutuhan selama satu minggu.</p>\n<p>Gunakan hubungan 1 mm hujan pada 1 m² permukaan setara dengan 1 liter air sebelum memperhitungkan efisiensi penampungan.</p>",
        "q": "Berdasarkan data tersebut, berapa volume air yang diperkirakan berhasil ditampung dari satu periode hujan?",
        "choices": [
          "2.400 liter",
          "3.600 liter",
          "4.800 liter",
          "6.000 liter",
          "7.500 liter"
        ],
        "answer": 2,
        "explain": "Volume teoritis = 25 mm × 240 m² = 6.000 liter. Setelah memperhitungkan efisiensi 80%, volume tertampung = 0,8 × 6.000 = 4.800 liter."
      },
      {
        "topic": "Pemodelan matematika · interpretasi batas kapasitas",
        "level": "Sulit",
        "stimulusHtml": "<h3>Stimulus — Pengelolaan air hujan di sekolah (lanjutan)</h3>\n<p>Tangki yang dipilih sekolah memiliki kapasitas maksimum 3.000 liter. Dari satu periode hujan, perkiraan air yang dapat dialirkan mencapai 4.800 liter. Air yang melebihi kapasitas tangki tidak dapat disimpan pada periode tersebut. Kebutuhan penyiraman taman adalah 1.200 liter setiap minggu.</p>",
        "q": "Jika tangki awalnya kosong dan tidak ada tambahan hujan, paling lama berapa minggu kebutuhan penyiraman 1.200 liter per minggu dapat dipenuhi dari air yang tersimpan?",
        "choices": [
          "1 minggu",
          "2 minggu",
          "2,5 minggu",
          "3 minggu",
          "4 minggu"
        ],
        "answer": 2,
        "explain": "Walaupun potensi air yang tertangkap 4.800 liter, kapasitas tangki membatasi simpanan menjadi 3.000 liter. Dengan kebutuhan 1.200 liter per minggu, 3.000 ÷ 1.200 = 2,5 minggu."
      }
    ]
  }
};
