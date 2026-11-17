// Paket 1 FJIS — 160 soal orisinal dengan bacaan individual.
// Setiap soal memiliki bacaan tersendiri; tidak ada bacaan yang dipakai ulang.
// Tidak ada label tingkat kesulitan.
export const SNBT_TRYOUT_DATA = {
  "pu": {
    "name": "Penalaran Umum",
    "count": 30,
    "minutes": 30,
    "note": "Pola, kesimpulan logis, evaluasi argumen, dan penalaran berbasis data.",
    "questions": [
      {
        "topic": "Evaluasi klaim kausal",
        "stimulus": "Kota Arunika membuka perpustakaan sampai pukul sembilan malam di dua kecamatan. Sebelum kebijakan itu, kunjungan malam di Kecamatan Purnama rata-rata 84 orang per pekan; delapan pekan kemudian tercatat 126. Pada periode yang sama, Kecamatan Wana yang belum mengubah jam layanan naik dari 80 menjadi 91 kunjungan. Di Purnama, perpustakaan juga menerima koleksi baru dan mengadakan promosi ke sekolah-sekolah.\n\nKepala dinas mengaitkan seluruh kenaikan dengan jam malam. Tim evaluasi mengingatkan bahwa jumlah kunjungan dapat berubah karena beberapa sebab sekaligus. Mereka mencatat bahwa kecamatan pembanding tidak sepenuhnya serupa, tetapi tetap berguna untuk memperkirakan perubahan umum yang mungkin terjadi tanpa kebijakan baru.\n\nPetugas juga membedakan kunjungan untuk membaca, meminjam, dan mengikuti acara. Catatan terpisah mencegah satu angka dipakai untuk menjawab semua tujuan evaluasi. Perpustakaan juga mewawancarai pengunjung yang tidak datang malam hari. Jawaban mereka membantu menjelaskan apakah jam baru mengubah akses atau hanya menggeser waktu kunjungan.\n\nPengelola tidak memakai jumlah pendaftar sebagai satu-satunya ukuran. Survei menanyakan alasan kunjungan dan kebutuhan jam layanan.",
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
        "stimulus": "Dalam delapan pekan, perpustakaan Purnama mencatat kenaikan kunjungan malam dari 84 menjadi 126 orang per pekan. Pengelola juga membagikan brosur dan menambah koleksi bacaan populer. Kecamatan Wana tidak menerima perubahan layanan atau promosi khusus; kunjungannya bertambah dari 80 menjadi 91.\n\nSeorang analis ingin menyatakan seberapa besar kenaikan di Purnama dibandingkan keadaan awal, bukan sekadar menyebut selisih jumlah orang. Ia memilih nilai sebelum program sebagai pembagi agar perbandingan mencerminkan proporsi perubahan dari titik awal.\n\nPerubahan relatif membantu membandingkan cabang dengan ukuran awal berbeda. Angka itu tetap perlu dibaca bersama jumlah pengunjung agar skala perubahan tidak disalahartikan. Perbandingan juga dapat disajikan dalam jumlah absolut agar pengelola mengetahui skala layanan yang perlu disediakan setiap malam.\n\nPerbandingan persentase disertai jumlah awal agar pembaca melihat besaran perubahan secara utuh.",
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
        "stimulus": "Dinas ingin mengetahui apakah jam malam meningkatkan kunjungan, tetapi kebijakan di Purnama berjalan bersamaan dengan penambahan koleksi serta promosi sekolah. Di kota lain, tiga cabang memiliki pola pengunjung dan fasilitas sebanding. Dua cabang dapat mempertahankan jam biasa, sedangkan satu cabang membuka layanan malam secara bertahap.\n\nTim menyarankan agar data kunjungan, peminjaman, dan karakter pengunjung dicatat dalam periode yang sama. Dengan rancangan itu, pengaruh perubahan jam lebih mudah dibedakan dari pengaruh koleksi baru atau kampanye promosi.\n\nTim dapat membandingkan cabang bertahap jika promosi, koleksi, dan kondisi wilayah dicatat. Perbedaan yang tersisa tetap dibahas sebelum klaim sebab-akibat dibuat. Cabang dipilih berdasarkan kesamaan jumlah penduduk, koleksi, dan akses angkutan. Catatan itu menjelaskan batas perbandingan yang digunakan.\n\nSebelum uji diperluas, tim memeriksa apakah jadwal cabang dan kelompok pengunjung benar-benar sebanding.",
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
        "stimulus": "Kunjungan malam di Purnama bertambah setelah perpustakaan memperpanjang jam layanan. Namun, perpustakaan tersebut juga menerima buku baru dan melakukan promosi, sedangkan kecamatan pembanding tidak mengalami perubahan serupa. Data sebelum dan sesudah memperlihatkan urutan waktu, tetapi tidak secara otomatis menunjukkan penyebab tunggal.\n\nPenelaah menyarankan pengamatan lebih lama dan kelompok pembanding yang lebih sebanding. Sampai pengujian itu dilakukan, laporan sebaiknya menyebut bahwa kenaikan terjadi sesudah program, sambil menjelaskan bahwa faktor lain belum dipisahkan.\n\nKenaikan yang terjadi sesudah program adalah urutan waktu, bukan bukti tunggal penyebab. Laporan juga memuat keterbatasan dan alternatif penjelasan yang belum diuji. Jika faktor lain belum tercatat, hasil evaluasi disebut sementara. Kesimpulan dapat diperbarui ketika data tambahan tersedia.\n\nLaporan membedakan fakta teramati dengan kesimpulan yang masih memerlukan pengujian.",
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
        "stimulus": "Perpustakaan Purnama ingin mengetahui apakah pengunjung yang datang malam menggunakan koleksi atau hanya memasuki gedung untuk kegiatan komunitas. Catatan pintu masuk menunjukkan jumlah kunjungan, sedangkan formulir peminjaman mencatat transaksi buku. Kedua ukuran itu menjawab pertanyaan berbeda.\n\nPengelola membandingkan cabang sebelum dan sesudah layanan malam. Mereka mencari indikator yang secara langsung menunjukkan perubahan perilaku membaca, bukan sekadar perubahan lalu lintas di pintu masuk.\n\nPengunjung yang masuk belum tentu menggunakan buku. Transaksi peminjaman per pengunjung memberi ukuran lebih dekat pada tujuan literasi daripada hitungan pintu masuk. Petugas memeriksa apakah peminjaman meningkat pada kelompok yang sebelumnya jarang datang. Dampak program dapat berbeda antarjenis pengunjung.\n\nJumlah peminjaman dapat dibandingkan menurut jenis koleksi dan kelompok usia.",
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
        "stimulus": "Empat petak sawah diuji dengan jadwal pengairan berbeda. Petak P memakai jadwal tetap dan menggunakan 4.000 meter kubik air per hektare. Petak Q memakai sensor kelembapan dan menggunakan 3.500 meter kubik. Petak R juga memakai sensor, tetapi katupnya bocor; konsumsi airnya mencapai 4.100 meter kubik. Petak S memakai jadwal tetap, namun menerima pupuk tambahan.\n\nKepala proyek menyatakan sensor selalu menghemat air. Tim teknis menilai klaim itu terlalu mutlak: hasil R menunjukkan bahwa penggunaan sensor saja tidak menjamin konsumsi rendah ketika pemeliharaan gagal.\n\nOperator perlu mencatat kebocoran serta waktu perbaikan sebelum membandingkan teknologi. Keandalan sistem merupakan bagian dari kondisi penggunaan sebenarnya. Perbaikan katup, pelatihan operator, serta jenis tanah dicatat sebagai bagian dari kondisi uji. Hasil alat selalu bergantung pada tata kelola.\n\nTim menguji katup secara berkala agar perbedaan hasil tidak semata-mata berasal dari kerusakan alat.",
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
        "stimulus": "Petak P dan S sama-sama memakai jadwal pengairan tetap. Hasil panen S lebih besar, tetapi S menerima pupuk tambahan yang tidak diberikan kepada P. Perbedaan hasil itu membuat perbandingan kedua petak tidak dapat digunakan untuk mengukur dampak jadwal pengairan secara terpisah.\n\nDalam evaluasi lapangan, satu perubahan yang terjadi bersamaan dengan perlakuan utama dapat menjadi faktor perancu. Peneliti perlu menyamakan atau mencatat pemupukan sebelum menarik kesimpulan tentang metode irigasi.\n\nPetak dengan pupuk tambahan berbeda pada lebih dari satu faktor. Analisis yang adil memerlukan kondisi nutrisi serupa atau pencatatan rinci. Peneliti dapat membandingkan dua petak dengan jenis tanah dan dosis pupuk sama. Dengan begitu, pengaruh jadwal lebih mudah ditelaah.\n\nSampel tanah dan catatan pupuk membantu menjelaskan perbedaan produktivitas petak.",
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
        "stimulus": "Petak Q menghasilkan 5,6 ton per hektare dengan pemakaian 3.500 meter kubik air. Untuk membandingkan efisiensi, penyuluh menyatakan konsumsi air dalam ribuan meter kubik sehingga penyebutnya 3,5. Cara itu memudahkan perbandingan dengan petak yang menggunakan skala luas serupa.\n\nEfisiensi yang dicari bukan total hasil panen dan bukan pula total air. Ukurannya adalah banyaknya hasil yang diperoleh untuk setiap 1.000 meter kubik air yang digunakan.\n\nSatuan yang seragam mencegah hasil tampak lebih besar hanya karena skala penyebut berubah. Pembaca dapat membandingkan efisiensi antarlokasi secara tepat. Hasil panen per satuan air berguna ketika sumber air terbatas. Penyebut yang sama membuat perbandingan antarpetak dapat dibaca langsung.\n\nKonsumsi air diukur menggunakan meter yang telah dikalibrasi sebelum musim tanam.",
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
        "stimulus": "Satu musim percobaan menunjukkan hasil yang berbeda-beda. Petak Q yang menggunakan sensor menghasilkan 5,6 ton per hektare, sedangkan petak R dengan sensor menghasilkan 5,1 ton karena katupnya terlambat diperbaiki. Jenis tanah dan curah hujan juga sedikit berubah antarlokasi.\n\nTim tidak ingin memilih hanya petak yang hasilnya mendukung dugaan awal. Mereka merancang pengulangan pada beberapa petak dan musim, sambil mencatat jenis tanah, pupuk, kebocoran, serta perawatan alat.\n\nPengulangan dilakukan pada lokasi dan musim berbeda agar hasil tidak bergantung pada satu petak. Catatan perawatan juga membantu menjelaskan penyimpangan. Pengulangan mencegah hasil kebetulan dianggap sebagai pola tetap. Tim menetapkan prosedur ukur sebelum musim berikutnya dimulai.\n\nPengamatan tambahan memperkecil pengaruh anomali cuaca pada hasil satu lokasi.",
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
        "stimulus": "Sebuah dinas membandingkan irigasi sensor pada satu musim tanam yang curah hujannya tidak biasa. Petani di wilayah lain mengalami musim lebih kering dan memiliki tanah yang lebih berpasir. Teknologi yang bekerja pada satu kombinasi kondisi belum tentu memberi hasil sama pada kombinasi berbeda.\n\nKata “selalu” dalam klaim kepala dinas memerlukan bukti yang mewakili variasi kondisi. Pengamatan lintas musim dan lahan membantu menunjukkan apakah hasil bertahan ketika cuaca, tanah, serta keterampilan operator berubah.\n\nCuaca, struktur tanah, dan operator dapat memengaruhi hasil panen. Klaim yang luas memerlukan bukti pada kondisi beragam, bukan hanya satu musim. Petani juga memiliki pengalaman dan cara perawatan yang berbeda. Catatan praktik membantu menafsirkan mengapa hasil tidak seragam.\n\nKesimpulan dibatasi pada kondisi yang benar-benar dicakup dalam pengujian.",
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
        "stimulus": "Program bantuan belajar menyediakan 120 kursi bagi tiga wilayah. Sebelum pembagian berdasarkan nilai, panitia menjamin minimal 30 kursi untuk Utara, Tengah, dan Selatan. Sesudah alokasi minimum itu, tersedia sisa kursi yang dibagi sebanding dengan jumlah pendaftar yang melewati ambang kelayakan.\n\nJumlah yang memenuhi ambang adalah 60 orang di Utara, 90 di Tengah, dan 30 di Selatan. Panitia harus memisahkan dua langkah perhitungan: terlebih dahulu memenuhi jaminan wilayah, lalu membagi sisa menurut proporsi kelompok yang lolos.\n\nJaminan wilayah dihitung sebelum pembagian prestasi. Urutan tersebut melindungi akses minimum sekaligus tetap memakai kriteria kelayakan. Panitia menerbitkan aturan sebelum pendaftaran dibuka. Peserta dapat memeriksa alasan pembagian kursi tanpa menunggu hasil seleksi.\n\nSetiap wilayah menerima rincian alokasi sebelum peserta menyelesaikan pendaftaran.",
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
        "stimulus": "Setelah jatah minimum 30 kursi untuk setiap wilayah dipenuhi, panitia membagi 30 kursi sisanya menurut jumlah peserta yang memenuhi ambang. Data kelayakan menunjukkan 60 orang dari Utara, 90 dari Tengah, dan 30 dari Selatan.\n\nProporsi wilayah Tengah dihitung terhadap keseluruhan 180 peserta yang memenuhi ambang, bukan terhadap jumlah pendaftar awal. Panitia memakai rasio tersebut untuk menentukan bagian Tengah dari kursi tambahan.\n\nProporsi harus memakai kelompok yang memenuhi ambang sebagai penyebut. Menggunakan jumlah pendaftar awal akan menghasilkan pembagian yang berbeda dari aturan. Pembagian proporsional menghasilkan bilangan yang dapat berupa pecahan sebelum dibulatkan menurut aturan administrasi.\n\nAturan pembulatan untuk kursi sisa diumumkan agar hasil pembagian dapat diperiksa.",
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
        "stimulus": "Wilayah Tengah memiliki pendaftar terbanyak, tetapi aturan program menetapkan batas minimum untuk tiga wilayah. Sesudah batas itu dipenuhi, kursi tambahan mengikuti jumlah peserta yang memenuhi ambang, bukan jumlah pendaftar mentah.\n\nSeorang panitia mengusulkan seluruh kursi diberikan ke Tengah karena jumlah pendaftarnya lebih besar. Usul tersebut mengabaikan dua tahap alokasi yang sudah ditetapkan dan dapat meniadakan jaminan akses wilayah lain.\n\nAturan alokasi berlaku bagi semua wilayah. Jumlah peminat saja tidak menggantikan jaminan pemerataan dan kriteria penerima yang telah diumumkan. Pemerataan tidak berarti semua penerima harus memiliki nilai identik. Aturan menggabungkan akses wilayah dan kelayakan peserta.\n\nKriteria pemerataan ditetapkan sebelum data nilai diproses untuk menghindari perubahan mendadak.",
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
        "stimulus": "Empat peserta dari Selatan belum mengonfirmasi keikutsertaan sampai tenggat. Pedoman program menyatakan bahwa kursi yang tidak dikonfirmasi dapat dialihkan setelah batas waktu berakhir. Pengalihan dilakukan melalui daftar cadangan sesuai urutan kelayakan.\n\nPanitia tetap harus mencatat waktu konfirmasi dan dasar pemilihan penerima berikutnya. Dengan begitu, kursi yang kosong dapat digunakan tanpa mengubah aturan seleksi secara mendadak.\n\nDaftar cadangan dan batas waktu konfirmasi membuat pemindahan kursi dapat diaudit. Panitia menyimpan alasan setiap perubahan alokasi. Proses pengalihan dilakukan setelah waktu konfirmasi berakhir untuk memberi kesempatan yang sama kepada semua penerima.\n\nPanitia mengarsipkan pesan konfirmasi dan daftar cadangan sebagai bukti proses.",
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
        "stimulus": "Program bantuan belajar hendak menjangkau siswa yang selama ini sulit mengikuti kelas daring. Jumlah pendaftar menunjukkan minat, tetapi tidak menjelaskan apakah peserta memiliki perangkat dan koneksi stabil atau mampu menyelesaikan program setelah diterima.\n\nEvaluator menyarankan membandingkan kondisi akses awal dan tingkat penyelesaian pada tiap wilayah. Data itu membantu menilai apakah alokasi kursi benar-benar memperluas kesempatan, bukan hanya menambah angka penerimaan.\n\nKetersediaan perangkat dan keberhasilan menyelesaikan kelas menggambarkan akses yang lebih nyata. Keduanya melengkapi data jumlah pendaftar. Pemantauan setelah kelas selesai membedakan penerimaan program dari manfaat belajar yang benar-benar diperoleh.\n\nEvaluasi membandingkan akses awal, partisipasi, dan penyelesaian program setelah kelas berakhir.",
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
        "stimulus": "Koperasi sekolah mengirim bahan segar ke tiga sekolah dengan kendaraan berkapasitas 900 kilogram. Paket A berbobot 260 kilogram, B 310 kilogram, dan C 280 kilogram. Pengelola harus memastikan seluruh kebutuhan tiba dalam satu perjalanan karena bahan tidak dapat disimpan sampai hari berikutnya.\n\nPetugas menimbang setiap paket sebelum keberangkatan dan membandingkan jumlahnya dengan kapasitas kendaraan. Berat total menentukan apakah perjalanan tunggal layak dilakukan, terlepas dari pertimbangan rute dan kemacetan.\n\nTimbangan digunakan sebelum keberangkatan dan setelah paket ditambahkan. Pencatatan aktual mengurangi risiko muatan melampaui batas keselamatan. Pengemudi memeriksa label berat dan kondisi wadah. Kelebihan beban dapat membahayakan kendaraan dan merusak bahan.\n\nMuatan disebar agar keseimbangan kendaraan tetap terjaga pada jalan menanjak.",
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
        "stimulus": "Dari gudang, kendaraan menempuh 18 kilometer menuju sekolah A. Jarak A ke B adalah 9 kilometer, B ke C 11 kilometer, dan jarak langsung C kembali ke gudang 31 kilometer. Pengemudi mengikuti urutan A, B, lalu C untuk menyerahkan bahan segar.\n\nPencatat logistik menghitung jarak perjalanan dengan menjumlahkan setiap ruas yang benar-benar dilalui. Jarak dari gudang ke sekolah tidak boleh dijumlahkan lagi jika rute sudah berpindah melalui antarsekolah.\n\nSetiap ruas rute dicatat satu kali sesuai urutan perjalanan. Perkiraan jarak harus cocok dengan odometer agar keputusan logistik dapat diverifikasi. Sistem navigasi menyimpan waktu tempuh tiap ruas. Data dapat dibandingkan kembali setelah rute alternatif dicoba.\n\nPengemudi mencatat pembacaan odometer pada awal dan akhir perjalanan.",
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
        "stimulus": "Koperasi membandingkan dua rute yang sama-sama melewati tiga sekolah. Peta menunjukkan jarak, tetapi waktu berangkat berbeda: rute utara melewati pasar yang ramai pukul tujuh, sedangkan rute selatan memiliki jalan lebih panjang namun lalu lintas lebih lancar.\n\nUntuk menyusun jadwal yang paling cepat, pengelola memerlukan data waktu tempuh aktual antartitik pada jam pengiriman, bukan jarak saja. Waktu bongkar muat juga perlu dicatat karena kendaraan berhenti di tiap sekolah.\n\nPencatat dapat melakukan uji perjalanan pada jam yang sama selama beberapa hari. Rata-rata waktu membantu mengantisipasi variasi lalu lintas. Uji perjalanan dilakukan tanpa muatan dan dengan muatan agar variasi waktu operasional terlihat.\n\nWaktu perjalanan dikumpulkan pada hari kerja dan akhir pekan.",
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
        "stimulus": "Manajer logistik menemukan rute alternatif yang lebih pendek, tetapi rute itu melewati kemacetan, memiliki beberapa tanjakan, dan memerlukan waktu bongkar muat lebih lama. Kendaraan mengangkut muatan mendekati kapasitas maksimum.\n\nBiaya operasi dipengaruhi konsumsi bahan bakar, waktu kerja, serta kondisi perjalanan. Karena itu, rute dengan kilometer paling sedikit belum tentu menghasilkan total biaya paling rendah.\n\nBiaya bahan bakar bukan satu-satunya komponen. Waktu kerja pengemudi dan risiko keterlambatan ikut dinilai saat membandingkan pilihan rute. Rute yang lambat dapat menambah biaya tenaga kerja meskipun jarak lebih pendek. Perhitungan biaya harus memakai tujuan yang sama.\n\nPerawatan mesin dan waktu tunggu masuk ke perhitungan total operasi.",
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
        "stimulus": "Satu kendaraan mengangkut paket untuk A, B, dan C. Berat masing-masing paket adalah 260, 310, dan 280 kilogram, sedangkan kapasitas angkut kendaraan 900 kilogram. Catatan jarak rute tidak mengubah batas muatan yang tercantum pada spesifikasi kendaraan.\n\nPengelola ingin memastikan fakta yang dapat dipastikan langsung dari data sebelum memperkirakan biaya. Ketiga paket dapat dimuat jika jumlah beratnya tidak melampaui kapasitas.\n\nKapasitas maksimum merupakan batas, bukan target yang harus selalu dipenuhi. Distribusi beban dan keamanan muatan tetap menjadi syarat perjalanan. Muatan disusun merata dan diikat sebelum kendaraan berangkat. Batas total tidak menggantikan prosedur keselamatan.\n\nPemeriksaan keselamatan dilakukan meskipun total berat masih di bawah batas.",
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
        "stimulus": "Kampanye tidur cukup diikuti secara sukarela oleh 12 kelas. Kehadiran rata-rata kelompok itu naik dari 91% menjadi 94% selama enam pekan. Dua belas kelas pembanding naik dari 92% menjadi 93%. Wali kelas peserta kampanye juga lebih sering mengingatkan orang tua.\n\nTim kesehatan mengingatkan bahwa perbedaan sebelum-sesudah kelompok tidak sepenuhnya membuktikan sebab-akibat. Pengingat tambahan dan pilihan sukarela dapat memengaruhi kehadiran, sementara durasi tidur siswa belum diukur.\n\nPerbandingan dua kelompok memerlukan definisi pengukuran yang konsisten. Hari libur, cuaca, dan perubahan kalender sekolah juga dapat menggeser kehadiran. Tim mengulang pengukuran pada hari biasa dan hari kegiatan khusus. Kehadiran dipengaruhi konteks kalender sekolah.\n\nSurvei kehadiran menggunakan definisi hadir yang sama di seluruh kelas.",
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
        "stimulus": "Kelompok kampanye mencatat kehadiran rata-rata 91% sebelum program dan 94% sesudahnya. Kelompok pembanding berubah dari 92% menjadi 93%. Tim ingin membandingkan perubahan kedua kelompok, bukan membandingkan persentase akhir saja.\n\nPenghitungan dilakukan dalam poin persentase: perubahan kelompok kampanye adalah selisih 94 dan 91, sedangkan perubahan pembanding adalah selisih 93 dan 92. Selisih perubahan menunjukkan tambahan kenaikan relatif terhadap pembanding.\n\nPoin persentase menunjukkan selisih angka persentase, berbeda dari persen perubahan relatif. Laporan menyebut satuan agar pembaca memahami perbandingan. Laporan menyebut satuan poin persentase agar perubahan 3% tidak tertukar dengan kenaikan relatif tiga persen.\n\nPerubahan dilaporkan dalam poin persentase dan nilai relatif secara terpisah.",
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
        "stimulus": "Wali kelas memilih sendiri untuk mengikuti kampanye tidur cukup. Mereka kemudian lebih sering mengirim pengingat kepada keluarga. Kelas yang tidak ikut tidak menerima pengingat dengan intensitas sama.\n\nJika kehadiran berubah, dampaknya mungkin berasal dari kampanye, pengingat, atau motivasi awal wali kelas. Perbedaan itu perlu diperhitungkan sebelum menilai apakah kampanye menjadi penyebab utama.\n\nKesediaan mengikuti kampanye dapat berkaitan dengan motivasi awal. Peneliti mencatat alasan partisipasi sebelum menggeneralisasi hasil ke semua kelas. Kelas sukarela mungkin berbeda sejak awal dalam kedisiplinan dan dukungan orang tua.\n\nTim menyamakan metode pengingat pada kelompok pembanding bila rancangan memungkinkan.",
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
        "stimulus": "Sesudah kampanye, kehadiran kelas peserta meningkat lebih besar daripada kelas pembanding. Namun, kelompok peserta mendaftar secara sukarela, pengingat kepada keluarga bertambah, dan pengamatan berlangsung ketika musim hujan berakhir.\n\nTim melaporkan pola yang teramati tetapi menolak menyebutnya bukti pasti bahwa kampanye menyebabkan seluruh perubahan. Rancangan yang lebih sebanding diperlukan untuk mengisolasi pengaruh program.\n\nPengamatan tanpa pengacakan menghasilkan bukti hubungan, bukan kepastian bahwa kampanye menyebabkan perubahan. Kelompok setara dapat memperkuat evaluasi. Penelitian lanjutan dapat menggunakan kelompok pembanding yang sebanding dan pengukuran sebelum program.\n\nPengacakan kelas mengurangi kecenderungan kelompok tertentu memilih program sejak awal.",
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
        "stimulus": "Kampanye sekolah bertujuan memperbaiki kebiasaan tidur, bukan sekadar meningkatkan angka kehadiran. Tim belum mencatat jam tidur siswa. Sebagai gantinya, mereka memiliki persentase hadir dan daftar kelas yang menerima poster kampanye.\n\nUntuk menguji apakah perilaku sasaran berubah, peneliti memerlukan catatan tidur sebelum dan sesudah kampanye dengan cara ukur yang sama, misalnya jurnal harian yang diverifikasi secara konsisten.\n\nJurnal tidur perlu mencakup hari sekolah dan akhir pekan. Pengukuran berulang mengurangi ketergantungan pada ingatan satu hari. Siswa mencatat waktu tidur tanpa menyimpulkan penyebab perubahan kehadiran dari satu malam saja.\n\nJurnal siswa diperiksa secara berkala tanpa mengumpulkan informasi pribadi yang tidak diperlukan.",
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
        "stimulus": "Pabrik memasang alarm otomatis pada dua sif. Tingkat cacat sif pagi turun dari 18 menjadi 12 per seribu unit; tingkat sif malam turun dari 20 menjadi 15. Produksi pagi berubah dari 8.000 menjadi 10.000 unit, sedangkan produksi malam berubah dari 6.000 menjadi 5.000 unit.\n\nManajer ingin mengetahui jumlah produk cacat aktual pada sif pagi setelah pemasangan. Angka tingkat harus dikalikan dengan banyaknya kelompok seribu unit yang diproduksi.\n\nJumlah produk dihitung dari tingkat cacat per seribu dan volume yang dibuat. Tingkat dan jumlah absolut menjawab pertanyaan berbeda. Pengawas mutu meninjau sampel produk dari setiap sif untuk menghindari perbedaan prosedur pemeriksaan.\n\nPemeriksa memakai standar cacat yang sama sebelum dan sesudah alarm dipasang.",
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
        "stimulus": "Sif malam mencatat 20 produk cacat per seribu unit sebelum alarm dan 15 sesudahnya. Persentase penurunan harus dihitung terhadap nilai awal, bukan terhadap nilai akhir atau jumlah produksi total.\n\nKepala sif menggunakan selisih lima cacat per seribu sebagai pembilang. Ia membaginya dengan tingkat awal 20 untuk memperoleh besarnya perubahan relatif.\n\nPenurunan relatif menggunakan kondisi awal sebagai pembanding. Persentase tanpa nilai dasar dapat membuat perubahan kecil dan besar tampak sama. Nilai relatif memungkinkan perbandingan saat jumlah produksi berubah, tetapi jumlah cacat aktual tetap penting bagi konsumen.\n\nPembilang dan penyebut dicatat agar tingkat cacat dapat dihitung ulang.",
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
        "stimulus": "Setelah alarm dipasang, jumlah produksi berubah pada kedua sif. Selain itu, sif pagi menerima bahan dari pemasok baru dan sif malam menambah petugas pemeriksa. Jika hanya jumlah cacat absolut yang dibandingkan, volume produksi yang berbeda dapat memberi gambaran keliru.\n\nEvaluasi perlu menghitung tingkat cacat per unit sekaligus mencatat perubahan lain. Tanpa itu, dampak alarm bercampur dengan pemasok, inspeksi, dan jumlah produk yang dibuat.\n\nTingkat cacat per unit menormalkan jumlah terhadap volume. Pemasok, pemeriksa, dan jadwal dicatat agar perubahan proses tidak tercampur. Perubahan pemasok dan petugas pemeriksa dicatat dalam jadwal proses sebagai variabel yang mungkin memengaruhi hasil.\n\nCatatan proses mengidentifikasi apakah masalah muncul saat bahan masuk atau saat perakitan.",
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
        "stimulus": "Tim mutu menguji alarm otomatis dengan mengacak lini produksi atau periode penggunaan. Selama perbandingan, pemasok bahan, jumlah petugas, dan prosedur pemeriksaan dijaga sebanding.\n\nUji silang membuat setiap lini mengalami kondisi alarm aktif dan nonaktif pada waktu berbeda. Hasilnya dapat dibandingkan setelah mempertimbangkan volume produksi dan faktor proses lainnya.\n\nPeriode silang harus cukup panjang untuk mengamati variasi proses. Tim mutu menetapkan kriteria cacat sebelum hasil diketahui. Pengacakan urutan mengurangi kemungkinan satu lini selalu mendapat kondisi yang lebih baik.\n\nJadwal silang memastikan semua lini memperoleh kesempatan memakai alarm.",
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
        "stimulus": "Catatan pabrik menunjukkan tingkat cacat turun setelah alarm dipasang pada sif pagi maupun malam. Pada saat yang sama, pemasok bahan berubah di pagi hari dan jumlah petugas pemeriksa berubah pada malam hari.\n\nLaporan yang hati-hati menyatakan penurunan tercatat setelah perubahan, tetapi tidak mengatribusikan seluruh dampak kepada alarm sebelum faktor lain diuji.\n\nData mendukung adanya penurunan tercatat, tetapi penyebabnya masih terbuka. Evaluasi berikutnya menguji alarm sambil menjaga kondisi proses sebanding. Laporan membedakan temuan yang terukur dari dugaan mengenai penyebab penurunan.\n\nEvaluasi berikutnya menetapkan faktor yang dikendalikan sebelum produksi dimulai.",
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
        "stimulus": "Museum daerah memindai surat-surat lama dan menyimpan setiap berkas dalam katalog digital. Petugas menambahkan nama penulis, tanggal, lokasi asal, serta pokok bahasan agar peneliti dapat mencari dokumen tanpa membuka semua berkas satu per satu. Keterangan terstruktur tersebut disebut metadata dan disusun dalam kolom yang konsisten.\n\nSebagian arsip masih sulit ditemukan karena deskripsinya kosong, meskipun hasil pindainya jelas. Kurator menyebut data pengenal terstruktur sebagai bagian penting dari katalog, sebab berkas digital tanpa keterangan hanya memindahkan masalah pencarian dari lemari ke komputer.\n\nMetadata yang konsisten membuat pencarian dapat difilter menurut pencipta, masa, atau pokok bahasan. Isinya tidak menggantikan gambar dokumen. Pengelola menggunakan istilah tersebut dalam formulir pencarian, bukan sebagai pengganti isi arsip. Pengguna tetap dapat membuka dokumen asli.\n\nDeskripsi arsip mengikuti kosakata yang disepakati agar pencarian menghasilkan dokumen relevan.",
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
        "stimulus": "Sebuah arsip memindai dokumen rapuh dalam resolusi tinggi. Namun, katalog tidak mencatat tahun, pembuat, atau asal dokumen. Peneliti yang mencari surat dari periode tertentu harus membuka ratusan gambar satu per satu.\n\nDi lembaga lain, katalog rinci membantu pencarian, tetapi sebagian gambar terpotong sehingga isi dokumen tidak dapat dibaca. Kedua pengalaman menunjukkan bahwa mutu salinan dan keterangan penelusuran bekerja bersama.\n\nPeneliti memerlukan gambar yang terbaca dan keterangan yang dapat ditelusuri. Kekurangan salah satu unsur dapat membuat arsip sulit digunakan. Petugas memeriksa metadata dan citra secara terpisah sebelum menyatakan suatu koleksi siap diakses.\n\nKualitas gambar dan keterangan koleksi diuji sebelum berkas diumumkan untuk umum.",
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
        "stimulus": "Lembaga arsip melaporkan telah memindai 40.000 halaman selama setahun. Angka itu menunjukkan pekerjaan yang sudah dilakukan, tetapi belum menjelaskan apakah pengguna berhasil menemukan atau memanfaatkan dokumen.\n\nPengelola berencana mengukur waktu pencarian, jumlah permintaan yang berhasil, dan pengalaman peneliti. Ukuran tersebut menggambarkan manfaat bagi pengguna, berbeda dari jumlah berkas yang sekadar dihasilkan.\n\nLembaga juga mengukur apakah pencarian berhasil dan dokumen dipahami. Jumlah pindai saja hanya mencatat kegiatan proyek. Keberhasilan proyek dapat dinilai dari waktu temu dokumen, bukan hanya jumlah halaman yang diproses.\n\nWaktu temu dan keberhasilan permintaan dicatat sebagai indikator layanan.",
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
        "stimulus": "Sebuah proyek digitalisasi dimulai setelah dokumen sejarah rusak karena kelembapan. Tim memilih pemindai, menyusun metadata, menetapkan akses publik, dan membuat rencana pemeliharaan format. Mereka juga memberi batas penggunaan untuk dokumen yang memuat data pribadi.\n\nKurator menjelaskan bahwa pekerjaan itu bukan sekadar memotret kertas. Hubungan antara dokumen, asal-usul, hak akses, dan cara pengguna memanfaatkan informasi perlu dipertahankan.\n\nHak akses dan pemeliharaan format perlu dirancang bersama proses pemindaian. Tanpa itu, salinan digital dapat sulit dibuka atau digunakan secara tidak tepat. Aturan akses melindungi informasi sensitif sekaligus memungkinkan penelitian yang sah.\n\nKebijakan pemeliharaan mencegah berkas usang ketika perangkat lunak berubah.",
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
        "stimulus": "Peneliti mengunjungi portal arsip yang menampilkan ribuan gambar. Mereka tidak dapat memastikan tanggal atau pencipta dokumen karena kolom deskripsi kosong. Di portal lain, keterangan lengkap tersedia, tetapi gambar beberapa halaman buram dan terpotong.\n\nLaporan jumlah berkas saja tidak memberi tahu apakah peneliti dapat menelusuri, membaca, dan menggunakan informasi. Untuk mengetahui manfaat proyek, lembaga perlu mengamati pengalaman pengguna dalam mencari serta memahami dokumen.\n\nPermintaan pengguna dan tingkat keberhasilan pencarian memberi gambaran manfaat. Kualitas hasil pindai serta deskripsi konteks dinilai terpisah. Survei pengguna menanyakan apakah dokumen dapat ditemukan dan dipahami tanpa bantuan petugas.\n\nPeneliti dapat melaporkan istilah pencarian yang gagal menemukan koleksi terkait.",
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
        "stimulus": "Kota menetapkan bahwa layanan dasar idealnya berada dalam perjalanan singkat dari rumah. Peta menunjukkan klinik hanya berjarak satu kilometer dari sebuah permukiman. Namun, rute menuju klinik memiliki tangga dan penyeberangan tanpa lampu, sementara beberapa warga menggunakan kursi roda atau berjalan dengan bantuan.\n\nPerencana menyebut akses nyata itu sebagai keterjangkauan yang dialami. Mereka lalu mengukur waktu tempuh, biaya, kondisi trotoar, jam layanan, dan kebutuhan pengguna. Jarak pada peta tetap berguna, tetapi bukan gambaran lengkap tentang apakah seseorang sungguh dapat mencapai layanan.\n\nWaktu tempuh aktual dapat berbeda karena kondisi trotoar, penyeberangan, dan kemiringan. Pengalaman kelompok pengguna melengkapi ukuran jarak. Perencana mencatat pengalaman penyandang disabilitas untuk mengetahui titik rute yang tidak dapat dilalui.\n\nUji akses melibatkan pengguna dengan kemampuan mobilitas yang beragam.",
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
        "stimulus": "Peta kota mewarnai semua rumah dalam radius satu kilometer dari klinik sebagai kawasan terlayani. Survei warga menemukan bahwa sebagian orang harus memutar jauh karena jembatan rusak, sementara halte terdekat tidak menyediakan jalur landai.\n\nJarak geometris tidak memasukkan keselamatan, biaya, waktu, kondisi tubuh, atau jam buka layanan. Karena itu, peta dapat memberi kesan akses yang merata padahal pengalaman perjalanan warga berbeda.\n\nRute aman dan bebas hambatan merupakan prasyarat penggunaan layanan. Radius peta tidak mencatat kondisi itu. Perbaikan penyeberangan dapat mengubah akses lebih besar daripada memindahkan fasilitas yang sudah dekat.\n\nRute yang dapat dilalui membantu pengguna menggunakan fasilitas secara mandiri.",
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
        "stimulus": "Seorang lansia tinggal dekat klinik, tetapi satu-satunya jalur masuk memiliki tangga curam. Pengguna kursi roda harus mengambil jalan memutar melewati jalan raya yang ramai. Tetangganya yang dapat berjalan cepat memiliki akses jauh lebih mudah meskipun jarak tempat tinggal mereka hampir sama.\n\nPerencana kota memakai contoh itu untuk membedakan kedekatan dari akses nyata. Kesenjangan muncul ketika kondisi jalur menghalangi kelompok tertentu menggunakan layanan yang sebenarnya dekat.\n\nContoh akses harus menimbang kemampuan pengguna, bukan hanya posisi klinik. Perbaikan jalur dapat sama pentingnya dengan menambah fasilitas. Pengelola layanan berdiskusi dengan komunitas sebelum menetapkan lokasi dan jalur masuk.\n\nPeta diperbarui setelah perbaikan trotoar atau layanan angkutan dilakukan.",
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
        "stimulus": "Gagasan kota 15 menit mendorong layanan harian berada dekat dengan warga. Tim perencana mendukung prinsip tersebut, tetapi menemukan bahwa waktu tempuh dan kemudahan akses berbeda menurut kemampuan fisik, biaya perjalanan, dan jam operasional.\n\nMereka tidak menolak konsepnya. Mereka menyarankan agar indikatornya mencakup keselamatan rute dan pengalaman kelompok yang sering terlewat, sehingga kedekatan tidak hanya dihitung dari jarak di peta.\n\nKota tetap dapat menetapkan sasaran jarak dekat, lalu memeriksa hambatan nyata. Pendekatan ini mempertahankan gagasan sambil menghindari asumsi seragam. Ukuran jarak tetap berguna sebagai titik awal, lalu dilengkapi pemeriksaan lapangan.\n\nPengukuran lapangan dilakukan untuk beberapa kelompok pengguna, bukan hanya rata-rata kota.",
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
        "stimulus": "Survei akses layanan mencatat jarak rumah ke fasilitas, tetapi belum mengukur waktu tempuh aktual. Sebagian rute tidak memiliki trotoar; beberapa fasilitas tutup saat warga selesai bekerja. Biaya angkutan juga membatasi pengguna berpenghasilan rendah.\n\nPeta yang lebih lengkap menggabungkan kondisi jalur, waktu perjalanan, biaya, jam layanan, serta pengalaman warga. Data itu membantu perencana melihat siapa yang benar-benar dapat menggunakan layanan.\n\nData perjalanan perlu dikumpulkan pada waktu layanan beroperasi. Biaya dan kondisi jalur memperlihatkan hambatan yang tidak terlihat pada peta. Pengalaman warga dapat mengungkap hambatan yang tidak terekam oleh sistem transportasi.\n\nJadwal layanan dan keterjangkauan biaya dimasukkan dalam evaluasi akses.",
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
        "stimulus": "Papan informasi sebuah rumah sakit memuat istilah “triase” tanpa penjelasan. Tenaga kesehatan mengenal istilah itu, tetapi banyak pengunjung mengira kata tersebut berarti ruang pemeriksaan umum. Petugas kemudian menambahkan keterangan singkat tentang pengelompokan pasien berdasarkan kebutuhan penanganan.\n\nPenyunting tidak menghapus istilah teknis yang diperlukan. Ia mempertahankan makna presisi sambil membantu pembaca umum memahami istilah sesuai konteks layanan.\n\nPenyunting menguji apakah istilah dipahami pembaca tanpa mengubah makna teknis. Definisi diberikan pada kemunculan pertama. Contoh itu menunjukkan bahwa istilah dipahami melalui kalimat dan bidang pemakaiannya.\n\nContoh pemakaian dalam kalimat membantu pembaca menangkap makna istilah.",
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
        "stimulus": "Sebuah panduan teknis memakai istilah asing yang dipahami para insinyur. Ketika panduan itu diubah menjadi pengumuman untuk warga, beberapa pembaca salah memahami instruksi. Penyunting menambahkan padanan Indonesia yang lazim dan penjelasan singkat pada istilah yang tetap dibutuhkan.\n\nKeterbacaan tidak ditentukan hanya oleh panjang kata atau asal katanya. Istilah harus tepat, konsisten, serta sesuai dengan pengetahuan pembaca yang dituju.\n\nPadanan dipilih berdasarkan kebiasaan pembaca dan ketepatan istilah. Glosarium dapat membantu jika kata teknis harus dipakai berulang. Penyunting membuat daftar istilah yang dipakai konsisten sepanjang dokumen.\n\nPedoman gaya menjaga istilah agar tidak berubah di tengah laporan.",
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
        "stimulus": "Dalam laporan penelitian, istilah “validasi” dipakai untuk proses pemeriksaan hasil ukur. Tim lintas negara memilih istilah itu karena maknanya telah disepakati dalam bidang tersebut, lalu menjelaskan artinya ketika menyampaikan hasil kepada masyarakat.\n\nPenyunting menolak aturan bahwa semua istilah asing harus dilarang. Ia juga tidak menerima penggunaan kata asing hanya demi kesan modern; keputusan bergantung pada ketepatan dan pemahaman audiens.\n\nKonsistensi istilah mencegah satu konsep disebut dengan beberapa nama yang membingungkan. Penjelasan awal membantu pembaca baru. Kata teknis tetap dapat digunakan ketika audiens mengenal maknanya dan konteksnya cukup jelas.\n\nPadanan lokal dapat disertai istilah teknis dalam tanda kurung pada awal teks.",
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
        "stimulus": "Sebuah kantor layanan meninjau bahasa pada formulirnya. Istilah teknis tertentu tetap diperlukan agar prosedur tidak berubah makna, sedangkan istilah lain diganti dengan kata yang lebih dikenal. Pembaca diuji untuk memastikan penjelasan baru tidak menimbulkan salah tafsir.\n\nPenyunting membandingkan kebutuhan ahli dengan kebutuhan masyarakat umum. Ia memilih kata berdasarkan konteks komunikasi, bukan perlombaan untuk menghapus atau menambah istilah asing.\n\nBahasa pengumuman berbeda dari bahasa panduan ahli. Tujuan dan audiens menentukan seberapa banyak istilah perlu dijelaskan. Pilihan bahasa diperiksa melalui uji keterbacaan, bukan berdasarkan kesan modern semata.\n\nPenyunting menghindari penggantian kata yang justru membuat instruksi lebih kabur.",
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
        "stimulus": "Pengumuman layanan kota menyebut “verifikasi biometrik” tanpa keterangan. Sejumlah warga mengira mereka harus menyerahkan dokumen fisik, padahal proses itu menggunakan pencocokan identitas melalui ciri tubuh.\n\nPenyunting mempertahankan istilah bila diperlukan, tetapi menambahkan penjelasan atau padanan yang akurat dan akrab. Informasi publik harus dapat dipahami tanpa mengorbankan makna inti.\n\nUji baca dengan warga dapat mengungkap salah tafsir sebelum papan dipasang. Perbaikan dilakukan tanpa menghapus informasi penting. Formulir memuat penjelasan singkat tanpa mengubah persyaratan yang harus dipenuhi pengguna.\n\nPetugas menguji pengumuman dengan pembaca yang akan menggunakannya.",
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
        "stimulus": "Aplikasi berita mengoptimalkan ukuran tertentu untuk menyusun halaman utama, seperti kemungkinan pengguna mengeklik atau lama membaca. Ukuran itu dapat meningkatkan interaksi, tetapi belum tentu mewakili akurasi, keragaman, atau kepentingan publik.\n\nPengguna sering mengira urutan yang personal berarti semua informasi penting sudah ditampilkan. Padahal, sistem mengoptimalkan sasaran tertentu dan mungkin tidak memunculkan materi yang tidak diperkirakan menarik bagi pengguna.\n\nUkuran interaksi memengaruhi urutan materi yang tampil. Pengelola perlu menjelaskan indikator agar pengguna tidak menganggapnya sebagai penilaian mutu. Klik dan lama baca dipakai sebagai perkiraan minat, bukan verifikasi fakta.\n\nSistem mengurutkan materi sesuai indikator yang ditetapkan pengembang.",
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
        "stimulus": "Setelah seorang pembaca membuka banyak artikel tentang satu isu, aplikasi terus merekomendasikan artikel serupa. Sistem menggunakan interaksi sebelumnya untuk memperkirakan minat berikutnya, sehingga urutan konten yang mirip dapat berulang.\n\nPola itu tidak membuktikan semua rekomendasi salah atau setiap orang berada dalam ruang gema. Namun, pengguna dapat memeriksa pengaturan, alasan rekomendasi, dan sudut pandang yang belum muncul.\n\nRiwayat klik hanyalah salah satu masukan. Pengaturan pengguna dan variasi sumber dapat membantu memperluas paparan. Pengguna dapat menghapus riwayat atau memilih topik untuk mengubah rekomendasi.\n\nPilihan “tidak tertarik” membantu mengurangi rekomendasi yang tidak sesuai.",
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
        "stimulus": "Seorang peneliti menemukan bahwa sebagian pengguna aplikasi membaca ragam sumber, sementara pengguna lain lebih sering membuka satu jenis pandangan. Dampaknya berbeda menurut kebiasaan, pilihan pengaturan, dan tujuan sistem.\n\nPenulis laporan menghindari generalisasi bahwa setiap orang terperangkap ruang gema. Ia menyebutnya risiko yang perlu diuji dengan data pengguna dan karakter sistem, bukan kesimpulan yang berlaku tanpa pengecualian.\n\nPenilaian sistem dilakukan berdasarkan data dan tujuan yang jelas. Risiko tidak otomatis sama pada setiap platform maupun setiap orang. Peneliti membedakan kemungkinan risiko dengan dampak yang benar-benar telah terukur.\n\nData tentang paparan digunakan untuk menguji, bukan mengasumsikan, adanya ruang gema.",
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
        "stimulus": "Mira menerima berita tentang kebijakan kota dari halaman rekomendasi. Ia membuka beberapa artikel, lalu menyadari seluruhnya mengutip kelompok yang sama. Ia mencari tahu alasan berita itu muncul dan membandingkannya dengan sumber yang jarang direkomendasikan.\n\nKebiasaan tersebut membantu Mira menilai bukan hanya isi yang tampak, melainkan pula kemungkinan perspektif yang tidak disajikan oleh sistem.\n\nMembandingkan sumber dengan sudut pandang berbeda membantu pembaca menguji asumsi. Pengguna juga dapat mengubah preferensi rekomendasi. Mira memeriksa sumber yang berbeda agar tidak bergantung pada satu urutan rekomendasi.\n\nMira membaca sumber asli sebelum membagikan ringkasan yang muncul di aplikasi.",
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
        "stimulus": "Sistem rekomendasi membantu pengguna menemukan materi yang sesuai minat, tetapi indikator klik dapat mempersempit ragam konten bila dipakai sendirian. Riwayat interaksi juga memengaruhi perkiraan minat berikutnya.\n\nPenilaian yang seimbang mengakui manfaat personalisasi sekaligus batasnya. Pengguna dan pengelola dapat memeriksa sasaran sistem, pengaturan, serta keragaman sumber yang muncul.\n\nTransparansi memberi pengguna cara menilai keterbatasan personalisasi. Keragaman sumber dan akurasi tetap perlu dievaluasi. Penerbitan indikator juga memerlukan penjelasan metode dan keterbatasan data.\n\nMetode pengukuran dan batas data dijelaskan bersama indikator tahunan.",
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
        "stimulus": "SMA Puspa mengadakan lokakarya pengamatan sungai untuk siswa kelas XI. Mereka mencatat warna air, bau, dan sampah di bantaran.\n\nPada hari pertama, peserta dibagi ke dalam beberapa kelompok kecil.\n\nSetiap kelompok menggunakan lembar pencatatan yang sama agar hasilnya dapat dibandingkan.\n\nGuru meminta siswa menulis laporan berdasarkan pengamatan, bukan dugaan pribadi.\n\nData kemudian diperiksa bersama warga yang tinggal di sekitar sungai.\n\nHasil diskusi menunjukkan bahwa sampah lebih banyak ditemukan dekat pasar.\n\nSekolah membagikan laporan itu kepada pengelola pasar dan dinas kebersihan.\n\nPenyusun laporan memisahkan hasil pengamatan dari dugaan tentang penyebab. Pembaca dapat menelusuri setiap kesimpulan ke catatan lapangan. Guru menggunakan hasil laporan sebagai bahan untuk menyusun kegiatan kebersihan pada semester berikutnya. Laporan itu membedakan pengamatan langsung, keterangan warga, dan dugaan penyebab. Pembaca dapat menilai apakah simpulan melampaui bukti yang tersedia.\n\nLaporan akhir menyertakan tanggal pengamatan sehingga perubahan musiman tidak disalahartikan sebagai dampak kegiatan.",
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
        "stimulus": "Siswa mengikuti kegiatan pengamatan sungai bersama guru dan warga.\n\nPeserta mencatat kondisi air pada beberapa titik.\n\nHasil pengamatan dibahas sebelum laporan disusun.\n\nLaporan memuat lokasi, waktu, dan jenis sampah yang ditemukan.\n\nBeberapa kelompok mengusulkan jadwal kerja bakti.\n\nGuru meminta setiap usulan didukung hasil pengamatan.\n\nSekolah mengirimkan ringkasan temuan kepada kelurahan.\n\nCatatan waktu dan lokasi membantu warga memeriksa ulang temuan. Ringkasan tidak menggantikan data lengkap yang disimpan sekolah. Warga dapat memeriksa kembali lokasi temuan melalui peta yang disertakan bersama laporan. Peta hasil survei menandai posisi setiap titik pengambilan sampel. Warga dapat memberi koreksi bila ada perubahan kondisi di lapangan.\n\nPeta membantu pembaca membedakan titik pengamatan dari lokasi yang belum diperiksa.",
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
        "stimulus": "Tim peneliti mengumpulkan sampel air dari tiga lokasi di sepanjang sungai.\n\nSetiap sampel diberi kode lokasi dan waktu pengambilan.\n\nPetugas laboratorium mengukur tingkat keasaman dan kekeruhan.\n\nHasil pengukuran dicatat dalam tabel yang sama.\n\nPeneliti membandingkan data antarlokasi.\n\nSetelah pola terlihat, mereka menyusun kesimpulan.\n\nLaporan akhir dipublikasikan agar warga dapat memeriksa metode dan hasilnya.\n\nUrutan kerja mengikuti proses penelitian: memperoleh data, menafsirkan, menyusun kesimpulan, lalu menyebarkan hasil. Pembaca mengetahui siapa yang mengambil sampel dan bagaimana hasil diperoleh. Peneliti mencatat prosedur secara runtut agar kelompok lain dapat mengulang pengujian dan membandingkan hasilnya.\n\nPeneliti mencantumkan batas deteksi alat agar hasil laboratorium dapat ditafsirkan secara tepat.",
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
        "stimulus": "Warga pesisir melihat jumlah kepiting kecil menurun di kawasan mangrove.\n\nPenebangan, sampah, dan perubahan salinitas diperkirakan berpengaruh.\n\nPengelola belum dapat menentukan penyebab hanya dari satu kali kunjungan.\n\nMereka memasang penanda untuk memantau kondisi habitat.\n\nWarga diminta melaporkan perubahan yang terlihat.\n\nData lapangan diperiksa bersama peneliti.\n\nPemantauan rutin diperlukan sebelum kebijakan pemulihan ditetapkan.\n\nPemantauan jangka panjang lebih kuat daripada kunjungan sekali. Masyarakat sekitar dapat membantu menjaga habitat setelah survei selesai. Pemulihan mempertimbangkan kebutuhan satwa serta mata pencaharian masyarakat pesisir. Pemulihan habitat melibatkan pemantauan, perlindungan area, serta kesepakatan masyarakat yang bergantung pada pesisir.\n\nWarga dan pengelola habitat menyepakati jadwal pemantauan setelah kegiatan survei selesai.",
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
        "stimulus": "Sekolah ingin meningkatkan mutu pembelajaran sains dan kemampuan siswa membaca data.\n\nGuru menemukan bahwa praktikum jarang dilakukan karena alat belum tersusun.\n\nPelatihan dirancang untuk memperkenalkan pemakaian alat dan pencatatan hasil.\n\nKegiatan juga membahas keselamatan di laboratorium.\n\nPeserta menyusun rencana praktikum sederhana.\n\nRencana itu diuji di kelas pada bulan berikutnya.\n\nHasil evaluasi dipakai untuk memperbaiki program.\n\nPelatihan menanggapi kendala yang ditemukan guru. Evaluasi kelas berikutnya menunjukkan apakah keterampilan baru digunakan. Peserta dapat menerapkan teknik tersebut pada percobaan lain setelah memahami urutan kerja. Kepala sekolah mengamati penggunaan metode baru beberapa pekan setelah pelatihan, bukan hanya kehadiran peserta.\n\nGuru mengamati perubahan cara siswa membaca grafik, bukan hanya nilai tes akhir.",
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
        "stimulus": "Klub baca desa menjalankan kegiatan mingguan untuk anak-anak.\n\nPada pertemuan pertama, fasilitator membacakan cerita pendek.\n\nAnak-anak kemudian menulis tanggapan dan berdiskusi tentang tokoh.\n\nRelawan mencatat buku yang paling sering dipilih.\n\nCatatan itu membantu pengurus menentukan koleksi berikutnya.\n\nProgram tersebut menggabungkan kegiatan membaca, menulis, dan berdiskusi.\n\nWarga dapat meminjam buku untuk dibaca di rumah.\n\nRelawan membagi tugas agar anak dapat membaca, menulis tanggapan, lalu menguji gagasannya dalam diskusi. Pilihan buku baru dibahas dengan anak-anak agar koleksi sesuai kebutuhan mereka. Anak-anak memilih bacaan yang berbeda menurut usia dan minat. Pengurus menggunakan catatan itu untuk menambah koleksi yang relevan.\n\nRelawan menilai apakah jadwal dan koleksi baru sesuai dengan kebutuhan anak.",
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
        "stimulus": "Seorang siswa pindah ke Kabupaten Tapanuli Utara untuk mengikuti program penelitian sekolah.\n\nIa tinggal bersama keluarga tuan rumah selama satu bulan.\n\nKegiatan lapangan dilakukan di beberapa desa.\n\nGuru mengingatkan peserta menulis nama wilayah secara tepat.\n\nPeta lokasi disertakan dalam laporan akhir.\n\nKeterangan tempat membantu pembaca memahami cakupan penelitian.\n\nLaporan disimpan di perpustakaan sekolah.\n\nPenulisan nama kabupaten mengikuti nama administratif resmi. Peta membantu memastikan pembaca mengenali lokasi dengan tepat. Nama tempat ditulis seragam dalam peta, tabel, dan narasi penelitian. Keterangan wilayah membantu lembaga lain mencocokkan hasil dengan data administratif yang digunakan dalam perencanaan.\n\nSekolah memakai bentuk nama wilayah yang sama pada semua bagian laporan.",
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
        "stimulus": "Pada acara kelulusan, kepala sekolah menerima penghargaan dari komite.\n\nPembawa acara membaca susunan kegiatan sebelum sambutan dimulai.\n\nNaskah yang diperiksa panitia memuat nama kepala sekolah sebagai pembicara berikutnya.\n\nKalimat pengantar harus jelas menyebut orang yang dipersilakan.\n\nPanitia menghindari susunan yang membuat benda seolah-olah berbicara.\n\nSetiap pembicara mendapat waktu yang sama.\n\nAcara berakhir setelah sesi tanya jawab.\n\nNaskah acara disunting untuk menghindari ambiguitas mengenai siapa yang akan berbicara. Kata kerja dan subjek harus selaras. Naskah sambutan dibacakan sebelum acara untuk memastikan subjek dan predikat tidak membingungkan. Susunan sambutan menghindari rujukan kabur seperti “beliau” ketika ada beberapa orang di panggung.\n\nPanitia membaca naskah bersama untuk memeriksa kelancaran susunan pembicara.",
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
        "stimulus": "Hujan deras menyebabkan air di halaman sekolah menggenang.\n\nPetugas memindahkan kegiatan olahraga ke aula.\n\nGuru menjelaskan hubungan antara hujan dan keputusan pemindahan.\n\nSiswa menyusun ulang jadwal kelas.\n\nInformasi perubahan disampaikan melalui papan pengumuman.\n\nKegiatan tetap berlangsung sesuai rencana baru.\n\nSekolah mencatat kondisi cuaca untuk evaluasi fasilitas.\n\nPenghubung sebab menjelaskan alasan keputusan, bukan hanya urutan kejadian. Pembaca dapat mengikuti hubungan hujan dengan perubahan jadwal. Perpindahan lokasi diberitahukan sebelum peserta berangkat menuju lapangan. Panitia menyampaikan alasan perubahan sejak awal agar peserta tidak datang ke lokasi yang salah.\n\nPeserta menerima pemberitahuan sebelum berangkat agar perubahan tidak mengganggu keselamatan.",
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
        "stimulus": "Perpustakaan sekolah mengadakan kelas literasi digital.\n\nPeserta belajar mengenali sumber dan memeriksa klaim sebelum membagikan informasi.\n\nMereka membandingkan laporan dari beberapa media.\n\nGuru meminta siswa menelusuri siapa yang menerbitkan informasi.\n\nPeserta juga mendiskusikan konteks dan tanggal publikasi.\n\nLatihan dilakukan menggunakan berita tentang perubahan iklim.\n\nKegiatan menekankan sikap kritis, bukan sekadar kecepatan membaca.\n\nMateri mengajak siswa memeriksa asal informasi, konteks, serta tanggal sebelum menyebarkannya kepada orang lain. Siswa diminta menjelaskan alasan mereka mempercayai sumber tertentu. Peserta memeriksa penulis, penerbit, tanggal, dan sumber data sebelum menarik kesimpulan tentang sebuah berita.\n\nGuru meminta siswa menuliskan alasan mereka memilih satu sumber dibanding sumber lain.",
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
        "stimulus": "Laboratorium sekolah melakukan praktik pengujian air sederhana.\n\nSiswa mengikuti instruksi keselamatan sebelum memulai percobaan.\n\nSetiap kelompok mengukur sampel dan mencatat hasilnya.\n\nGuru membandingkan hasil antarkelompok.\n\nLaporan ditulis dengan istilah yang telah disepakati.\n\nBeberapa kata teknis dijelaskan dalam glosarium.\n\nHasil praktik dibahas pada pertemuan berikutnya.\n\nEjaan baku dipakai secara konsisten dalam laporan ilmiah. Penyunting memeriksa kamus dan pedoman sebelum publikasi. Glosarium menjaga agar istilah memiliki arti yang sama pada seluruh bagian laporan. Penyunting mempertahankan istilah yang diperlukan sambil memastikan pembaca baru dapat mengikuti penjelasan.\n\nDaftar istilah mencegah perubahan makna ketika laporan dibaca lintas bidang.",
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
        "stimulus": "Peneliti mengukur kualitas air setiap pekan di tiga titik sungai.\n\nSampel diambil pada waktu yang sama untuk mengurangi perbedaan kondisi.\n\nSetiap hasil diberi identitas lokasi.\n\nData yang terkumpul dimasukkan ke tabel.\n\nTim membandingkan perubahan dari minggu ke minggu.\n\nCatatan lapangan menjelaskan kondisi cuaca saat pengambilan.\n\nLaporan akhir menyertakan metode pengukuran.\n\nKalimat aktif yang jelas menunjukkan pihak yang melakukan pengukuran. Informasi itu berguna saat metode hendak diulang. Catatan asli disimpan sehingga pembaca dapat menelusuri perubahan kualitas air. Laporan menyertakan kode sampel agar setiap angka dapat ditelusuri ke lokasi pengambilan.\n\nData dapat ditelusuri kembali karena kode sampel dan lokasi dicatat bersama.",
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
        "stimulus": "Jika hujan turun pada hari kegiatan luar ruang, sekolah memindahkan acara ke aula.\n\nKeputusan itu disampaikan melalui pesan kepada peserta.\n\nPanitia memastikan aula dapat menampung semua kelompok.\n\nGuru mengubah urutan kegiatan agar tetap berjalan.\n\nPeserta diminta mengikuti informasi terbaru.\n\nPerubahan lokasi tidak membatalkan tujuan acara.\n\nJadwal baru ditempel di pintu masuk.\n\nTanda koma membantu pembaca mengenali batas anak kalimat sebelum gagasan utama. Tanda baca tidak dipakai secara acak. Panitia menyertakan koma setelah anak kalimat yang ditempatkan di awal. Ketepatan tanda baca membantu pembaca mengenali hubungan syarat dan akibat di dalam kalimat.\n\nTanda baca membantu memisahkan keterangan kondisi dari tindakan yang dilakukan.",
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
        "stimulus": "Tim survei mengumpulkan tanggapan warga tentang layanan bus.\n\nLaporan awal menyebut halte tertentu jarang digunakan.\n\nHal tersebut kemudian dibandingkan dengan jadwal dan kondisi akses.\n\nPetugas menemukan bahwa halte itu berada di seberang jalan tanpa penyeberangan.\n\nKonteks sebelumnya membantu pembaca mengetahui rujukan frasa tersebut.\n\nTim tidak menafsirkan satu kalimat secara terpisah.\n\nRekomendasi disusun setelah data diverifikasi.\n\nRujukan harus dekat dengan gagasan yang dirujuk agar tidak menimbulkan tafsir ganda. Penyunting memeriksa kalimat sebelumnya. Penyunting mengganti rujukan yang kabur dengan kata benda yang lebih spesifik. Rujukan diperiksa pada paragraf sebelumnya dan disesuaikan bila dapat menunjuk lebih dari satu gagasan.\n\nPenyunting mengganti kata rujukan dengan nomina jika konteks belum cukup jelas.",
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
        "stimulus": "Sampel air diambil dari waduk dan dibawa ke laboratorium.\n\nPetugas mengukur kandungan zat terlarut menggunakan prosedur baku.\n\nHasilnya dibandingkan dengan standar kualitas air.\n\nPerbandingan dilakukan setelah semua pengukuran selesai.\n\nPeneliti mencatat variasi antarsampel.\n\nKesimpulan mempertimbangkan batas metode.\n\nLaporan menjelaskan langkah pengujian agar dapat diulang.\n\nPenggabungan kalimat mempertahankan urutan metode dan hasil. Kata hubung dipilih agar hubungan kedua tindakan jelas. Dua kalimat dipadukan tanpa menghilangkan siapa yang menguji dan membandingkan hasil. Kalimat gabungan menjaga informasi metode dan temuan tetap berurutan tanpa membuat pelaku tindakan hilang.\n\nPenggabungan tidak mengubah urutan sebab dan hasil dalam laporan.",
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
        "stimulus": "Kelompok warga mengusulkan taman baca di lahan kosong.\n\nPemerintah kelurahan menilai kebutuhan dan keselamatan lokasi.\n\nWarga lalu menyepakati jadwal pemeliharaan.\n\nRelawan mengelola peminjaman buku.\n\nAnak-anak menggunakan ruang itu setelah jam sekolah.\n\nHubungan antar gagasan menunjukkan bagaimana usulan menjadi kegiatan.\n\nProgram dievaluasi setiap enam bulan.\n\nSetiap kalimat mendukung gagasan utama dan tidak memperkenalkan rincian yang tidak berkaitan. Penyunting menghapus rincian yang tidak mendukung gagasan utama paragraf. Setiap paragraf dibatasi pada satu pokok sehingga rincian tidak mengalihkan perhatian dari tujuan laporan.\n\nRincian yang tidak mendukung topik dipindahkan ke catatan tambahan.",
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
        "stimulus": "Tim evaluasi memeriksa program daur ulang yang dijalankan sekolah.\n\nSelama tiga bulan pertama, guru mengumpulkan catatan berat sampah.\n\nPengelola membandingkan data dengan jumlah kelas yang berpartisipasi.\n\nSiswa kemudian diminta menjelaskan perubahan kebiasaan mereka.\n\nHasil menunjukkan bahwa pemilahan meningkat.\n\nProgram itu dievaluasi oleh tim pada akhir semester.\n\nRekomendasi perbaikan disampaikan kepada kepala sekolah.\n\nBentuk pasif menempatkan program sebagai fokus laporan, sementara pelaku dapat disebut bila relevan. Pelaku dicantumkan ketika tanggung jawab tim perlu diketahui oleh pembaca. Bentuk pasif dipilih karena laporan menekankan objek evaluasi, bukan identitas pelaksana.\n\nBentuk kalimat dipilih agar tanggung jawab pelaksana tetap dapat dikenali.",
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
        "stimulus": "Saluran air di belakang pasar tersumbat oleh plastik dan daun.\n\nPetugas turun ke bawah untuk memeriksa bagian yang tertutup.\n\nSetelah menemukan sumbatan, mereka membersihkan saluran dan mengangkut sampah.\n\nKegiatan dicatat dalam laporan pemeliharaan.\n\nWarga diminta tidak membuang sampah ke selokan.\n\nPemeriksaan berikutnya dijadwalkan sebelum musim hujan.\n\nPengelola mencatat lokasi yang sering bermasalah.\n\nKata yang maknanya berulang dihapus agar laporan lebih hemat tanpa kehilangan informasi. Kalimat ringkas tetap mempertahankan lokasi dan tujuan pemeriksaan saluran. Penyunting membuang pengulangan makna tanpa menghapus informasi tentang lokasi dan tujuan kegiatan.\n\nKeterangan lokasi dipertahankan meskipun kata berulang dihapus.",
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
        "stimulus": "Sebuah laporan menjelaskan manfaat jalur sepeda di pusat kota.\n\nParagraf pembuka menyatakan bahwa jalur aman dapat mengurangi konflik dengan kendaraan.\n\nKalimat berikutnya memberi contoh dari survei pengguna.\n\nParagraf selanjutnya membahas biaya pembangunan.\n\nPenjelas yang baik diletakkan setelah gagasan utama yang diterangkannya.\n\nRangkaian alasan dan bukti menjaga alur tetap logis.\n\nPenutup merangkum rekomendasi untuk pemerintah kota.\n\nKalimat penjelas menyusul gagasan utama, lalu memberikan bukti atau rincian yang relevan. Bukti survei menjelaskan alasan jalur sepeda dinilai bermanfaat bagi warga. Contoh survei memperjelas alasan jalur sepeda dibangun dan siapa yang menggunakannya.\n\nSurvei memberi contoh penggunaan jalur pada jam sibuk dan waktu sekolah.",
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
        "stimulus": "Pemerintah desa memasang panel surya di atap balai warga.\n\nSistem tersebut menghasilkan listrik pada siang hari dan mengurangi penggunaan genset.\n\nNamun, biaya baterai serta perawatan masih menjadi pertimbangan.\n\nPengelola sedang menguji lama pakai perangkat.\n\nWarga juga dilibatkan dalam pemantauan.\n\nLaporan menimbang manfaat, risiko, dan tata kelola.\n\nHasil uji akan menentukan perluasan program.\n\nLaporan berikutnya akan menambahkan data biaya baterai dan umur perangkat sebelum menyarankan perluasan. Perawatan baterai dan pengelolaan limbah panel masuk ke rencana jangka panjang. Keputusan perluasan menunggu data umur baterai, biaya penggantian, dan dampak limbah yang terkumpul.\n\nRencana mencakup pemeriksaan komponen setelah masa uji coba berakhir.",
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
        "stimulus": "Sekolah memesan 1.200 buku panduan dari percetakan. Mesin A menghasilkan 240 buku per jam, tetapi teknisi memerlukan 20 menit untuk menyiapkan mesin. Pesanan dapat dibagi, namun soal ini menguji skenario ketika seluruh pesanan dikerjakan A saja.\n\nPencatat waktu harus memasukkan masa persiapan sebelum produksi. Menghitung hanya waktu mesin berjalan akan meremehkan durasi aktual yang dijanjikan kepada sekolah.\n\nJadwal produksi mencakup waktu persiapan dan pengoperasian. Perubahan kecil pada tahap awal dapat menggeser waktu selesai seluruh pesanan. Jadwal pengiriman mempertimbangkan waktu istirahat operator serta antrean pemeriksaan.\n\nTeknisi menguji mesin tanpa pesanan sebelum menghitung kapasitas produksi harian.",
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
        "stimulus": "Percetakan membandingkan biaya operasi mesin A dan B selama satu jam penuh. Biaya A Rp90.000 per jam dan biaya B Rp70.000 per jam. Mesin A lebih cepat, sedangkan B memakai energi lebih rendah; untuk perbandingan ini keduanya diasumsikan beroperasi bersamaan selama tepat satu jam.\n\nPengelola menjumlahkan biaya waktu operasi masing-masing mesin, bukan membandingkan biaya per buku atau total biaya pesanan.\n\nPengelola memisahkan biaya tetap mesin dari konsumsi bahan. Angka pada soal hanya menjumlahkan biaya operasi satu jam untuk dua mesin. Perhitungan tidak memasukkan biaya energi per buku karena informasi itu tidak tersedia.\n\nPengelola membandingkan biaya satuan hanya setelah durasi operasi ditetapkan.",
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
        "stimulus": "Setelah dicetak, 1.200 buku harus diperiksa satu per satu oleh tim yang mampu memeriksa 300 buku per jam. Pemeriksaan baru dimulai setelah proses pencetakan selesai, sehingga tahap itu tidak berlangsung paralel dengan produksi.\n\nKepala percetakan memisahkan waktu pencetakan dan waktu pemeriksaan untuk menghindari perkiraan terlalu singkat. Pertanyaan pada tahap ini hanya meminta durasi pemeriksaan, bukan total waktu sejak persiapan.\n\nSetiap buku melewati pemeriksaan satu kali. Kapasitas pemeriksa menentukan durasi setelah percetakan selesai. Tim dapat menambah jalur pemeriksaan paralel jika tenggat menjadi lebih ketat.\n\nAntrian pemeriksaan dapat menjadi hambatan meskipun mesin cetak bekerja cepat.",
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
        "stimulus": "Sekolah memberi batas empat jam sejak teknisi mulai menyiapkan mesin. Mesin A memerlukan 20 menit persiapan dan berproduksi 240 buku per jam. Pesanan berjumlah 1.200 buku, belum termasuk pemeriksaan akhir.\n\nManajer harus menentukan apakah batas waktu sudah mungkin dipenuhi sebelum menambahkan durasi pemeriksaan. Jika satu tahap saja melewati batas, rencana satu mesin tidak memenuhi tenggat.\n\nMenambah pemeriksa atau menjalankan tahap secara paralel dapat mengubah jadwal, tetapi tidak termasuk skenario satu mesin yang ditanyakan. Pihak sekolah perlu menyetujui perubahan metode sebelum jadwal disesuaikan.\n\nSekolah diberi tahu jika jadwal tidak dapat dipenuhi tanpa menambah sumber daya.",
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
        "stimulus": "Panitia konser menjual dua kelas tiket dengan harga tetap. Hari pertama, 80 tiket reguler dan 120 tiket pelajar menghasilkan Rp13.200.000. Hari kedua, 110 tiket reguler dan 90 tiket pelajar menghasilkan Rp15.300.000. Semua tiket terjual dan tidak ada biaya tambahan.\n\nSeorang bendahara menyatakan pendapatan tiap hari berasal dari penjumlahan harga satuan dikalikan jumlah tiket. Dua catatan penjualan itu membentuk sistem persamaan untuk memperoleh harga reguler dan pelajar.\n\nDua catatan transaksi menjadi informasi cukup untuk menentukan dua harga satuan. Satuan ribuan rupiah memudahkan eliminasi. Panitia membulatkan harga sesuai aturan pembayaran, bukan mengubah persentase diskon.\n\nPanitia menyimpan harga awal dan harga setelah potongan di lembar berbeda.",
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
        "stimulus": "Setelah harga tiket pelajar ditetapkan melalui catatan penjualan, panitia memberi potongan 10% untuk acara tambahan. Potongan hanya berlaku pada tiket pelajar; tiket reguler tetap pada harga awal. Harga pelajar sebelum potongan adalah Rp38.000.\n\nPanitia menghitung harga setelah diskon sebagai 90% dari harga awal. Pengurangan sepuluh ribu rupiah bukanlah diskon sepuluh persen dan akan menghasilkan angka yang berbeda.\n\nDiskon dihitung dari harga awal tiket pelajar saja. Tiket reguler tidak berubah dan tidak ikut dipotong. Informasi harga awal dan besaran potongan dicantumkan pada tiket.\n\nTiket pelajar tetap dihitung sebagai satu tempat duduk setelah diskon diberikan.",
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
        "stimulus": "Acara tambahan menawarkan 100 tiket reguler dengan harga Rp108.000 dan 120 tiket pelajar yang sudah didiskon menjadi Rp34.200. Seluruh tiket dalam rencana ini terjual, tetapi biaya tetap dan biaya operasional belum dikurangkan.\n\nBendahara diminta menghitung penerimaan kotor, sehingga setiap jumlah tiket dikalikan harga jualnya lalu kedua hasil dijumlahkan. Kapasitas tempat duduk tidak mengubah penerimaan dari tiket yang telah terjual.\n\nJumlah tiket dalam rencana tidak melebihi kapasitas gedung. Penerimaan kotor dihitung sebelum pajak atau biaya acara. Pendapatan bersih baru dihitung setelah biaya tetap dan variabel dikurangkan.\n\nBiaya variabel bergantung pada jumlah tiket, sedangkan biaya tetap tidak.",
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
        "stimulus": "Gedung acara mampu menampung 250 orang. Panitia merencanakan 100 pemegang tiket reguler dan 120 pemegang tiket pelajar. Sebelum membuka penjualan, petugas menguji apakah jumlah tersebut masih dalam batas ruangan.\n\nPerhitungan kapasitas memakai jumlah orang, bukan pendapatan. Kategori tiket mengubah harga, tetapi setiap tiket yang digunakan tetap mewakili satu orang yang hadir.\n\nMasih ada kursi kosong setelah rencana penjualan ini. Kapasitas yang tersisa dapat dipertimbangkan untuk penjualan tambahan. Pengelola dapat membuka penjualan tambahan hingga kapasitas tercapai.\n\nPetugas menghentikan penjualan saat jumlah kursi tersisa mencapai nol.",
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
        "stimulus": "Laboratorium memiliki dua perangkat X. Setiap sampel yang diproses X menghabiskan 0,4 kilowatt-jam. Sebanyak 72 sampel tersedia, dan teknisi ingin mengetahui konsumsi jika semuanya diproses dengan metode X.\n\nAngka energi per sampel bersifat tetap dalam soal ini. Total konsumsi diperoleh dengan mengalikan energi tiap sampel dengan jumlah sampel, lalu dibandingkan dengan batas 40 kilowatt-jam.\n\nPerangkat berjalan pada kapasitas yang sama untuk setiap sampel. Nilai energi total dibandingkan dengan ambang laboratorium. Penggunaan energi aktual dapat berbeda jika perangkat berhenti atau membutuhkan pengulangan.\n\nAngka energi per sampel diuji menggunakan kondisi operasi normal.",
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
        "stimulus": "Metode Y membutuhkan 12 menit untuk satu sampel dan hanya tersedia satu perangkat. Sebelum pemrosesan, perangkat memerlukan kalibrasi selama 15 menit. Laboratorium memiliki 72 sampel yang harus diproses satu per satu.\n\nKalibrasi merupakan waktu tambahan di luar waktu pemrosesan. Pengelola mengubah total menit menjadi jam dan menit setelah menjumlahkan kedua bagian.\n\nKalibrasi dilakukan sekali sebelum sampel pertama. Waktu tersebut tidak perlu dikalikan dengan jumlah sampel. Laboratorium memulai proses setelah semua sampel dan bahan siap.\n\nKalibrasi ulang tidak dilakukan pada setiap sampel dalam skenario yang diberikan.",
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
        "stimulus": "Laboratorium dapat membagi 72 sampel antara metode X dan Y. Jika x sampel memakai X, sisanya diproses menggunakan Y. Energi tiap sampel X 0,4 kilowatt-jam dan tiap sampel Y 0,7 kilowatt-jam.\n\nBatas energi total adalah 40 kilowatt-jam. Tim perlu menuliskan jumlah energi kedua metode sebagai satu pertidaksamaan, bukan hanya menghitung konsumsi salah satu kelompok.\n\nBentuk pertidaksamaan menunjukkan batas maksimum, sebab penggunaan energi tidak boleh melewati anggaran. Pertidaksamaan membantu menguji berbagai pembagian jumlah sampel dengan cepat.\n\nBatas anggaran dapat dipakai untuk menguji nilai x yang layak.",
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
        "stimulus": "Metode Y menyelesaikan satu sampel dalam 12 menit, lebih singkat daripada X yang memerlukan 18 menit. Namun, hanya tersedia satu perangkat Y, sedangkan X mempunyai dua perangkat yang dapat bekerja paralel.\n\nKepala laboratorium membandingkan waktu penyelesaian seluruh pekerjaan, bukan kecepatan satu sampel saja. Kapasitas paralel dapat mengubah urutan metode yang tampak paling cepat jika hanya dilihat dari durasi per sampel.\n\nDua unit X dapat bekerja bersamaan. Analisis jadwal memperhitungkan antrean dan jumlah perangkat yang tersedia. Penggunaan dua perangkat X dapat mengurangi antrean meski waktu per sampelnya lebih lama.\n\nKapasitas paralel dihitung berdasarkan perangkat yang benar-benar tersedia.",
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
        "stimulus": "Toko membuat paket A berisi tiga buku tulis dan dua pena, serta paket B berisi dua buku tulis dan lima pena. Persediaan toko 240 buku tulis, tetapi 30 harus disisakan untuk pelanggan yang membeli satuan.\n\nJika a menyatakan jumlah paket A dan b jumlah paket B, pemakaian buku tulis berasal dari isi setiap jenis paket. Batas produksi hanya memperhitungkan 210 buku yang boleh dipakai.\n\nStok buku yang dipakai untuk paket tidak termasuk 30 buku yang disisakan. Model harus mencerminkan batas penggunaan itu. Paket dapat dibuat hanya jika kedua jenis bahan tersedia dalam jumlah cukup.\n\nStok yang disisihkan tidak boleh dipakai untuk memenuhi pesanan paket.",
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
        "stimulus": "Paket A menggunakan dua pena dan paket B menggunakan lima pena. Toko mempunyai 300 pena untuk produksi paket. Pengelola mencatat jumlah paket sebagai a untuk A dan b untuk B.\n\nSetiap paket menghabiskan pena sesuai komposisinya. Total pena yang dipakai tidak boleh melebihi persediaan, sehingga model kendala harus menjumlahkan kedua kebutuhan.\n\nSetiap jenis paket mempunyai komposisi pena yang berbeda. Persediaan tersisa menjadi batas bagi jumlah produksi. Rencana produksi juga dibatasi oleh permintaan maksimum pelanggan.\n\nKendala pena dan buku tulis perlu dipenuhi bersamaan.",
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
        "stimulus": "Keuntungan kotor paket A Rp7.000 dan paket B Rp8.000. Toko membuat 40 paket A serta 30 paket B. Jumlah tersebut membutuhkan 180 buku tulis dan 230 pena, masih dalam batas stok yang tersedia.\n\nPengelola menghitung kontribusi keuntungan dari masing-masing jenis paket secara terpisah, kemudian menjumlahkan keduanya. Biaya tetap toko tidak dimasukkan dalam keuntungan kotor yang diminta.\n\nKombinasi tersebut menggunakan stok yang masih tersedia dan memenuhi batas permintaan. Keuntungan dihitung dari jumlah setiap paket. Keuntungan merupakan jumlah unit tiap paket dikalikan kontribusi per unit.\n\nPengelola membedakan keuntungan kotor dari keuntungan bersih setelah biaya tetap.",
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
        "stimulus": "Toko mempertimbangkan membuat 50 paket A dan 40 paket B. Paket A memakai tiga buku dan dua pena; paket B memakai dua buku dan lima pena. Buku yang tersedia untuk paket hanya 210 karena sebagian harus dijual satuan, sedangkan stok pena 300.\n\nSebelum memproduksi, pengelola memeriksa kedua kendala. Kombinasi yang memenuhi stok pena tetap dapat gagal jika penggunaan buku melewati batas yang ditetapkan.\n\nSatu kendala yang dilanggar cukup membuat rencana tidak layak, sekalipun kendala lain masih terpenuhi. Stok pena yang cukup tidak memperbaiki kekurangan buku tulis.\n\nSebelum produksi, kedua batas persediaan dimasukkan ke lembar perencanaan.",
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
        "stimulus": "Klinik menerima 180 pasien. Sekitar 25% di antaranya diperkirakan membutuhkan konsultasi lanjutan setelah pemeriksaan umum. Persentase itu dipakai untuk menyusun jadwal dokter, bukan sebagai kepastian mengenai pasien tertentu.\n\nPengelola menghitung bagian pasien yang membutuhkan tahap kedua dengan mengalikan jumlah seluruh pasien dengan proporsi 25%. Hasilnya harus berupa jumlah orang.\n\nPerkiraan pasien lanjutan digunakan untuk menyusun tenaga medis, bukan untuk menentukan siapa yang akan dirujuk. Rujukan lanjutan disusun setelah pemeriksaan awal dilakukan.\n\nData proporsi dipakai untuk merencanakan jumlah dokter dan ruang.",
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
        "stimulus": "Ruang pemeriksaan umum mampu melayani 12 pasien per jam. Semua 180 pasien harus melewati tahap itu sebelum dapat menuju layanan lanjutan. Kapasitas ruang konsultasi tidak mengubah laju ruang pemeriksaan umum.\n\nManajer klinik menghitung waktu bila satu ruang umum bekerja pada kapasitas penuh dan tidak ada jeda. Pembagian jumlah pasien dengan laju per jam memberikan durasi tahap tersebut.\n\nKapasitas satu ruang dihitung tanpa jeda. Durasi layanan aktual dapat lebih panjang ketika ada pergantian pasien. Waktu antrean dan administrasi tidak termasuk dalam hitungan dasar ini.\n\nWaktu layanan per pasien dapat bervariasi dalam praktik nyata.",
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
        "stimulus": "Klinik menjalankan satu ruang pemeriksaan umum selama tiga jam. Ruang itu mampu melayani 12 pasien per jam, dan waktu perpindahan tidak dimasukkan ke perhitungan.\n\nUntuk memperkirakan berapa orang yang dapat melewati tahap pertama, pengelola mengalikan kapasitas per jam dengan lama operasi. Angka ini adalah batas maksimum teoritis jika layanan terus berjalan penuh.\n\nHasil tersebut adalah batas teoritis maksimum; waktu administrasi atau istirahat akan mengurangi keluaran aktual. Kapasitas layanan aktual dapat dipengaruhi variasi durasi tiap pasien.\n\nPerhitungan kapasitas maksimum mengasumsikan tidak ada jeda antar pasien.",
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
        "stimulus": "Setiap pasien yang memerlukan konsultasi lanjutan harus lebih dahulu menjalani pemeriksaan umum. Ruang umum melayani 12 pasien per jam, sementara ruang lanjutan mampu melayani 8 pasien per jam. Keduanya dapat bekerja bersamaan, tetapi pasien tidak dapat melompati tahap pertama.\n\nKarena aliran pasien menuju ruang kedua bergantung pada keluaran ruang pertama, kapasitas ruang lanjutan saja tidak menggambarkan jumlah pasien yang dapat menyelesaikan seluruh proses.\n\nAlur pasien membuat ruang lanjutan bergantung pada keluaran ruang umum. Kedua kapasitas harus dianalisis sebagai rangkaian. Model antrean harus memasukkan urutan pelayanan, bukan menjumlahkan kapasitas ruang.\n\nModel alur menunjukkan bahwa pasien harus melewati pemeriksaan awal terlebih dahulu.",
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
        "stimulus": "Kota Sagara menanam pohon di koridor jalan yang panas. Programnya tidak berhenti saat bibit masuk ke tanah.\n\nPetugas memilih spesies yang sesuai dengan tanah dan ruang akar.\n\nWarga membantu menyiram serta melaporkan pohon yang rusak.\n\nKarena itu, keberhasilan dinilai dari manfaat ekologis dan pemerataan ruang teduh. Perencana menguji rancangan bersama warga sebelum menentukan jadwal penyiraman dan pemeliharaan. Pengamatan setelah program dimulai membantu memeriksa apakah hasil sesuai sasaran awal. Pengunjung lansia dan anak-anak juga diminta menilai kenyamanan jalur. Hasilnya dibandingkan dengan ukuran tutupan tajuk agar perubahan ruang dapat dirasakan oleh kelompok yang berbeda.\n\nPemerintah mencatat kondisi awal tiap lokasi sebelum pekerjaan dimulai. Catatan itu mencakup jenis permukaan, akses warga, dan kelompok yang paling sering terpapar panas.",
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
        "stimulus": "Di kecamatan padat, pohon baru kerap mati karena tanah tertutup beton dan akar tidak memperoleh ruang.\n\nPemerintah mengubah jenis tanaman dan menambah jadwal perawatan.\n\nBibit yang ditanam hanya menunjukkan kegiatan awal, bukan manfaat yang bertahan.\n\nPohon hidup dan tumbuh memberi naungan yang dapat dirasakan warga. Catatan perawatan memisahkan bibit yang ditanam dari pohon yang benar-benar bertahan. Pengelola mencatat penyiraman, pertumbuhan, dan kematian pohon secara berkala. Petugas menyimpan catatan perawatan per pohon. Ketika tanaman mati, penyebabnya diperiksa sebelum pengadaan bibit baru dilakukan.\n\nPengukuran berulang membantu membedakan perubahan akibat cuaca harian dari dampak yang bertahan setelah ruang hijau tumbuh.",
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
        "stimulus": "Pengukuran suhu di Kota Lembayung menunjukkan perbedaan antarkawasan.\n\nLingkungan dengan parkir luas dan sedikit pohon lebih panas saat siang.\n\nTajuk pohon memutus sebagian paparan matahari, sementara beton menyimpan panas.\n\nPemetaan membantu pemerintah memilih lokasi yang perlu diperbaiki lebih dulu. Pengukuran dilakukan pada jam yang sama supaya perbandingan suhu antarlokasi lebih adil. Warga juga melaporkan suhu pada waktu dan lokasi yang sama. Pengukuran suhu permukaan tidak menggantikan suhu yang dirasakan pejalan kaki. Tim mencatat waktu, naungan, dan kondisi angin.\n\nWarga meminta agar laporan menyebut siapa yang memperoleh manfaat dan siapa yang menanggung gangguan selama pembangunan.",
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
        "stimulus": "Pemerintah menggabungkan peta kanopi, suhu permukaan, kepadatan penduduk, dan kerentanan sosial.\n\nKawasan dengan paparan panas tinggi dan banyak warga rentan memperoleh perhatian lebih.\n\nAngka tersebut membantu memperkirakan kebutuhan, bukan menggantikan dialog.\n\nPrioritas diarahkan kepada kelompok dan wilayah yang paling membutuhkan perlindungan. Data demografi dibaca bersama tingkat paparan panas, bukan sebagai angka yang berdiri sendiri. Peta diperiksa kembali setelah data sosial dan suhu digabungkan. Kecamatan yang dipilih sebagai prioritas memperoleh pemeriksaan akses taman dan layanan kesehatan secara bersamaan.\n\nTim lapangan menggabungkan angka pengukuran dengan pengalaman warga, tetapi tetap menjelaskan batas dari masing-masing jenis bukti.",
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
        "stimulus": "Warga kampung mengenali titik genangan dan kabel bawah tanah yang tidak muncul pada peta kota.\n\nAhli tanaman menilai jenis tanah dan kebutuhan air sebelum menentukan spesies.\n\nPengalaman setempat dan kajian teknis menjawab pertanyaan yang berbeda.\n\nKetika keduanya digabungkan, keputusan penanaman lebih sesuai kondisi lapangan. Warga dapat menunjukkan perubahan musiman yang tidak tertangkap dalam satu kali survei. Perwakilan warga ikut menentukan lokasi yang akan diamati. Warga memberi tahu lokasi yang aman untuk akar dan tempat yang harus tetap dapat dilalui kendaraan darurat.\n\nKeputusan lokasi ditinjau kembali ketika peta baru menunjukkan wilayah padat yang sebelumnya luput dari survei.",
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
        "stimulus": "Setelah taman kota dibangun, kafe dan hunian baru menarik lebih banyak pengunjung.\n\nNilai sewa meningkat dan sejumlah keluarga lama pindah karena tidak mampu membayar.\n\nPerbaikan lingkungan memberi manfaat, tetapi kenaikan biaya dapat mengusir warga yang tinggal di sana.\n\nPeneliti menyebut risiko perpindahan akibat penghijauan itu sebagai gentrifikasi hijau. Perlindungan hunian dibahas bersamaan dengan perbaikan lingkungan agar manfaat tidak memicu pemindahan. Kebijakan perumahan menjadi pelengkap bagi program lingkungan. Pemerintah memeriksa perubahan sewa sebelum dan sesudah taman dibuka, lalu merancang perlindungan bagi penyewa lama.\n\nPerubahan harga sewa dipantau bersama akses taman agar keberhasilan lingkungan tidak menutupi tekanan terhadap penghuni lama.",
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
        "stimulus": "Penulis mendukung penanaman pohon, tetapi mengingatkan bahwa bibit perlu dirawat dan manfaatnya harus dibagi adil.\n\nIa membahas penurunan suhu, akses taman, kenaikan sewa, dan keterlibatan warga.\n\nTeks tidak menolak proyek penghijauan maupun memujinya tanpa syarat.\n\nNada dukungannya disertai perhatian terhadap dampak sosial. Penulis menimbang bukti manfaat dan dampak samping sebelum menyampaikan rekomendasi. Kesimpulan dibatasi oleh data yang berhasil dikumpulkan. Argumen penulis disertai contoh kebijakan dan keterbatasan data, sehingga dukungannya tidak bersifat mutlak.\n\nPerawatan setelah penanaman menjadi bagian dari anggaran tahunan, bukan kegiatan tambahan yang hanya dilakukan saat bibit mulai layu.",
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
        "stimulus": "Kota Meranti menanam 2.000 bibit dalam satu tahun, tetapi belum mengetahui berapa yang bertahan.\n\nTim survei memeriksa lokasi yang sama setelah satu dan tiga tahun.\n\nMereka mencatat pohon hidup, pertumbuhan tajuk, serta kebutuhan perawatan.\n\nTingkat keberlangsungan dari waktu ke waktu memberi bukti langsung tentang keberlanjutan program. Pohon yang bertahan tetap memerlukan evaluasi tajuk dan kebutuhan air. Catatan tahunan membantu membedakan pohon baru dari tajuk yang telah matang. Penilai membandingkan jumlah pohon yang bertahan dengan biaya perawatan dan ketersediaan air.\n\nJumlah bibit yang dibeli tidak menjelaskan apakah pohon bertahan, tumbuh cukup besar, atau memberi naungan kepada pejalan kaki.",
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
        "stimulus": "Laporan pemerintah menggabungkan suhu, jumlah penduduk, dan luas ruang hijau menjadi satu nilai kawasan.\n\nNilai gabungan memudahkan perbandingan, tetapi dapat menyembunyikan variasi antarjalan.\n\nWarga diminta memeriksa hasil peta karena gang kecil mungkin tidak tercatat.\n\nDalam konteks itu, “agregat” berarti data yang dirangkum dari beberapa unsur. Peta agregat merangkum data tetapi tidak menggantikan pemeriksaan jalan demi jalan. Pembaca melihat bahwa ringkasan tidak menunjukkan rincian tiap jalan. Angka agregat dapat menyembunyikan perbedaan kondisi antara jalan utama dan gang permukiman.\n\nLaporan memisahkan data yang benar-benar diukur dari perkiraan yang dipakai untuk menyusun rencana kerja.",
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
        "stimulus": "Peta kota menandai kawasan yang kekurangan pohon, tetapi satu gang sempit tidak terlihat karena ukurannya kecil.\n\nWarga menunjukkan lokasi yang sering tergenang dan tempat kabel bawah tanah berada.\n\nInformasi itu membantu petugas menghindari kerusakan utilitas.\n\nPengalaman warga melengkapi peta dan kajian teknis. Laporan warga diverifikasi bersama petugas sebelum diubah menjadi prioritas anggaran. Temuan diuji kembali melalui kunjungan dan percakapan lapangan. Warga membantu memeriksa data administratif yang kedaluwarsa sebelum lokasi dimasukkan dalam rencana.\n\nJarak pada peta tidak selalu sama dengan kemudahan berjalan, terutama ketika trotoar terputus atau harus menyeberangi jalan ramai.",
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
        "stimulus": "Program penghijauan dihitung dari banyaknya bibit yang dibagikan.\n\nNamun, anggaran perawatan belum disediakan untuk tahun berikutnya.\n\nTanaman yang tidak disiram dapat mati sebelum memberi keteduhan.\n\nJika hanya mengejar angka bibit, pemeliharaan dan mutu pertumbuhan mudah diabaikan. Perawatan jangka panjang perlu memiliki anggaran dan penanggung jawab yang jelas. Sumber daya perawatan dialokasikan setelah lokasi prioritas ditetapkan. Anggaran pemeliharaan disusun untuk beberapa tahun, bukan hanya untuk upacara penanaman.\n\nPencatatan pengadaan, tenaga perawat, dan pohon hidup memungkinkan warga menilai hasil program dari tahun ke tahun.",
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
        "stimulus": "Laporan awal membahas ketimpangan panas dan akses taman di beberapa kelurahan.\n\nBagian berikutnya menunjukkan bahwa taman baru dapat menaikkan nilai sewa.\n\nRisiko itu menambah dimensi sosial pada persoalan ruang hijau.\n\nParagraf tentang sewa memperluas pembahasan dari manfaat lingkungan menuju kemungkinan perpindahan warga. Perubahan biaya hidup dapat berlangsung bersamaan dengan peningkatan fasilitas lingkungan. Kebijakan perlu mencegah penghuni lama kehilangan tempat tinggal. Dampak sosial dipantau bersama kualitas lingkungan agar perbaikan tidak memindahkan beban ke kelompok rentan.\n\nKesimpulan perlu mempertimbangkan musim pengukuran karena suhu dan kebutuhan air berubah sepanjang tahun.",
        "q": "Hubungan bagian tentang kenaikan biaya sewa dengan pembahasan sebelumnya adalah …",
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
        "stimulus": "Peta tutupan pohon berguna untuk mengenali kawasan yang minim naungan.\n\nMeski demikian, beberapa alamat tidak tercatat dan skala peta terlalu lebar untuk menunjukkan gang kecil.\n\nWarga diminta memeriksa lokasi prioritas secara langsung.\n\nUngkapan “meski demikian” membatasi klaim sebelumnya dengan menunjukkan pertentangan atau pengecualian. Kalimat pembatas itu mencegah peta diperlakukan sebagai gambaran lengkap. Pengecualian lokal dapat mengubah prioritas yang dibuat dari data kota. Peta membantu menentukan pola umum, sementara kunjungan langsung menguji kondisi setiap lokasi.\n\nWawancara dilakukan pada waktu berbeda supaya pengalaman pekerja luar ruang dan penghuni rumah tidak terwakili oleh satu kelompok saja.",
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
        "stimulus": "Sebuah koridor hijau mengurangi panas dan memberi ruang berkumpul.\n\nKeberhasilan juga bergantung pada siapa yang dapat menikmati manfaat dan apakah warga lama tetap tinggal.\n\nPohon harus sesuai lokasi serta dipelihara.\n\nSimpulan yang utuh menggabungkan dampak ekologis dengan pemerataan manfaat. Kebijakan akhir menyeimbangkan tujuan lingkungan, akses, dan dampak sosial. Penilaian menggabungkan hasil ekologi dengan akses masyarakat. Pohon dan jalur teduh dipilih berdasarkan hubungan antara suhu, akses berjalan kaki, dan kebutuhan warga.\n\nKawasan dengan tutupan rendah diprioritaskan, lalu daftar lokasi diperiksa bersama warga sebelum anggaran ditetapkan.",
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
        "stimulus": "Pemerintah mengukur akses taman menggunakan jarak berjalan kaki dari rumah.\n\nPetugas juga memeriksa apakah jalur aman dan taman dapat digunakan oleh kelompok berbeda.\n\nJumlah pohon tidak selalu menunjukkan bahwa warga dapat menikmati ruang hijau.\n\nJarak tempuh nyata menuju ruang yang layak menjadi bukti akses yang lebih langsung. Akses diukur dengan rute yang benar-benar dapat ditempuh warga. Jalur pedestrian dan keselamatan digunakan untuk menguji ukuran akses. Pengukuran akses mencakup keamanan jalan, waktu berjalan, dan kenyamanan ruang tujuan.\n\nAkses taman dihitung melalui rute yang benar-benar dapat ditempuh, bukan hanya lingkaran jarak lurus pada peta.",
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
        "stimulus": "Kota menerbitkan laporan pohon hidup, tutupan tajuk, dan biaya perawatan setiap tahun.\n\nData disajikan dalam istilah yang dapat dipahami warga.\n\nOrganisasi masyarakat membandingkan janji program dengan hasil lapangan.\n\nIndikator yang terbuka mendukung transparansi dan evaluasi publik. Laporan terbuka memungkinkan kelompok masyarakat menilai capaian pemerintah. Data terbuka memudahkan masyarakat membandingkan klaim dengan capaian. Laporan publik dilengkapi metode pengumpulan data agar indikator dapat diperiksa secara kritis.\n\nPemerintah menerbitkan indikator dan metode pengumpulan data agar masyarakat dapat memeriksa dasar klaim keberhasilan.",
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
        "stimulus": "Di kawasan padat, pepohonan menahan panas dan menyediakan ruang bertemu.\n\nNamun, jika biaya sewa naik tanpa perlindungan, penghuni lama dapat kehilangan akses terhadap lingkungan yang diperbaiki.\n\nProgram memerlukan perawatan dan pengambilan keputusan yang terbuka.\n\nGagasan akhirnya menempatkan koridor hijau sebagai infrastruktur sosial-ekologis yang membutuhkan tata kelola. Tata kelola menghubungkan keputusan penanaman dengan keterlibatan dan pertanggungjawaban publik. Keputusan ruang hijau membutuhkan pembagian peran antarinstansi. Instansi lingkungan, perumahan, dan transportasi menyepakati tanggung jawab dalam rencana yang sama.\n\nPemilihan spesies mempertimbangkan lebar trotoar, jaringan bawah tanah, ketersediaan air, serta kebutuhan perawatan jangka panjang.",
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
        "stimulus": "Peta pemerintah menunjukkan tutupan pohon rendah di sebuah permukiman.\n\nDalam diskusi, warga menyebut gang yang tidak tercatat serta halaman yang tergenang.\n\nJika pemerintah hanya mengandalkan peta, kebutuhan kecil tetapi penting tidak terlihat.\n\nDialog lapangan mencegah kebutuhan lokal yang hilang dari data terlewat. Pemeriksaan lapangan memberi suara kepada warga yang tidak terwakili dalam pangkalan data. Masukan lokal dicatat dalam rencana tindak lanjut. Forum lingkungan menjadi tempat warga menyampaikan koreksi dan menerima penjelasan keputusan.\n\nSatu lokasi yang tampak hijau dari citra udara belum tentu menyediakan ruang teduh yang aman dan terbuka bagi warga.",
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
        "stimulus": "Daun pada pohon jalan membentuk lapisan di atas trotoar.\n\nLapisan itu memberi bayangan dan mengurangi paparan matahari langsung.\n\nAhli kota mengukur luas tutupan daun dari citra udara.\n\nDalam pembahasan vegetasi, “kanopi” merujuk pada tajuk atau lapisan daun pohon. Tajuk yang rapat dapat memberi naungan, tetapi ukuran kanopi perlu dikaitkan dengan akses warga. Ukuran tajuk membantu menjelaskan manfaat naungan. Penutup daun memengaruhi bayangan, tetapi akses ruang juga bergantung pada jalur dan jam penggunaan.\n\nPengamatan tajuk dilakukan setelah beberapa musim, sebab pohon muda belum memberi manfaat yang sama dengan pohon dewasa.",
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
        "stimulus": "Penulis menyebut koridor hijau bukan sekadar proyek estetika.\n\nIa menilai bahwa keberhasilan harus mencakup siapa yang menerima manfaat dan siapa yang menanggung biaya.\n\nPernyataan itu bukan angka hasil pengukuran, melainkan penilaian tentang arti kebijakan.\n\nKalimat tersebut merupakan opini evaluatif penulis. Pernyataan itu menilai prioritas kebijakan, bukan melaporkan hasil pengukuran. Penilaian tersebut mencerminkan sudut pandang penulis. Pernyataan evaluatif tersebut merangkum posisi penulis setelah bukti dan risiko dibahas.\n\nRencana yang baik juga menjelaskan mekanisme pengaduan ketika pembangunan mengganggu akses rumah atau tempat usaha.",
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
        "stimulus": "Setelah tiga tahun, banyak pohon di kawasan pesisir mati meski penyiraman rutin dilakukan.\n\nPetugas mendapati spesies yang dipilih tidak tahan terhadap tanah asin dan angin kencang.\n\nTim memeriksa ulang ruang akar, ketersediaan air, dan teknik perawatan.\n\nLangkah paling masuk akal ialah mengevaluasi spesies, lokasi, perawatan, serta pasokan air. Spesies dan lokasi yang salah dapat menyebabkan biaya perawatan berulang tanpa manfaat naungan. Kesesuaian tanaman dinilai sebelum penanaman ulang dilakukan. Penanaman ulang mempertimbangkan kesesuaian spesies, kondisi tanah, serta jadwal penyiraman yang realistis.\n\nHasil evaluasi dibandingkan dengan kondisi awal dan kawasan sejenis sebelum pengelola menyatakan bahwa program menjadi penyebab perubahan.",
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
        "stimulus": "Warga di kawasan industri memiliki akses taman lebih rendah daripada warga pusat kota.\n\nPermukaan keras dan bangunan rapat membuat suhu siang lebih tinggi.\n\nData ini menunjukkan bahwa paparan panas tidak terbagi rata.\n\nParagraf kedua memperkenalkan persoalan ketimpangan panas dan akses ruang hijau. Paragraf tersebut menggeser perhatian dari pohon ke siapa yang terpapar panas. Letak paragraf itu menggeser pembahasan dari kondisi fisik ke kelompok terdampak. Data ketimpangan digunakan untuk mengarahkan perlindungan, bukan hanya untuk membuat peta.\n\nPenduduk yang tinggal dekat taman dilibatkan dalam pemantauan agar perubahan pemakaian ruang tidak hanya dinilai dari jumlah pengunjung.",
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
        "stimulus": "Program membagikan bibit kepada setiap kelurahan, tetapi beberapa bibit tidak bertahan.\n\nPeneliti menyebut pohon yang hidup dan tumbuh sebagai hasil yang “berarti” bagi warga.\n\nKata itu merujuk pada manfaat yang dapat dirasakan, bukan sekadar angka penanaman.\n\nPerawatan menjadi bagian dari manfaat yang signifikan. Penulis memakai istilah itu untuk menekankan hasil yang dirasakan, bukan aktivitas administratif. Kata tersebut menandai manfaat yang signifikan dalam konteks bacaan. Kata “berarti” dibaca menurut akibat yang dapat dirasakan, bukan sebagai ukuran jumlah bibit.\n\nBibit pengganti disediakan untuk lokasi yang gagal tumbuh, tetapi penyebab kematian tetap dicatat agar kesalahan tidak berulang.",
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
        "stimulus": "Pemerintah membeli bibit, menyiapkan petugas, lalu menanam pohon di tepi jalan.\n\nJumlah bibit dan kegiatan penanaman adalah masukan program.\n\nSetelah beberapa tahun, pohon yang bertahan memberi naungan dan memperluas kanopi.\n\nPohon yang hidup dan manfaat yang muncul merupakan hasil atau outcome program. Angka pembelian dan kondisi setelah beberapa tahun menjawab tahap program yang berbeda. Input dan hasil dibedakan saat laporan kinerja disusun. Hasil program dinilai setelah beberapa tahun, sedangkan input dicatat saat pelaksanaan.\n\nPemeriksaan akar dan saluran utilitas dilakukan sebelum menggali, sehingga penambahan pohon tidak memindahkan risiko kepada layanan lain.",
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
        "stimulus": "Pemerintah kota menyusun panduan tentang penentuan lokasi pohon, perawatan, akses taman, dan kenaikan sewa.\n\nPanduan itu ditujukan bagi petugas perencana, pengelola kota, organisasi warga, dan pembaca yang mengikuti kebijakan lingkungan.\n\nBahasanya menjelaskan data dan tanggung jawab lintas pihak.\n\nPembaca sasaran paling mungkin ialah pengelola kota, perencana, dan masyarakat yang tertarik pada ruang hijau. Panduan ini ditujukan pada pelaksana keputusan dan pihak yang terdampak oleh kebijakan. Pembaca yang berkepentingan mencakup pihak pelaksana dan warga terdampak. Panduan membantu pembuat kebijakan dan kelompok warga memahami pilihan serta konsekuensinya.\n\nPanduan membedakan indikator proses, seperti jumlah bibit, dari hasil, seperti keteduhan dan keselamatan berjalan.",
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
        "stimulus": "Di daerah kering, bibit yang membutuhkan banyak air mati sebelum musim hujan berikutnya.\n\nSpesies lokal lebih mampu bertahan pada pola cuaca dan jenis tanah setempat.\n\nPemilihan tanaman juga mempertimbangkan ruang akar serta jaringan utilitas.\n\nKesesuaian spesies dengan kondisi lokal meningkatkan peluang tumbuh dan bertahan. Akar, kebutuhan air, serta ketahanan musim menjadi pertimbangan sebelum spesies dipilih. Kondisi mikroklimat lokal menentukan keberhasilan penanaman. Spesies yang tahan terhadap musim kering mengurangi kebutuhan penggantian dan pemakaian air.\n\nJenis pohon dipilih menurut daya tahan setempat; spesies yang memerlukan air berlebih dapat gagal meskipun jumlah bibitnya banyak.",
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
        "stimulus": "Setelah taman dibuka, harga sewa rumah di sekitarnya berubah.\n\nPeneliti mencatat keluarga yang pindah dan membandingkannya dengan kondisi sebelum proyek.\n\nJumlah pohon saja tidak menunjukkan apakah penghuni lama masih dapat tinggal.\n\nPerubahan biaya sewa dan perpindahan penduduk dari waktu ke waktu membantu menguji risiko gentrifikasi hijau. Survei perlu membandingkan perubahan sebelum dan sesudah taman dibangun. Data tempat tinggal dilindungi dan dibandingkan secara agregat. Kenaikan sewa dan perpindahan penduduk dipetakan per periode supaya perubahan dapat dibandingkan.\n\nPeneliti membandingkan lingkungan yang berubah dengan lingkungan pembanding sambil mencatat kebijakan lain yang berlangsung bersamaan.",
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
        "stimulus": "Penulis menggabungkan data suhu, pengalaman warga, dan risiko kenaikan sewa.\n\nIa tidak memakai ejekan atau kisah pribadi, tetapi juga tidak menyatakan proyek selalu berhasil.\n\nArgumen dibangun dengan bukti dan catatan kehati-hatian.\n\nNada bacaan bersifat analitis dan argumentatif. Pilihan kata dan bukti memperlihatkan sikap yang berhati-hati namun tetap mendorong tindakan. Penulis menyatakan posisi dengan bukti dan batasan yang terukur. Penulis mengakui manfaat penanaman sekaligus risiko sosial yang belum selesai ditangani.\n\nPartisipasi warga mencakup penentuan lokasi, perawatan, dan evaluasi, bukan hanya konsultasi setelah desain selesai.",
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
        "stimulus": "Di banyak kelurahan, warga meminta pohon yang sesuai iklim, dirawat, dan tidak mendorong biaya hidup naik.\n\nPemerintah menggunakan peta, mendengar pengalaman warga, dan menyediakan perlindungan bagi penghuni rentan.\n\nEvaluasi memeriksa pohon hidup, naungan, akses, serta perubahan sewa.\n\nRingkasnya, penghijauan efektif bila berbasis bukti, dirawat, melibatkan warga, dan melindungi kelompok rentan. Ringkasan mempertahankan gagasan tentang bukti, perawatan, partisipasi, dan pemerataan. Ringkasan tidak menghilangkan kebutuhan pemeliharaan jangka panjang. Kebijakan memeriksa kondisi awal, pelaksanaan, dan hasil untuk menghindari simpulan berdasarkan satu angka.\n\nPerencanaan memasukkan kebutuhan penyandang disabilitas dan anak-anak ketika menentukan jalur, tempat duduk, serta akses ke ruang teduh.",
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
        "stimulus": "Sebuah kelurahan memiliki tutupan tajuk rendah dan banyak penghuni rentan terhadap panas.\n\nPemerintah meninjau ketersediaan air, lokasi akar, dan jalur pejalan kaki sebelum memprioritaskan penanaman.\n\nPerlindungan terhadap kenaikan biaya sewa disiapkan sejak awal.\n\nKombinasi kondisi tersebut mendukung prioritas penghijauan disertai perlindungan warga. Prioritas mempertimbangkan risiko iklim serta dampaknya terhadap kemampuan warga untuk tetap tinggal. Kawasan diprioritaskan setelah data lingkungan dan kondisi warga ditinjau bersama. Lokasi yang rentan dipilih melalui data suhu dan dialog dengan warga yang tinggal di sana.\n\nPengelola menyampaikan ketidakpastian data secara terbuka supaya pembaca tidak mengira hubungan waktu sebagai bukti sebab-akibat.",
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
        "stimulus": "A coastal city planted trees along roads exposed to strong afternoon sun.\n\nOfficials selected species able to survive salty air and limited soil.\n\nYoung trees were watered during their first dry season.\n\nThe project also mapped streets where shade was scarce.\n\nResidents helped identify places missing from municipal records.\n\nThe city reported survival and canopy growth after several years.\n\nRent changes were monitored near improved public spaces.\n\nThe programme linked environmental care with fair access for residents. Maintenance plans were funded before the first tree entered the ground. Local crews reported which trees needed replacement after the first summer. The city also asked children and older residents whether the new shade made walking safer.\n\nThe baseline survey recorded pavement, access routes, tree cover, and the groups most exposed to afternoon heat.",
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
        "stimulus": "A district distributed thousands of seedlings before the rainy season.\n\nSome were planted in narrow pavement openings with little room for roots.\n\nOthers received no water after the launch event.\n\nMany young trees died before they could provide shade.\n\nThe next plan matched species to soil and available space.\n\nMaintenance teams were assigned for the first three years.\n\nThe city tracked surviving trees, not just seedlings delivered.\n\nPlanting numbers alone therefore overstated the programme's lasting result. The city compared survival across soil conditions and watering schedules. The maintenance schedule was reviewed when rainfall differed from forecasts. Each tree received a maintenance record so failures could be examined before replacement.\n\nRepeated measurements helped planners separate seasonal weather from changes that persisted after the trees matured.",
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
        "stimulus": "A council report separated programme inputs from outcomes.\n\nInputs included seedlings, staff hours, and public funding.\n\nOutcomes included living trees and measurable shade.\n\nThe word “outcome” referred to the result of an action.\n\nResidents used the figures to compare promises with later conditions.\n\nThe report also described gaps in the survey map.\n\nOfficials invited neighbourhood groups to comment on missing streets.\n\nThe final evaluation included both ecological and social measures. The report distinguished completed work from lasting public benefit. Researchers explained how each measure was collected and interpreted. Surface temperature was compared with observations from people using the streets.\n\nResidents asked the council to report who benefited from the project and who experienced disruption during construction.",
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
        "stimulus": "Satellite images showed that paved blocks were hotter than nearby leafy streets.\n\nThe municipality combined heat maps with population data.\n\nYet some addresses were missing from the digital register.\n\nSmall lanes were grouped into broad map units.\n\nResidents pointed out shaded alleys and unrecorded settlements.\n\nThose observations revealed local needs hidden by incomplete records.\n\nOfficials revised the priority map after field visits.\n\nThe updated plan did not treat the first map as complete. Field interviews helped test whether missing addresses changed the priority map. Residents checked the map before officials approved the next planting sites. Priority areas were reviewed alongside access to parks and local health services.\n\nField notes combined measured temperatures with residents’ accounts while keeping the limits of each source visible.",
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
        "stimulus": "A new park improved walking routes and reduced heat in one neighbourhood.\n\nAs the area became more attractive, rents rose quickly.\n\nSeveral long-term tenants moved when leases were renewed.\n\nResearchers called this risk green gentrification.\n\nEnvironmental improvement can contribute to rising costs and displacement.\n\nThe city considered rent protections alongside planting plans.\n\nIt also followed resident turnover over time.\n\nThe evaluation asked who remained able to enjoy the park. Housing data showed whether environmental upgrades remained accessible to existing tenants. Tenant groups discussed protections with the city before construction began. Residents identified locations that could support roots without blocking emergency routes.\n\nOfficials revised the location list after a new map revealed dense blocks missing from the first survey.",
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
        "stimulus": "Residents knew which streets flooded after heavy rain.\n\nEngineers knew where buried pipes restricted root growth.\n\nNeither source of knowledge answered every planning question alone.\n\nThe team compared local reports with technical surveys.\n\nResident knowledge helped interpret conditions on the ground.\n\nTechnical assessments tested whether proposed sites were safe.\n\nTogether, the two forms of evidence improved the planting plan.\n\nThe city kept a public record of decisions and revisions. Technical teams checked local reports instead of dismissing them as anecdotes. The final plan documented both technical findings and community feedback. Rent records were compared over time before the city chose housing protections.\n\nRent changes were monitored alongside park access so environmental gains would not conceal pressure on existing tenants.",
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
        "stimulus": "The report described tree survival, rent changes, and public access.\n\nIt praised improvements where shade increased.\n\nIt also warned that benefits could be unevenly distributed.\n\nThe authors did not claim that every planting effort succeeds.\n\nThey supported action while emphasizing maintenance and safeguards.\n\nTheir discussion used evidence and acknowledged uncertainty.\n\nIt neither celebrated without qualification nor rejected urban greening.\n\nThe tone was analytical and cautionary. The writers stated limits alongside the programme's potential benefits. The authors separated measured results from predictions about future effects. The report supported planting while acknowledging evidence gaps and possible harms.\n\nMaintenance received a recurring budget; it was not treated as an optional task after seedlings began to fail.",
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
        "stimulus": "A planting campaign recorded the number of trees bought in its first month.\n\nTwo years later, inspectors returned to each site.\n\nThey counted surviving trees and measured canopy growth.\n\nMaintenance records explained some differences among locations.\n\nThe long-term data showed whether shade was actually established.\n\nThe city compared survival across species and soil types.\n\nIt revised watering schedules for vulnerable sites.\n\nTree survival and canopy growth over time best indicated sustainability. Long-term canopy measurements were compared with the initial planting target. Canopy measurements were compared with pedestrian shade access. Evaluators considered survival, maintenance costs, and reliable water supplies together.\n\nThe number of purchased seedlings could not show whether trees survived, grew, or shaded people walking along the street.",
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
        "stimulus": "Residents marked streets where afternoon heat made walking difficult.\n\nThey also showed researchers which lanes flooded during storms.\n\nThe planning team asked residents to explain the observations.\n\nEngineers then checked the locations against drainage maps.\n\nIn the sentence “They may know which streets flood,” the pronoun referred to residents.\n\nTheir accounts complemented, rather than replaced, technical evidence.\n\nThe city updated its field notes after each meeting.\n\nLocal participation made the survey more complete. The interview notes identified residents as the people describing local streets. The quote clarified the referent in its surrounding sentences. A citywide average can hide differences between main roads and narrow residential lanes.\n\nThe report separated observed measurements from estimates used to plan future work.",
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
        "stimulus": "A city published a plan for a fair urban forest.\n\nIt discussed shade, tree survival, maintenance, and housing affordability.\n\nThe plan asked whether residents could keep using improved public spaces.\n\nIt treated planting as a long-term responsibility.\n\nOfficials compared outcomes across neighbourhoods.\n\nThey also explained where the evidence remained incomplete.\n\nPublic feedback could change later priorities.\n\n“Planting More, Measuring Better: Fair Urban Forests” captures this combined focus. Its title joins planting activity with measurement and fairness. Readers can judge the argument from the evidence presented across sections. Residents helped update administrative records before sites were selected.\n\nA straight-line distance did not capture a broken pavement, an unsafe crossing, or a locked park entrance.",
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
        "stimulus": "A planning report introduced satellite maps and population data.\n\nIts third paragraph explained how maps identify priority areas.\n\nIt also described missing addresses and coarse spatial units.\n\nThe map could reveal broad patterns across the city.\n\nHowever, local observations were still needed to interpret them.\n\nOfficials compared the map with field reports.\n\nThey published revisions after consultation.\n\nThat paragraph's function was to introduce both the value and limits of mapping. The paragraph warned that broad spatial units may hide local conditions. The paragraph follows a description of the mapping method and its blind spots. The budget included several years of care instead of only the planting event.\n\nProcurement, maintenance staffing, and surviving trees were recorded so residents could compare results across years.",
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
        "stimulus": "A neighbourhood improvement project added trees and a shaded walkway.\n\nResearchers collected rent levels before construction.\n\nThey checked them again each year after the project.\n\nThey also tracked which long-term residents moved away.\n\nLeaf colour and the number of watering cans did not measure displacement.\n\nChanges in rent and resident turnover could show whether housing pressure increased.\n\nThe city used the findings to discuss protections.\n\nThe evidence linked environmental change with residents' ability to remain. Researchers compared rent and household movement before and after construction. Household movement was compared with rental costs over several years. Social effects were monitored alongside environmental changes.\n\nThe season of measurement mattered because temperature and water demand changed throughout the year.",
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
        "stimulus": "The council promised safeguards while improving public space.\n\nIt funded legal advice for tenants and monitored rent increases.\n\nLocal groups could report displacement concerns.\n\nIn this context, “safeguards” means protections against harm.\n\nThe measures were intended to preserve access for current residents.\n\nOfficials reviewed the policy each year.\n\nThey compared outcomes across districts.\n\nThe term did not mean decoration or prediction. The policy was intended to protect residents from displacement. The council budgeted protections before the park opened. Field visits tested patterns suggested by satellite maps.\n\nInterviews took place at different times so outdoor workers and residents were not represented by a single group.",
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
        "stimulus": "One district gained more shade after a tree programme.\n\nAnother district saw rents rise after a new park opened.\n\nThe city therefore reviewed both environmental benefits and housing effects.\n\nPlanting totals could not show who benefited.\n\nResidents asked for transparent indicators.\n\nResearchers tracked tree survival and access to shade.\n\nThe evidence supported assessing who gains from environmental improvements.\n\nThe conclusion followed from the programme's emphasis on fair outcomes. The conclusion asks whether benefits remain available to people who need them. The report asks whether benefits are fairly distributed. Shade routes were selected using heat exposure and residents’ walking needs.\n\nAreas with little canopy were prioritised, then the proposed locations were reviewed with residents before funding was assigned.",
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
        "stimulus": "The city publishes annual indicators about tree planting and survival.\n\nThe report explains that trees provide shade and habitat.\n\nOne sentence in the report states: “The data show that trees survive.”\n\nThe plural noun “data” takes the plural verb “show” in formal usage.\n\nThe subject “trees” also takes the plural verb “survive.”\n\nThe report avoids claiming that every tree survives.\n\nIts figures refer to the measured sample.\n\nThe sentence is grammatically correct. Formal English grammar distinguishes plural “data” from the singular “datum.” The example is presented as a general statement about recorded data. Access measures included safety, walking time, and the quality of the destination.\n\nPark access was measured along routes people could actually use rather than circles drawn from a point on a map.",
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
        "stimulus": "The maintenance team watered each young tree adequately during the dry months.\n\nInspectors recorded the schedule and soil condition.\n\nSome sites still required additional care.\n\nIn this context, “adequately” means sufficiently or properly.\n\nThe report compared actual care with the programme's standard.\n\nIt did not mean care was rare or careless.\n\nThe team revised the schedule where water access was limited.\n\nThe word describes whether the level of care was suitable. The adverb describes whether care met an adequate standard. The maintenance team applied the prescribed standard at each site. The public report described its method so readers could assess the indicators.\n\nThe council published its indicators and methods so readers could inspect the basis of its claims.",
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
        "stimulus": "The heat map is useful for identifying broad patterns across neighbourhoods.\n\nSome addresses, however, are missing from the municipal database.\n\nResidents helped the city locate unrecorded lanes.\n\nThe connector must mark a contrast between usefulness and limitation.\n\nThe map remains a helpful tool, but it may omit local details.\n\nOfficials checked the omissions before setting priorities.\n\nThe revised map included field observations.\n\nThe sentence uses “however” appropriately to introduce the contrast. The connector signals a limitation that follows a useful observation. The sentence contrasts a useful map with information it may omit. Several departments agreed on their responsibilities for the shared programme.\n\nSpecies selection considered pavement width, underground pipes, water availability, and long-term maintenance needs.",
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
        "stimulus": "The municipality publishes the indicators every year.\n\nResidents can download the report and compare results.\n\nThe council uses the information when planning maintenance.\n\nThe original sentence is active: the city performs the action of publishing.\n\nTo make it passive, the indicators become the subject.\n\nThe present simple passive uses “are” plus the past participle “published.”\n\nThe agent may be added with “by the city.”\n\nThus, the indicators are published by the city. The passive construction foregrounds the indicators rather than the publishing agency. The agent is optional when the focus is on the indicators themselves. Community meetings gave residents a way to question decisions and correct local data.\n\nA block that looked green in an aerial image did not necessarily provide safe, public shade at street level.",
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
        "stimulus": "A city programme planted trees, measured shade, and examined rent changes.\n\nOfficials explained why maintenance mattered.\n\nResearchers noted that mapping data could miss small streets.\n\nThe report proposed protections for long-term residents.\n\nIt recommended publishing indicators for public review.\n\nThe authors wanted a broader and fairer way to evaluate urban greening.\n\nThey did not advertise a nursery or oppose parks.\n\nTheir main purpose was to argue for equitable, outcome-based evaluation. The article recommends evaluation based on outcomes and equitable access. The article's recommendations extend beyond counting seedlings. Canopy affects shade, while paths and opening hours affect who can use public space.\n\nCanopy observations continued across several seasons because young trees did not yet provide the benefits of mature ones.",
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
        "stimulus": "Residents can compare the city's promises with published survival rates.\n\nOpen indicators let them question where resources go.\n\nOfficials explain how measurements were collected.\n\nPublic review is possible because the information is accessible.\n\nThe recommendation assumes that people can use public information to support accountability.\n\nIt does not assume that indicators are unchanging or perfect.\n\nThe city responds to questions at annual meetings.\n\nTransparency allows residents to compare commitments with results. Residents can use published measures to question commitments and request explanations. Publishing methods helps residents question and verify reported results. The conclusion reflects the author’s evaluation after discussing evidence and risks.\n\nThe plan included a complaint process for residents whose homes or businesses were affected by construction.",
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
        "stimulus": "Panitia kegiatan dua hari memperkirakan 420 peserta hadir pada hari pertama dan 560 pada hari kedua. Setiap peserta mendapat 0,75 liter air setiap hari. Titik pengisian ulang berjarak jauh, sehingga jumlah yang dibawa harus cukup dan tidak dibulatkan turun.\n\nKoordinator menghitung jumlah orang-hari lebih dahulu, lalu mengalikan dengan jatah per orang per hari. Pada tahap ini, petugas belum dimasukkan ke kebutuhan peserta.\n\nPanitia memisahkan kebutuhan setiap hari agar hari dengan jumlah peserta berbeda tidak dihitung seolah-olah sama.\n\nJumlah orang-hari adalah gabungan seluruh peserta yang hadir pada dua tanggal itu. Panitia juga memeriksa apakah setiap titik kegiatan memiliki akses air bersih. Perkiraan berdasarkan jumlah peserta membantu mencegah kekurangan selama acara. Air dibagi merata pada dua hari meskipun jumlah peserta berbeda. Pengawas mencatat sisa untuk memperbaiki perkiraan.\n\nPanitia memeriksa konsumsi nyata setelah hari pertama untuk memperbarui cadangan hari berikutnya.",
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
        "stimulus": "Dua belas petugas juga bekerja sepanjang dua hari dan menerima jatah air 0,75 liter per orang per hari. Kebutuhan peserta sudah dihitung terpisah sebanyak 735 liter.\n\nPanitia menggabungkan konsumsi petugas dengan kebutuhan peserta sebelum menambahkan cadangan. Menghitung petugas hanya sekali akan mengabaikan satu hari kerja mereka.\n\nJatah petugas berlaku pada kedua hari kerja.\n\nPengelola memasukkan konsumsi petugas setelah kebutuhan peserta diketahui. Kebutuhan petugas ditambahkan untuk seluruh hari, meskipun jumlah peserta harian berubah. Setiap orang-hari dihitung satu kali. Panitia menyiapkan wadah terpisah untuk petugas agar jatah peserta tidak terpakai lebih dulu.\n\nDistribusi air dibuat merata agar peserta pada hari kedua tetap mendapat jatah.",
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
        "stimulus": "Kebutuhan dasar seluruh peserta dan petugas untuk acara dua hari adalah 753 liter. Karena lokasi jauh dari sumber air, panitia menambahkan cadangan sebesar 5% dari kebutuhan dasar.\n\nCadangan dihitung setelah kebutuhan dasar lengkap diperoleh, bukan hanya dari kebutuhan peserta. Nilai perencanaan dapat berupa pecahan liter sebelum pemilihan wadah dilakukan.\n\nCadangan melindungi kegiatan ketika konsumsi sedikit lebih tinggi dari perkiraan.\n\nPanitia menyimpan angka pecahan sampai langkah pembelian wadah. Persentase cadangan menjaga pasokan ketika konsumsi aktual menyimpang dari rencana. Persediaan ekstra harus tetap dapat diangkut. Persediaan tambahan dibawa sebagai perlindungan, bukan sasaran konsumsi.\n\nCadangan dihitung dari seluruh kebutuhan dasar dan dicatat secara terpisah.",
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
        "stimulus": "Air dibeli dalam jeriken berkapasitas 19 liter. Kebutuhan perencanaan kegiatan mencapai 790,65 liter setelah cadangan ditambahkan. Jeriken tidak dapat dibeli sebagai pecahan dan panitia tidak boleh kekurangan air.\n\nJumlah wadah harus dibulatkan ke bilangan utuh berikutnya. Pembulatan ke bawah akan meninggalkan sebagian kebutuhan tanpa pasokan.\n\nJeriken harus utuh dan setiap wadah membawa volume yang sama.\n\nMembeli satu wadah lebih sedikit berarti persediaan jatuh di bawah kebutuhan. Kendaraan memiliki batas ruang dan berat. Jumlah jeriken dipilih setelah volume minimum ditentukan. Kendaraan mengangkut jeriken dalam susunan aman dengan pengikat yang sesuai.\n\nKendaraan mengangkut wadah sesuai batas muatan dan ruang penyimpanan.",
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
        "stimulus": "Kebun warga berbentuk persegi panjang dengan keliling 84 meter. Panjangnya enam meter lebih besar daripada lebarnya. Pengurus menandai kedua dimensi dari hasil pengukuran batas lahan.\n\nMisalkan lebar dinyatakan dengan w dan panjang dengan w+6. Keliling persegi panjang adalah dua kali jumlah panjang dan lebar, sehingga persamaan tersebut dapat dipakai untuk mencari w.\n\nKeliling membatasi jumlah seluruh sisi, bukan selisih kedua sisi.\n\nHubungan panjang dan lebar dinyatakan sebelum persamaan diselesaikan. Pengukuran sisi diulang untuk memastikan selisih enam meter tetap berlaku. Kesalahan ukur dapat mengubah seluruh pembagian lahan. Persamaan keliling digunakan untuk memperoleh sisi sebelum menghitung luas.\n\nLebar dan panjang diuji kembali setelah patok lahan dipasang.",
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
        "stimulus": "Pengurus kebun mencatat ukuran lahan sebagai persegi panjang. Lebarnya 18 meter dan panjangnya enam meter lebih besar. Sebelum membagi lahan menjadi rumah bibit serta petak sayur, mereka menghitung luas keseluruhan.\n\nLuas menjadi dasar pembagian penggunaan lahan. Jalur kerja dan rumah bibit baru dikurangkan setelah luas awal diketahui.\n\nPengurus belum memasukkan jalur dan rumah bibit ke luas awal.\n\nNilai ini menggambarkan seluruh bidang sebelum pembagian fungsi. Perhitungan luas memakai dimensi dalam meter sehingga hasilnya meter persegi. Satuan harus konsisten. Satuan luas membantu pengurus membandingkan pembagian lahan secara proporsional.\n\nLuas total menjadi dasar pembagian sebelum fungsi setiap bagian ditentukan.",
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
        "stimulus": "Seperempat lahan kebun dialokasikan untuk rumah bibit. Luas seluruh lahan 432 meter persegi. Pengurus ingin memastikan rumah bibit tidak mengambil lebih dari bagian yang disepakati warga.\n\nBagian seperempat diperoleh dengan membagi luas keseluruhan menjadi empat bagian sama besar. Sisa lahan digunakan untuk petak sayur dan jalur perawatan.\n\nPengurus menandai batas rumah bibit agar tidak tertukar dengan petak sayur.\n\nBagian seperempat tidak berarti mengurangi luas dengan 25 meter persegi. Area rumah bibit dipisahkan agar bibit tidak mengganggu jalur pemeliharaan. Pembagian fungsi lahan disepakati warga. Rumah bibit menjadi bagian tetap dari rancangan, bukan ruang yang dapat dipakai untuk sayuran.\n\nRumah bibit membutuhkan akses air dan jalur pemeriksaan tersendiri.",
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
        "stimulus": "Kebun warga merancang 17 petak sayur. Setiap petak memerlukan 18 meter selang tetes. Selang dijual dalam gulungan sepanjang 25 meter, dan sisa potongan tidak dapat disambungkan kembali ke gulungan baru.\n\nPengurus menjumlahkan kebutuhan semua petak lalu membaginya dengan panjang per gulungan. Bila hasilnya bukan bilangan bulat, pembelian harus dibulatkan ke atas agar semua petak memperoleh selang.\n\nGulungan sisa tidak dapat disambung, sehingga panjang yang kurang harus dipenuhi oleh gulungan baru.\n\nTaksiran jumlah gulungan tidak boleh dibulatkan ke bawah. Panjang potongan ditentukan setelah petak ditata. Pembelian gulungan memperhitungkan sisa yang tidak dapat dipakai kembali. Sisa selang yang terlalu pendek dicatat sebagai limbah pemotongan.\n\nPembelian selang mempertimbangkan potongan yang hilang saat penyambungan.",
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
        "stimulus": "Layanan antar harus mengirim 91 paket sebelum pukul empat sore. Sepeda listrik dapat membawa maksimal 18 paket per perjalanan. Setiap perjalanan dihitung penuh dalam kapasitas meskipun paket terakhir tidak mengisi seluruh ruang angkut.\n\nKoordinator menentukan jumlah perjalanan minimum dengan membagi jumlah paket oleh kapasitas sepeda. Sisa paket tetap memerlukan satu perjalanan tambahan.\n\nPerjalanan terakhir mungkin tidak penuh, tetapi tetap diperlukan untuk sisa paket.\n\nJumlah perjalanan adalah bilangan bulat karena satu perjalanan tidak dapat dibagi. Sisa muatan dijadwalkan pada perjalanan terakhir. Tenggat tetap diuji terhadap jumlah kendaraan yang tersedia. Pengelola membagi pengiriman ke beberapa kendaraan jika jadwal armada memungkinkan.\n\nPaket yang belum terangkut pada perjalanan penuh masuk ke jadwal berikutnya.",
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
        "stimulus": "Satu kendaraan kecil memiliki biaya tetap Rp45.000 per perjalanan serta biaya operasional Rp500 untuk setiap paket. Pada perjalanan yang dibahas, kendaraan membawa tepat 35 paket, sesuai kapasitas maksimumnya.\n\nBiaya total perjalanan terdiri atas biaya tetap kendaraan ditambah biaya variabel sesuai jumlah paket. Pengelola membedakan biaya itu dari biaya perjalanan sepeda listrik.\n\nBiaya tetap dibayar walau muatan tidak penuh.\n\nBiaya per paket ditambahkan setelah biaya perjalanan tetap dihitung. Biaya perjalanan dibayar satu kali untuk satu perjalanan. Jumlah paket menentukan komponen biaya variabel. Tarif tetap dan tarif per paket dicatat terpisah dalam pembukuan.\n\nPembukuan membedakan tarif per perjalanan dari biaya berdasarkan jumlah paket.",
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
        "stimulus": "Sepeda listrik membawa kapasitas penuh 18 paket. Biaya tetap satu perjalanan Rp24.000, sedangkan energi membutuhkan Rp1.000 per paket. Manajer ingin membandingkan biaya rata-rata untuk setiap paket ketika kendaraan penuh.\n\nBiaya perjalanan penuh diperoleh dengan menambahkan biaya tetap dan biaya energi seluruh paket. Nilai tersebut kemudian dibagi 18 untuk mendapatkan biaya per paket.\n\nBiaya rata-rata berubah ketika kendaraan berangkat dengan muatan berbeda.\n\nPengelola menggunakan kapasitas penuh pada perbandingan ini agar ukuran per paket konsisten. Perbandingan per paket membantu menilai skala, tetapi tidak menjamin total biaya terkecil untuk seluruh jadwal. Biaya rata-rata tidak menunjukkan apakah seluruh paket selesai tepat waktu.\n\nPengiriman tepat waktu menjadi syarat selain biaya rendah.",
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
        "stimulus": "Armada terdiri atas dua sepeda listrik dan satu kendaraan kecil. Sepeda mengangkut paling banyak 18 paket dalam 50 menit, sedangkan kendaraan kecil mengangkut 35 paket dalam 80 menit. Sebanyak 91 paket harus tiba sebelum tenggat.\n\nPerencanaan tidak cukup membandingkan biaya per paket. Kapasitas tiap perjalanan, jumlah kendaraan, perjalanan yang dapat berjalan paralel, dan waktu selesai perlu dipertimbangkan bersama.\n\nKecepatan satu unit kendaraan tidak menjamin semua paket tiba sebelum tenggat.\n\nRencana harus mencakup jumlah armada dan kemungkinan perjalanan paralel. Koordinator harus memeriksa apakah perjalanan pulang dan bongkar muat termasuk dalam tenggat. Kapasitas nominal saja tidak cukup. Tenggat kedatangan berlaku untuk seluruh pesanan, termasuk perjalanan terakhir.\n\nKoordinator memeriksa ketersediaan armada untuk setiap gelombang keberangkatan.",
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
        "stimulus": "Pusat belajar memiliki enam ruang yang masing-masing dapat menampung 20 siswa setelah aturan jarak diterapkan. Kapasitas furnitur awalnya 24 orang per ruang, tetapi batas operasional menurunkan angka efektif.\n\nPengelola menghitung kapasitas satu sesi menggunakan kapasitas efektif, bukan jumlah kursi sebelum penyesuaian. Ruang dapat digunakan kembali pada sesi lain.\n\nAturan keselamatan mengurangi kapasitas furnitur yang tertulis pada spesifikasi awal.\n\nBatas efektif dipakai untuk mencegah kepadatan berlebih. Kapasitas efektif berlaku untuk setiap sesi. Pemakaian ulang ruang pada sesi berbeda tidak menambah tempat pada sesi yang sama. Penggunaan ruang bergantian dapat menambah kapasitas harian tanpa menambah ruang fisik.\n\nKapasitas efektif diterapkan untuk setiap ruang yang dibuka pada satu sesi.",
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
        "stimulus": "Sebanyak 103 siswa mendaftar. Enam ruang tersedia dan masing-masing menampung 20 siswa secara efektif. Pertanyaan ini hanya mempertimbangkan kapasitas ruang, belum jumlah pengajar atau jadwal transportasi siswa.\n\nSatu sesi dapat menampung semua siswa bila total kapasitasnya tidak kurang dari 103. Pengelola menentukan jumlah sesi minimum dengan membandingkan jumlah siswa dan kapasitas per sesi.\n\nKapasitas satu sesi adalah kapasitas semua ruang yang dapat dibuka serentak.\n\nJumlah sesi kapasitas saja diperoleh dengan membagi siswa dengan total tempat yang tersedia. Perhitungan kapasitas satu sesi tidak mempertimbangkan pengajar dan batas jadwal siswa. Kendala tersebut dibahas terpisah. Pembulatan jumlah sesi memperhitungkan siswa yang tidak dapat berpindah jam.\n\nSiswa yang hanya tersedia pagi ditempatkan sebelum kelompok fleksibel dijadwalkan.",
        "q": "Secara kapasitas ruang saja, jumlah sesi minimum untuk 103 siswa adalah …",
        "choices": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 0,
        "explain": "Kapasitas enam ruang adalah 6×20=120 tempat. Karena 103≤120, berdasarkan kapasitas ruang saja semua siswa dapat masuk dalam satu sesi. Kendala pengajar dinilai pada soal berikutnya."
      },
      {
        "topic": "Kendala pengajar",
        "stimulus": "Setiap kelas matematika menampung paling banyak 20 siswa dan membutuhkan satu pengajar. Sebanyak 103 siswa akan dibagi ke kelas-kelas yang berlangsung serentak. Pusat belajar memiliki lima pengajar matematika.\n\nJumlah kelas ditentukan dengan membagi peserta menjadi kelompok berkapasitas maksimal 20, lalu membulatkan ke atas. Kebutuhan pengajar serentak sama dengan jumlah kelas.\n\nSatu kelompok matematika tidak boleh melebihi dua puluh siswa.\n\nJika ada sisa siswa setelah kelompok penuh, kelompok tambahan tetap dibutuhkan. Jumlah kelompok dibulatkan ke atas agar tidak ada siswa di luar kapasitas kelas. Setiap kelompok memerlukan tenaga pengajar. Penjadwalan pengajar menjadi batas tambahan selain ruang dan waktu.\n\nPengajar, ruang, dan sesi diperiksa sebagai kendala yang berbeda.",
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
        "stimulus": "Rencana satu sesi memiliki 120 kursi efektif, cukup untuk menampung 103 siswa. Namun, pembagian kelas matematika berkapasitas paling banyak 20 orang memerlukan beberapa kelompok dan setiap kelompok membutuhkan pengajar.\n\nPusat belajar hanya memiliki lima pengajar matematika. Kelayakan rencana harus memeriksa kapasitas ruang sekaligus ketersediaan pengajar, bukan berhenti setelah menghitung kursi.\n\nKursi yang tersedia tidak mengatasi kekurangan pengajar.\n\nKelayakan jadwal perlu memeriksa kedua jenis sumber daya. Jadwal sore tidak bisa dipakai oleh siswa yang hanya tersedia pagi. Pengaturan sesi perlu memasukkan batas transportasi. Pengelola dapat membagi siswa ke dua sesi, tetapi tetap harus mengakomodasi peserta pagi.\n\nRencana pembagian sesi harus mempertahankan akses pagi bagi siswa yang membutuhkannya.",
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
        "stimulus": "Kolam berbentuk balok berukuran bagian dalam 4 meter, 3 meter, dan 2,5 meter. Pada awal pekan, air mengisi 60% kapasitas. Pengelola mengubah meter kubik ke liter dengan memakai hubungan 1 meter kubik sama dengan 1.000 liter.\n\nKapasitas penuh dihitung dari hasil kali tiga dimensi. Volume awal merupakan persentase dari kapasitas tersebut, bukan persentase dari luas dasar.\n\nVolume balok diperoleh dari panjang, lebar, dan tinggi bagian dalam.\n\nPersentase pengisian diterapkan pada kapasitas penuh kolam. Perubahan satuan dari meter kubik ke liter dilakukan setelah volume balok diketahui. Faktor konversi dicantumkan agar hitungan dapat diperiksa. Pengukuran sensor diverifikasi menggunakan tanda volume manual secara berkala.\n\nPetugas memeriksa tinggi air menggunakan sensor dan tanda ukur manual.",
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
        "stimulus": "Pompa memasukkan air 1.200 liter per jam, sedangkan kebocoran mengurangi volume 80 liter per jam. Selama pompa bekerja normal, kedua aliran berlangsung bersamaan.\n\nPengelola menggunakan laju bersih, yaitu jumlah yang masuk dikurangi jumlah yang keluar. Perhitungan ini berlaku sebelum jeda pemeriksaan yang mematikan pompa.\n\nKebocoran berlangsung selama pompa beroperasi.\n\nAliran masuk dan keluar bekerja pada saat yang sama. Laju bersih hanya berlaku selama pompa hidup. Ketika pompa mati, kebocoran tetap mengurangi volume. Jeda pompa mengubah kenaikan bersih, sedangkan kebocoran tetap berjalan.\n\nJeda pemompaan dicatat supaya perubahan volume tidak dihitung dengan laju yang keliru.",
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
        "stimulus": "Kolam memiliki kapasitas 30.000 liter. Untuk menampung kemungkinan hujan, pengelola menghentikan pengisian ketika air mencapai 90% kapasitas. Batas operasional ditentukan dari volume maksimum, bukan dari volume saat ini.\n\nTeknisi menghitung 90% dari kapasitas penuh dan menandai angka tersebut pada sensor. Pembacaan mendekati ambang tetap perlu mempertimbangkan toleransi alat.\n\nPersentase ambang merujuk pada volume penuh, bukan pada volume awal.\n\nPengelola menyisakan ruang kosong untuk menampung hujan. Ruang kosong merupakan bagian dari kebijakan keselamatan, bukan kapasitas yang boleh diabaikan. Pengisian dihentikan pada ambang. Ambang ditetapkan di bawah kapasitas penuh untuk mengurangi risiko luapan.\n\nAmbang penghentian memberi ruang aman sebelum kolam penuh.",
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
        "stimulus": "Sensor volume memiliki toleransi kesalahan plus atau minus 100 liter. Pengisian dihentikan ketika pembacaan mencapai batas aman 27.000 liter. Jika volume sebenarnya berbeda dari tampilan sensor, keputusan dapat terjadi terlalu awal atau terlambat.\n\nTeknisi mempertimbangkan rentang kesalahan sebelum memutuskan apakah alat perlu diperiksa ulang. Ketelitian sensor penting terutama ketika nilai pengukuran dekat dengan ambang keselamatan.\n\nToleransi mengukur rentang kemungkinan selisih pembacaan dari kondisi sebenarnya.\n\nPetugas memeriksa alat ketika keputusan berada dekat ambang aman. Kalibrasi sensor dan pemeriksaan manual dapat mengurangi risiko keputusan berdasarkan pembacaan yang menyimpang. Operator menghentikan pompa dengan mempertimbangkan rentang ketelitian alat.\n\nPemeriksaan sensor dilakukan lebih sering ketika volume mendekati batas operasional.",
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

// Paket 2 FJIS — bank soal orisinal, terpisah dari Paket 1.
// Skor dan soal adalah simulasi pembelajaran, bukan materi/penilaian resmi SNPMB.
const makeQuestion=(topic,stimulus,q,choices,answer,explain)=>({topic,stimulus,q,choices,answer,explain});
const section=(name,count,minutes,note,questions)=>({name,count,minutes,note,questions:questions.slice(0,count)});
const lbiTeks1=`Pesisir Teluk Sembada selama ini dikenal sebagai tempat pendaratan ikan kecil. Nelayan setempat membaca perubahan arus melalui warna air, arah buih, dan waktu burung menyelam. Pengetahuan itu diwariskan melalui percakapan di perahu, bukan catatan tertulis.\n\nDalam dua tahun terakhir, sebuah tim kampus memasang alat perekam suara bawah air. Rekaman memperlihatkan bahwa bunyi mesin kapal besar bertahan lebih lama di beberapa teluk dibandingkan teluk yang terlindung. Tim tidak langsung menyimpulkan bahwa suara tersebut menyebabkan ikan menjauh.\n\nMereka mencatat waktu, jarak kapal, kedalaman alat, dan keadaan pasang. Pada beberapa hari, suara mesin bertumpuk dengan bunyi gelombang dan kegiatan bongkar muat. Pemisahan sumber bunyi menjadi penting sebelum perubahan perilaku ikan dapat dijelaskan.\n\nNelayan mengusulkan agar titik rekam dipindahkan ke jalur yang biasa mereka gunakan. Usulan itu mengubah rancangan awal, tetapi membuat pengukuran lebih dekat dengan pengalaman sehari-hari. Tim juga menjelaskan bahwa rekaman tidak dapat menggantikan pengamatan hasil tangkapan.\n\nHasil tangkapan dipengaruhi cuaca, jumlah perjalanan, alat yang dipakai, dan keputusan nelayan. Karena itu, catatan tangkapan per perjalanan dipisahkan dari total ikan yang dibawa pulang. Perbedaan satuan tersebut mencegah penurunan jumlah perjalanan dibaca keliru sebagai berkurangnya ikan.\n\nSetelah enam bulan, data menunjukkan hubungan antara intensitas suara dan lokasi tangkapan pada sebagian periode, tetapi tidak konsisten pada semua musim. Nelayan menyebut perubahan arus sebagai penjelasan lain. Tim memasukkan kemungkinan itu ke laporan, bukan menghapusnya demi simpulan yang sederhana.\n\nPertemuan berikutnya membahas bagaimana hasil akan disampaikan. Sebagian warga menginginkan peta yang mudah dibaca, sementara peneliti meminta agar rentang ketidakpastian tetap terlihat. Mereka sepakat bahwa keputusan pembatasan jalur kapal memerlukan bukti tambahan dan pembicaraan dengan operator.\n\nKasus Teluk Sembada menunjukkan bahwa pengukuran dapat memperkaya pengetahuan lokal apabila metode dan batasnya dijelaskan. Data bukan jawaban otomatis; mutu simpulan bergantung pada pertanyaan yang tepat, pembanding yang layak, dan keterbukaan terhadap penjelasan alternatif.`;
const lbiTeks2=`Di sebuah kota kecil, kelompok warga mengumpulkan surat, kuitansi, dan foto keluarga dari masa perpindahan penduduk. Banyak dokumen disimpan dalam kardus tanpa keterangan. Bagi pemiliknya, benda itu bukan sekadar arsip: beberapa memuat alamat pertama setelah keluarga meninggalkan kampung asal.\n\nSebuah perpustakaan menawarkan pemindaian gratis. Petugas meminta izin sebelum menggandakan setiap dokumen dan menanyakan apakah salinan boleh dibuka untuk umum. Sejumlah keluarga setuju pada pemindaian, tetapi memilih membatasi akses karena surat menyebut nama anak dan keadaan kesehatan.\n\nTim katalog membuat deskripsi ringkas: tanggal, tempat, jenis dokumen, dan pihak yang membuatnya. Tanggal pada amplop tidak selalu sama dengan tanggal isi surat. Petugas menandai informasi yang belum pasti alih-alih mengubah dugaan menjadi fakta katalog.\n\nSeorang relawan menyarankan satu tanggal saja agar pencarian lebih mudah. Sejarawan yang membantu proyek menjelaskan bahwa kemudahan temu kembali tidak boleh menghapus perbedaan antara tanggal penulisan, pengiriman, dan penerimaan. Ketiganya dapat menjawab pertanyaan sejarah yang berlainan.\n\nSetiap keluarga menerima salinan digital dan formulir untuk memperbaiki keterangan. Koreksi tidak menghilangkan versi terdahulu; katalog mencatat kapan dan mengapa deskripsi berubah. Cara itu memungkinkan pengguna memahami proses penyusunan arsip, bukan hanya membaca hasil akhirnya.\n\nKetika pameran dibuka, pengunjung melihat salinan surat tanpa selalu mengetahui konteks lengkapnya. Kurator menambahkan keterangan bahwa satu dokumen tidak mewakili seluruh pengalaman kelompok. Narasi pameran juga memuat perbedaan pendapat antarkeluarga tentang alasan perpindahan.\n\nPengelola menghadapi pilihan antara akses luas dan perlindungan privasi. Dokumen yang disetujui untuk penelitian tetap dapat memiliki masa pembatasan untuk bagian tertentu. Persetujuan diperiksa kembali jika pemilik berubah pikiran atau muncul risiko yang tidak diperkirakan.\n\nPengarsipan komunitas akhirnya dipahami sebagai kerja bersama yang terus diperbarui. Ketelitian metadata membantu penelitian, sedangkan persetujuan dan hak koreksi menjaga hubungan dengan pemilik dokumen. Keduanya tidak harus saling meniadakan jika aturan akses dibuat jelas.`;
const lbiTeks3=`Koperasi kain di Desa Pucuk membuat pewarna dari kulit kayu yang dikumpulkan setelah pemangkasan kebun. Selama bertahun-tahun, warna kain berubah menurut musim dan lama perebusan. Perajin mengandalkan pengalaman untuk menyesuaikan campuran, tetapi catatan takaran jarang dibuat.\n\nSebuah laboratorium menawarkan uji ketahanan warna terhadap pencucian dan sinar matahari. Hasilnya menunjukkan beberapa campuran bertahan lebih lama, tetapi pengujian dilakukan pada potongan kain dengan serat yang berbeda dari produk utama koperasi.\n\nPeneliti lalu mengulang pengujian pada kain yang sama. Mereka menyimpan contoh setiap tahap: bahan mentah, larutan, dan kain jadi. Sampel diberi kode agar penilai tidak mengetahui siapa pembuatnya. Cara ini mengurangi pengaruh harapan penilai, meski variasi proses tetap perlu dicatat.\n\nPerajin menolak satu rekomendasi yang meminta semua kain memakai satu kadar pewarna. Menurut mereka, pelanggan menghargai variasi warna yang menandai proses alami. Mereka bersedia mengurangi warna yang mudah luntur, tetapi tidak ingin seluruh produk menjadi seragam.\n\nKoperasi mencoba buku proses sederhana. Catatan mencakup massa bahan, volume air, lama perebusan, dan jenis serat. Hasil awal memperlihatkan bahwa waktu perebusan saja tidak cukup menjelaskan warna; kelembapan kulit kayu dan umur bahan juga berpengaruh.\n\nSebagian anggota khawatir catatan teknis akan membuat pengetahuan mereka mudah ditiru oleh perusahaan besar. Pengurus kemudian membedakan informasi yang dibuka untuk pembeli dari rincian proses yang hanya dibagikan kepada anggota. Mereka juga menetapkan aturan persetujuan untuk penggunaan resep dalam penelitian.\n\nSetelah beberapa bulan, keluhan luntur berkurang, tetapi penjualan tidak langsung meningkat. Koperasi mencatat kedua hasil itu secara terpisah. Ketahanan produk merupakan perbaikan mutu; keputusan membeli tetap dipengaruhi harga, selera, dan akses pasar.\n\nPengalaman tersebut memperlihatkan bahwa pengujian ilmiah dan keterampilan perajin dapat saling mengoreksi. Ukuran laboratorium membantu mengenali faktor tertentu, sedangkan pengetahuan produksi menjaga agar rekomendasi sesuai dengan bahan dan tujuan nyata.`;
const lbeTeks1=`At the edge of the North Fen, farmers have long used shallow channels to drain fields. In recent years, heavier winter rain has filled the channels more often, carrying soil into the estuary. A regional team proposed blocking selected channels to restore wetland storage.\n\nThe proposal was not applied everywhere. Some fields sit below the road and would flood if water were held back without careful timing. The team mapped elevation, soil type, and existing water movement before choosing trial plots.\n\nFarmers contributed records of when water entered their land and how quickly it receded. These observations covered more seasons than the team's first survey, but they were written in different units and levels of detail. The records had to be checked before comparison.\n\nResearchers installed gauges at trial and comparison sites. At trial sites, some channel openings were narrowed. At comparison sites, drainage remained unchanged. Rainfall varied between locations, so the team also recorded storm intensity and the time between storms.\n\nAfter one winter, the trial plots retained more water for longer. That result did not mean every field would benefit. A small group near the road reported delayed access to machinery, while nearby marsh plants expanded in several low areas.\n\nThe report separated measured water levels from farmers' descriptions of access and crop timing. Neither source answered every question. Water gauges showed changes in storage; interviews showed practical effects that the gauges could not measure.\n\nThe team recommended another season of monitoring before expanding the project. Farmers asked for a clear process to review plots where flooding interfered with work. The regional office agreed to publish both successful and unsuccessful trial locations.\n\nThe North Fen project treats restoration as a negotiated process rather than a single engineering adjustment. Its results depend on water, land use, maintenance, and the people whose work follows the seasonal rhythm of the fields.`;
const lbeTeks2=`A public observatory began a programme inviting students to classify images of distant galaxies. The software showed each image to several volunteers because faint structures can be interpreted differently by inexperienced viewers. Their labels were not treated as final scientific findings.\n\nBefore the programme, astronomers selected a set of images already reviewed by specialists. This set helped test whether volunteers could distinguish spiral forms, smooth shapes, and irregular objects. Some images were deliberately difficult, especially when dust or distance obscured their features.\n\nVolunteers first completed a short guide and practised on examples with known classifications. The guide explained that an image could be unclear without being defective. Participants were asked to record uncertainty instead of forcing every object into a definite category.\n\nThe observatory compared volunteer classifications with specialist reviews. Agreement was high for obvious spiral patterns and lower for faint or overlapping objects. The difference helped researchers identify which images needed further inspection.\n\nA popular post claimed that volunteers had discovered thousands of new galaxies. The project team corrected the statement: volunteers had helped organise images, but the objects were already present in survey data. Their contribution was improved sorting, not the discovery of previously unknown objects.\n\nThe team also examined participation patterns. Most labels came from a small number of highly active users, while many participants contributed only once. A large total of classifications therefore did not mean that every image had been reviewed equally.\n\nTo address this imbalance, the software assigned extra reviews to images with conflicting labels. Specialists then examined those cases. The approach used volunteer effort efficiently while keeping scientific decisions accountable to expert review.\n\nThe programme shows how public participation can support research when its role is defined clearly. Volunteers expand the capacity to examine data; transparent checks prevent a helpful contribution from being mistaken for proof on its own.`;

export const SNBT_TRYOUT_DATA_PAKET2={
  pu:section('Penalaran Umum',30,30,'Penalaran induktif, deduktif, dan kuantitatif.',[
    makeQuestion('Menilai klaim sebab-akibat','Sebuah kabupaten membuka jalur sepeda sepanjang 4 kilometer di pusat kota. Dalam tiga bulan, penghitung otomatis mencatat kenaikan perjalanan sepeda pada koridor itu dari 310 menjadi 470 perjalanan per hari. Pada saat yang sama, tarif parkir pusat kota dinaikkan dan dua halte bus dipindahkan sementara karena renovasi. Pemerintah menyebut jalur baru sebagai penyebab utama kenaikan.','Informasi tambahan manakah yang paling kuat membantu menilai klaim pemerintah?',[
      'Perbandingan perubahan perjalanan sepeda di koridor serupa yang belum memiliki jalur baru, disertai catatan perubahan tarif dan layanan angkutan.',
      'Jumlah sepeda yang dijual toko di seluruh kabupaten selama tahun sebelumnya.',
      'Pendapat pengendara yang sudah memakai sepeda sebelum jalur dibangun.',
      'Panjang seluruh jalan kabupaten yang tidak berada di pusat kota.',
      'Warna marka yang paling disukai pengguna jalur baru.'
    ],0,'Koridor pembanding dan pencatatan perubahan lain membantu mengestimasi apa yang mungkin terjadi tanpa jalur baru. Data penjualan atau pendapat pengguna lama tidak mengisolasi pengaruh jalur dari tarif parkir dan perpindahan halte.'),
    makeQuestion('Membaca perubahan proporsi','Sebuah layanan konsultasi mencatat 240 permintaan pada bulan pertama; 96 di antaranya selesai dalam dua hari. Bulan berikutnya ada 300 permintaan dan 135 selesai dalam dua hari. Pengelola menyatakan mutu layanan meningkat karena jumlah penyelesaian cepat bertambah.','Penilaian paling tepat terhadap pernyataan pengelola adalah …',[
      'Benar, karena 135 lebih besar daripada 96 sehingga semua aspek mutu pasti naik.',
      'Belum cukup; proporsi penyelesaian cepat naik dari 40% menjadi 45%, tetapi waktu tunggu kasus lain dan tingkat kerumitan belum diketahui.',
      'Salah, karena jumlah permintaan yang meningkat selalu menurunkan mutu.',
      'Benar, sebab peningkatan lima poin persentase membuktikan penyebabnya adalah tambahan petugas.',
      'Tidak dapat dibandingkan karena kedua bulan memiliki jumlah permintaan berbeda.'
    ],1,'Proporsi penyelesaian cepat memang meningkat dari 96/240 menjadi 135/300. Namun klaim mutu menyeluruh membutuhkan ukuran lain, dan data tidak menjelaskan penyebab perubahan.'),
    makeQuestion('Kesimpulan dari eksperimen','Dua kelompok tanaman selada ditanam dalam rumah kaca yang sama. Kelompok A menerima pupuk cair setiap tujuh hari; kelompok B menerima pupuk yang sama setiap empat belas hari. Setelah enam minggu, rata-rata berat A lebih besar. Catatan menunjukkan tiga pot kelompok A menerima cahaya tambahan karena letaknya dekat panel transparan.','Simpulan yang paling hati-hati adalah …',[
      'Pemberian pupuk lebih sering pasti meningkatkan berat tanaman dalam semua kondisi.',
      'Pupuk tidak berpengaruh karena sebagian pot menerima cahaya tambahan.',
      'Kelompok A lebih berat, tetapi perbedaan cahaya membuat pengaruh frekuensi pupuk belum dapat dipisahkan dengan yakin.',
      'Cahaya tambahan merupakan satu-satunya penyebab berat tanaman A.',
      'Kelompok B seharusnya menerima pupuk setiap tujuh hari sejak awal.'
    ],2,'Hasil menunjukkan hubungan antara perlakuan dan berat, tetapi cahaya berbeda pada sebagian pot. Pengujian ulang dengan posisi pot diacak diperlukan untuk memisahkan faktor-faktor tersebut.'),
    makeQuestion('Inferensi aturan logis','Dalam seleksi relawan, peserta dapat bertugas di ruang arsip hanya jika telah mengikuti pelatihan keamanan dokumen. Sebagian peserta pelatihan juga memiliki sertifikat pertolongan pertama. Dita ditugaskan di ruang arsip.','Pernyataan yang pasti benar berdasarkan aturan adalah …',[
      'Dita memiliki sertifikat pertolongan pertama.',
      'Dita telah mengikuti pelatihan keamanan dokumen.',
      'Semua peserta pelatihan bertugas di ruang arsip.',
      'Dita menjadi relawan paling berpengalaman.',
      'Peserta tanpa sertifikat pertolongan pertama tidak boleh masuk gedung.'
    ],1,'Tugas di arsip mensyaratkan pelatihan keamanan dokumen, sehingga Dita pasti telah mengikutinya. Sertifikat pertolongan pertama hanya dimiliki sebagian peserta pelatihan.'),
    makeQuestion('Menguji generalisasi','Sebuah survei terhadap 80 pelanggan yang datang pada hari kerja menemukan bahwa 62 orang menyukai sistem antrean digital. Survei dilakukan di satu cabang yang baru memasang layar antrean. Manajer menyimpulkan bahwa hampir semua pelanggan seluruh kota menyukai sistem tersebut.','Alasan terkuat untuk membatasi simpulan itu ialah …',[
      'Jumlah responden lebih besar daripada jumlah pegawai cabang.',
      'Survei hanya mencakup pelanggan satu cabang dan satu jenis hari kunjungan, sehingga belum mewakili seluruh pelanggan.',
      'Pelanggan yang menyukai sistem digital pasti datang lebih sering.',
      'Layar antrean dapat menampilkan nomor dalam beberapa warna.',
      'Survei seharusnya hanya diberikan kepada pelanggan yang menolak sistem.'
    ],1,'Sampel satu cabang pada hari kerja berpotensi berbeda dari pelanggan cabang dan waktu lain. Ukuran sampel saja tidak menjamin keterwakilan populasi.'),
    makeQuestion('Menentukan bukti relevan','Sebuah perpustakaan memperpanjang jam buka sampai pukul 21.00. Kunjungan setelah pukul 18.00 bertambah, tetapi total kunjungan harian hampir tetap. Pengelola ingin mengetahui apakah kebijakan itu memperluas akses bagi warga yang sebelumnya tidak sempat datang.','Data lanjutan yang paling langsung menjawab tujuan tersebut adalah …',[
      'Jumlah koleksi baru yang diterima perpustakaan pada tahun yang sama.',
      'Survei pengunjung baru dan lama tentang waktu kunjungan yang dapat mereka lakukan sebelum serta sesudah perubahan jam buka.',
      'Jumlah petugas yang bekerja pada sif pagi.',
      'Perbandingan ukuran gedung perpustakaan dengan gedung kantor kelurahan.',
      'Daftar buku yang paling sering dipinjam pada akhir pekan.'
    ],1,'Tujuan evaluasi adalah akses bagi warga yang sebelumnya terhalang waktu. Pengalaman sebelum-sesudah dan profil pengunjung lebih relevan daripada koleksi atau ukuran gedung.'),
    makeQuestion('Pola perubahan bertingkat','Dalam empat minggu, jumlah bibit yang tumbuh di persemaian berturut-turut adalah 48, 57, 68, dan 81. Pengelola memperkirakan jumlah minggu berikutnya dengan mengamati selisih berurutan, bukan menganggap persentase pertumbuhan tetap.','Jika pola selisih bertambah 2 setiap minggu, perkiraan minggu kelima adalah …',[
      '94','95','96','97','99'
    ],2,'Selisihnya 9, 11, dan 13. Selisih berikutnya 15, sehingga 81 + 15 = 96.'),
    makeQuestion('Kontrapositif','Sebuah alat laboratorium mengirim peringatan apabila suhu melewati 40°C. Selama pengujian, layar tidak menampilkan peringatan. Diasumsikan sensor, layar, dan aturan sistem bekerja normal.','Kesimpulan yang mengikuti asumsi tersebut adalah …',[
      'Suhu tidak melewati 40°C.',
      'Suhu tepat 40°C.',
      'Alat belum dinyalakan.',
      'Suhu selalu berada di bawah 20°C.',
      'Peringatan hanya muncul ketika alat rusak.'
    ],0,'Aturan menyatakan suhu di atas 40°C menyebabkan peringatan. Dengan sistem normal, ketiadaan peringatan berarti kondisi pemicu itu tidak terjadi.'),
    makeQuestion('Membedakan rata-rata dan total','Kelompok pengamatan A terdiri atas 12 siswa dengan rata-rata 7 spesies burung teramati per siswa. Kelompok B terdiri atas 20 siswa dengan rata-rata 5 spesies. Koordinator menyatakan kelompok A mengamati lebih banyak spesies secara keseluruhan karena rata-ratanya lebih tinggi.','Koreksi yang paling tepat adalah …',[
      'Jumlah catatan A 84 dan B 100, tetapi hitungan itu belum tentu menunjukkan jumlah spesies unik karena pengamatan dapat berulang.',
      'Jumlah A pasti lebih banyak karena 7 lebih besar dari 5.',
      'Kelompok B pasti mengamati 100 spesies berbeda.',
      'Rata-rata tidak dapat dikalikan dengan banyak anggota.',
      'Kedua kelompok mengamati jumlah yang sama karena memakai metode serupa.'
    ],0,'Perkalian rata-rata dengan jumlah siswa memberi 84 dan 100 catatan pengamatan. Namun spesies dapat dicatat oleh beberapa siswa, sehingga jumlah spesies unik memerlukan deduplikasi.'),
    makeQuestion('Evaluasi sebab alternatif','Puskesmas mengirim pengingat pemeriksaan melalui pesan singkat. Jumlah pasien yang datang sesuai jadwal meningkat 18% pada bulan berikutnya. Pada bulan yang sama, puskesmas membuka layanan pada hari Sabtu dan melakukan pemeriksaan gratis di dua desa.','Untuk menguji apakah pesan singkat berperan, rancangan paling baik ialah …',[
      'Membandingkan pasien yang menerima pesan dengan kelompok serupa yang belum menerima pesan, sambil mencatat layanan Sabtu dan pemeriksaan desa.',
      'Menanyakan hanya kepada pasien yang datang apakah mereka menyukai pesan.',
      'Menganggap semua kenaikan berasal dari pesan karena waktunya berdekatan.',
      'Menghapus data pemeriksaan gratis agar angka kunjungan lebih kecil.',
      'Membandingkan bulan ini dengan bulan liburan tahun lalu tanpa penyesuaian.'
    ],0,'Kelompok pembanding yang serupa dan pencatatan intervensi lain membantu mengisolasi kontribusi pesan. Perubahan serentak membuat perbandingan sebelum-sesudah saja tidak cukup.'),
    makeQuestion('Menilai pilihan strategi','Tim konservasi memiliki dana untuk memperbaiki dua dari lima titik sarang penyu. Catatan menunjukkan titik P terganggu lampu malam dan banyak telur gagal menetas; titik Q jarang terganggu tetapi akses petugas sulit; titik R kehilangan pasir karena abrasi; titik S memiliki data terlalu sedikit; titik T sering dikunjungi wisatawan namun tingkat penetasan stabil.','Informasi tambahan yang paling dibutuhkan sebelum menentukan prioritas adalah …',[
      'Biaya dan perkiraan dampak tindakan pada tiap titik, termasuk apakah gangguan dapat dikurangi dengan dana yang tersedia.',
      'Warna papan nama yang dipakai di setiap titik.',
      'Jumlah unggahan media sosial tentang penyu di masing-masing desa.',
      'Usia kendaraan yang dipakai petugas konservasi.',
      'Nama lengkap semua wisatawan yang pernah datang.'
    ],0,'Prioritas harus mempertimbangkan dampak yang dapat dicapai dan biaya intervensi. Data popularitas atau identitas pengunjung tidak menjawab efektivitas penggunaan dana.'),
    makeQuestion('Menguji konsistensi klaim','Pada tiga kecamatan, program pelatihan kerja menghasilkan penempatan kerja 24 dari 60 peserta, 30 dari 75 peserta, dan 21 dari 50 peserta. Kepala program menyatakan kecamatan ketiga paling berhasil karena jumlah penempatannya paling kecil dibandingkan peserta.','Perbandingan yang tepat menggunakan …',[
      'Jumlah peserta saja karena ukuran kelompok berbeda.',
      'Proporsi penempatan: 40%, 40%, dan 42%, dengan catatan perbedaan karakteristik peserta masih perlu diperiksa.',
      'Jumlah yang tidak ditempatkan, tanpa memperhatikan peserta awal.',
      'Rata-rata jumlah peserta ketiga kecamatan.',
      'Jumlah instruktur di tiap kecamatan saja.'
    ],1,'Rasio penempatan terhadap peserta memungkinkan perbandingan kelompok dengan ukuran berbeda. Kecamatan ketiga sedikit lebih tinggi, tetapi kondisi peserta dapat memengaruhi hasil.'),
    makeQuestion('Penalaran dengan syarat berantai','Untuk mengikuti final, peserta harus lolos babak wilayah dan mengumpulkan seluruh tugas. Pemenang final mendapat beasiswa. Nara lolos babak wilayah, tetapi satu tugasnya belum diverifikasi.','Pernyataan yang benar adalah …',[
      'Nara pasti tidak menang final.',
      'Nara belum dapat dipastikan memenuhi syarat final sebelum status tugasnya diketahui.',
      'Nara otomatis mendapat beasiswa.',
      'Semua peserta yang lolos wilayah menang final.',
      'Verifikasi tugas tidak berhubungan dengan syarat final.'
    ],1,'Lolos wilayah saja belum cukup; seluruh tugas juga harus terkumpul. Status verifikasi belum menentukan apakah syarat kedua terpenuhi, sehingga kelayakan belum pasti.'),
    makeQuestion('Membaca pernyataan benar','Sebuah koperasi menilai tiga usulan pengiriman. Rute A lebih pendek tetapi melewati jalan yang sering ditutup saat hujan. Rute B lebih panjang 2 km dan memiliki jembatan yang dapat dilalui kendaraan kecil. Rute C paling jauh, tetapi menghubungkan dua sekolah dalam satu perjalanan.','Pilih semua pernyataan yang didukung informasi. (1) Rute A selalu paling cepat. (2) Rute B memiliki jarak lebih panjang daripada A. (3) Rute C pasti paling murah. (4) Risiko penutupan jalan perlu dipertimbangkan untuk A.',[
      'Pernyataan (1) dan (2).','Pernyataan (2) dan (4).','Pernyataan (1), (3), dan (4).','Pernyataan (2), (3), dan (4).','Semua pernyataan benar.'
    ],1,'Informasi secara eksplisit menyebut B lebih panjang 2 km dari A dan A berisiko ditutup saat hujan. Tidak ada data bahwa A selalu tercepat atau C paling murah.'),
    makeQuestion('Menguji aturan kuota','Sebuah pelatihan menyediakan 90 kursi. Aturan menjamin 20 kursi untuk peserta dari daerah terpencil, lalu sisa kursi dibagi menurut jumlah pendaftar. Daerah X memiliki 40 pendaftar, Y 30, dan Z 20. Daerah terpencil menerima jatah minimum 20 kursi dan memiliki 10 pendaftar.','Apa yang dapat disimpulkan tentang jatah minimum daerah terpencil?',[
      'Semua 20 kursi pasti terisi oleh peserta daerah terpencil.',
      'Jatah minimum 20 melebihi jumlah pendaftar daerah tersebut, sehingga aturan perlu menjelaskan apakah kursi kosong dialihkan.',
      'Daerah X kehilangan semua kursinya.',
      'Sisa kursi harus dibagi sama rata di antara empat daerah.',
      'Jumlah pendaftar tidak berpengaruh pada pembagian sisa.'
    ],1,'Jatah minimum 20 lebih besar dari 10 pendaftar yang tersedia. Tanpa aturan pengalihan, pemanfaatan kursi yang tidak terisi belum dapat ditentukan.'),
    makeQuestion('Perubahan dua tahap','Sebuah toko mengurangi pemakaian kantong plastik dari 1.200 menjadi 900 per minggu setelah menyediakan tas pakai ulang. Dua bulan kemudian angkanya turun menjadi 720. Manajer mengklaim penurunan tahap kedua terjadi karena pelanggan sudah terbiasa.','Bukti yang paling memperkuat klaim kebiasaan pelanggan adalah …',[
      'Data pembelian tas pakai ulang dan penggunaan kantong per pelanggan dari waktu ke waktu, dibandingkan dengan cabang yang belum menyediakan tas.',
      'Jumlah rak toko yang dipindahkan selama dua bulan.',
      'Pendapat manajer tentang keramahan pelanggan.',
      'Jumlah kantong plastik yang dibeli toko pada tahun lalu.',
      'Warna tas pakai ulang yang tersedia.'
    ],0,'Data perilaku per pelanggan menunjukkan apakah penggunaan tas berulang meningkat. Cabang pembanding membantu menguji perubahan umum yang mungkin terjadi tanpa intervensi.'),
    makeQuestion('Kesimpulan dari informasi tidak lengkap','Sebuah taman memasang lampu hemat energi di separuh jalur. Tagihan listrik turun 12% dibanding bulan sebelumnya. Namun, bulan sebelumnya terdapat festival malam selama lima hari, sedangkan bulan ini tidak ada kegiatan tambahan.','Simpulan paling masuk akal adalah …',[
      'Lampu baru pasti menghemat tepat 12% energi.',
      'Tagihan turun, tetapi perbedaan kegiatan dan pemakaian membuat besarnya penghematan lampu belum dapat dipisahkan.',
      'Festival malam tidak memakai listrik.',
      'Lampu hemat energi tidak memberi pengaruh apa pun.',
      'Penggunaan listrik bulan ini pasti lebih tinggi.'
    ],1,'Tagihan dipengaruhi kegiatan festival dan penerangan. Perbandingan sebelum-sesudah tanpa penyesuaian tidak dapat mengatribusikan seluruh perubahan pada lampu.'),
    makeQuestion('Pola kombinasi','Kode loker dibentuk dengan aturan berikut: angka pertama bertambah 2, angka kedua berkurang 1, dan angka ketiga berganti antara +3 dan −2. Urutan yang tercatat adalah 3-9-4, 5-8-7, 7-7-5, 9-6-8.','Kode berikutnya adalah …',[
      '11-5-6','10-5-6','11-4-11','11-5-9','12-5-6'
    ],0,'Angka pertama bertambah 2 menjadi 11; angka kedua berkurang 1 menjadi 5; perubahan ketiga setelah +3, −2, +3 adalah −2, sehingga 8−2=6.'),
    makeQuestion('Menimbang kesaksian','Dua laporan warga tentang kebisingan pabrik berbeda. Laporan pertama dibuat oleh warga yang tinggal 200 meter dari pabrik pada malam hari. Laporan kedua dibuat oleh warga yang tinggal 1,5 kilometer jauhnya pada siang hari. Pabrik mengganti mesin di antara kedua pengamatan.','Langkah paling tepat untuk menilai perbedaan laporan adalah …',[
      'Menganggap laporan pertama benar karena lebih dekat.',
      'Membandingkan pengukuran pada jarak dan waktu yang sebanding serta mencatat kondisi mesin.',
      'Menghapus laporan kedua karena dilakukan siang hari.',
      'Mengambil nilai rata-rata dua laporan tanpa pengukuran tambahan.',
      'Menggunakan hanya pendapat pengelola pabrik.'
    ],1,'Jarak, waktu, dan kondisi mesin berbeda, sehingga laporan tidak langsung dapat dibandingkan. Pengukuran terstandar akan memberi dasar yang lebih adil.'),
    makeQuestion('Menguji klaim rata-rata','Nilai rata-rata dua kelas pada kuis yang sama meningkat dari 68 menjadi 74. Jumlah siswa yang mengikuti kuis juga berubah: tiga siswa dengan nilai rendah absen pada kuis kedua. Guru menyatakan seluruh kelas menguasai materi lebih baik.','Informasi yang paling perlu diperiksa adalah …',[
      'Perubahan nilai tiap siswa yang mengikuti kedua kuis dan tingkat kesulitan kuis.',
      'Jumlah meja di setiap kelas.',
      'Nama siswa yang duduk paling depan.',
      'Warna kertas kuis pertama.',
      'Jumlah materi dalam buku pelajaran.'
    ],0,'Rata-rata dapat naik karena komposisi peserta berubah. Data berpasangan dan kesetaraan tingkat kesulitan membantu menilai apakah penguasaan individu benar-benar meningkat.'),
    makeQuestion('Implikasi aturan kelayakan','Sebuah beasiswa diberikan kepada pendaftar yang memenuhi nilai minimum dan menyelesaikan wawancara. Peserta yang memenuhi nilai minimum belum tentu mendapat beasiswa karena jumlah penerima dibatasi. Bima memperoleh beasiswa.','Pernyataan yang pasti benar adalah …',[
      'Bima memenuhi nilai minimum dan menyelesaikan wawancara.',
      'Semua peserta yang diwawancarai mendapat beasiswa.',
      'Bima memiliki nilai tertinggi.',
      'Jumlah penerima tidak dibatasi.',
      'Bima mendapat beasiswa tanpa wawancara.'
    ],0,'Penerima harus memenuhi dua syarat yang dinyatakan, sehingga keduanya berlaku bagi Bima. Batas jumlah penerima tidak menyatakan bahwa Bima memiliki nilai tertinggi.'),
    makeQuestion('Menganalisis perubahan bersih','Sebuah desa mengirim 70% sampah organik ke komposter pada bulan pertama. Pada bulan kedua, total sampah meningkat 20%, sementara volume yang masuk komposter meningkat 10%.','Apa yang terjadi pada proporsi sampah yang dikomposkan?',[
      'Proporsinya naik karena volume komposter naik.',
      'Proporsinya turun karena pembilang tumbuh lebih lambat daripada total sampah.',
      'Proporsinya tetap karena kedua volume meningkat.',
      'Proporsinya menjadi 80%.',
      'Tidak dapat dibandingkan tanpa mengetahui harga komposter.'
    ],1,'Proporsi baru adalah 1,10 kali volume lama dibagi 1,20 kali total lama. Karena 1,10/1,20 < 1, proporsinya menurun.'),
    makeQuestion('Menilai relevansi argumen','Dinas hendak memilih lokasi stasiun pengukur udara. Warga mengusulkan pasar, sekolah, dan jalan arteri. Tim teknis mengusulkan satu lokasi di taman kota karena paling mudah dijangkau petugas. Tujuan alat adalah mendeteksi paparan tinggi yang dialami kelompok rentan.','Kritik paling relevan terhadap usulan tim teknis adalah …',[
      'Kemudahan petugas belum memastikan lokasi mewakili paparan kelompok rentan; pola sumber emisi dan keberadaan warga perlu dipetakan.',
      'Taman kota pasti memiliki udara paling buruk.',
      'Alat pengukur tidak perlu dirawat.',
      'Pasar dan sekolah tidak memiliki aktivitas manusia.',
      'Lokasi alat harus selalu berpindah setiap hari.'
    ],0,'Kriteria lokasi harus sesuai tujuan pengukuran. Akses petugas penting, tetapi representasi paparan dan sumber emisi juga menentukan kegunaan data.'),
    makeQuestion('Perbandingan pertumbuhan','Dua kanal informasi dimulai dengan jumlah pelanggan berbeda. Kanal A naik dari 800 menjadi 1.000 pelanggan. Kanal B naik dari 300 menjadi 420. Pengelola menyebut A tumbuh lebih baik karena penambahan absolutnya lebih besar.','Perbandingan yang memperjelas klaim adalah …',[
      'A bertambah 25%, sedangkan B bertambah 40%; ukuran keberhasilan bergantung pada apakah yang dinilai jumlah absolut atau pertumbuhan relatif.',
      'A bertambah 200%, sedangkan B 120%.',
      'B tidak tumbuh karena jumlah awal lebih rendah.',
      'Kedua kanal tumbuh sama karena sama-sama bertambah.',
      'Pertumbuhan relatif tidak dapat dihitung dari data tersebut.'
    ],0,'A bertambah 200/800 = 25%; B bertambah 120/300 = 40%. Klaim A hanya benar jika ukuran yang dipakai adalah tambahan absolut, bukan laju relatif.'),
    makeQuestion('Mencari pernyataan yang didukung','Dalam program pemulihan terumbu, lokasi M ditutup sementara bagi wisatawan dan tutupan karang muda meningkat. Lokasi N tetap dibuka dan tutupan tidak berubah. Kedua lokasi memiliki kedalaman berbeda; badai juga lebih kuat di N.','Pilih semua pernyataan yang didukung. (1) Tutupan M meningkat setelah penutupan. (2) Penutupan pasti satu-satunya penyebab perubahan. (3) Perbedaan kedalaman membatasi perbandingan langsung. (4) Badai dapat menjadi faktor yang perlu diperiksa.',[
      'Pernyataan (1) dan (2).','Pernyataan (1), (3), dan (4).','Pernyataan (2) dan (3).','Pernyataan (1) dan (4) saja.','Semua pernyataan benar.'
    ],1,'Data menyatakan tutupan M meningkat, serta kedalaman dan badai berbeda. Tidak ada dasar menyatakan penutupan sebagai satu-satunya sebab.'),
    makeQuestion('Menguji kecukupan data','Pabrik menyatakan sistem baru menurunkan konsumsi air per unit produk. Data yang disajikan hanya total air bulanan: sebelum pemasangan 12.000 liter, sesudahnya 10.800 liter. Jumlah produk tiap bulan tidak dicantumkan.','Apakah data tersebut cukup untuk memverifikasi klaim?',[
      'Cukup, karena total air pasti sama dengan konsumsi per unit.',
      'Belum cukup; perlu jumlah unit produksi pada kedua periode untuk menghitung konsumsi per unit.',
      'Cukup jika pabrik beroperasi setiap hari.',
      'Tidak perlu data tambahan karena total air turun 10%.',
      'Perlu mengetahui jumlah pekerja, tetapi bukan jumlah produk.'
    ],1,'Total pemakaian turun, tetapi produksi mungkin juga turun. Konsumsi per unit dihitung dengan membagi air yang dipakai dengan jumlah produk.'),
    makeQuestion('Menilai opsi paling kuat','Sebuah tim ingin mengurangi keterlambatan bus. Empat penyebab yang diduga adalah kemacetan, waktu naik penumpang, jeda pengemudi, dan kerusakan kendaraan. Survei awal hanya meminta penumpang menilai apakah bus “sering terlambat”.','Data yang paling berguna untuk memilih intervensi adalah …',[
      'Catatan waktu tiap segmen perjalanan, lama berhenti, pergantian pengemudi, dan gangguan kendaraan pada rute serta jam yang sama.',
      'Jumlah penumpang yang menyukai warna bus.',
      'Rata-rata usia penumpang seluruh kota.',
      'Jumlah halte yang dibangun sejak sepuluh tahun lalu.',
      'Pendapat satu pengemudi tentang rute paling sulit.'
    ],0,'Pengukuran terurai menurut sumber keterlambatan memungkinkan penyebab dominan dibedakan. Penilaian umum tidak cukup untuk menentukan jenis intervensi.'),
    makeQuestion('Rasio dan batas interpretasi','Di sebuah klinik, 18 dari 30 pasien yang datang sebelum pukul 09.00 selesai dilayani dalam 20 menit. Pada kelompok yang datang setelah pukul 09.00, 32 dari 80 pasien selesai dalam waktu yang sama.','Pernyataan paling akurat adalah …',[
      'Jumlah pasien cepat kelompok pagi lebih sedikit.',
      'Proporsi selesai cepat pada kelompok pagi 60%, sedangkan kelompok setelah pukul 09.00 40%; hubungan ini belum membuktikan waktu kedatangan sebagai penyebab.',
      'Semua pasien pagi selalu dilayani lebih cepat.',
      'Kelompok setelah pukul 09.00 memiliki mutu layanan dua kali lebih baik.',
      'Data tidak dapat dibandingkan karena jumlah kelompok berbeda.'
    ],1,'Proporsi masing-masing adalah 18/30 = 60% dan 32/80 = 40%. Perbedaan komposisi pasien atau jenis layanan masih dapat menjelaskan sebagian perbedaan.'),
    makeQuestion('Menyimpulkan dari urutan','Empat lokakarya dijadwalkan. Lokakarya R harus berlangsung sebelum S. T berlangsung setelah S. U tidak boleh menjadi sesi pertama.','Urutan yang memenuhi semua aturan adalah …',[
      'R–S–U–T','S–R–T–U','U–R–S–T','R–T–S–U','T–R–S–U'
    ],0,'R harus sebelum S dan T setelah S; U tidak boleh pertama. Hanya R–S–U–T memenuhi ketiga ketentuan.'),
    makeQuestion('Evaluasi pernyataan kausal','Sekolah menyediakan sarapan bagi siswa yang datang sebelum bel. Nilai rata-rata kelas naik dari 72 menjadi 76. Pada semester yang sama, guru mengganti metode mengajar dan jumlah siswa yang mengikuti ujian berbeda.','Kesimpulan terbaik adalah …',[
      'Sarapan menyebabkan kenaikan empat poin.',
      'Nilai rata-rata naik setelah program, tetapi kontribusi sarapan belum terpisah dari perubahan metode dan peserta.',
      'Metode mengajar tidak mungkin memengaruhi nilai.',
      'Siswa yang tidak sarapan pasti mendapat nilai lebih rendah.',
      'Program harus dihentikan karena data tidak sempurna.'
    ],1,'Kenaikan terjadi beriringan dengan beberapa perubahan. Evaluasi yang lebih baik memakai kelompok pembanding dan peserta yang sebanding, bukan atribusi tunggal.'),
    makeQuestion('Menggabungkan dua aturan','Untuk menjadi ketua tim, seseorang harus memiliki pengalaman minimal dua tahun. Jika terpilih, ketua wajib mengikuti orientasi. Lina memiliki pengalaman tiga tahun, tetapi belum diketahui apakah ia terpilih.','Pernyataan yang dapat dipastikan adalah …',[
      'Lina sudah mengikuti orientasi.',
      'Lina memenuhi syarat pengalaman, tetapi status kewajiban orientasinya bergantung pada apakah ia terpilih.',
      'Lina pasti menjadi ketua.',
      'Semua orang berpengalaman tiga tahun terpilih.',
      'Orientasi hanya untuk orang yang tidak berpengalaman.'
    ],1,'Pengalaman Lina melewati batas minimal, tetapi itu hanya syarat kelayakan. Aturan orientasi berlaku jika ia terpilih, dan informasi itu belum tersedia.'),
    makeQuestion('Membandingkan baseline','Dua desa menguji metode penyaringan air. Desa A berubah dari 40 menjadi 64 rumah memakai penyaring. Desa B berubah dari 10 menjadi 25 rumah. Tim menyatakan A lebih berhasil karena jumlah rumah akhir lebih besar.','Pernyataan yang paling informatif adalah …',[
      'A bertambah 24 rumah atau 60% dari awal; B bertambah 15 rumah atau 150%, sehingga ukuran keberhasilan perlu ditentukan.',
      'A paling berhasil menurut semua ukuran karena angka akhirnya terbesar.',
      'B tidak berhasil karena jumlah akhirnya lebih kecil.',
      'Kedua desa bertambah dengan persentase yang sama.',
      'Perubahan tidak dapat dinilai karena desa berbeda.'
    ],0,'A unggul pada kenaikan absolut, sedangkan B unggul pada kenaikan relatif. Kriteria keberhasilan harus dinyatakan sebelum menyimpulkan.'),
    makeQuestion('Menguji efek pengumuman','Jumlah pengunjung pameran meningkat pada hari setelah sekolah membagikan pengumuman. Pengunjung juga mendapat potongan harga hanya pada hari itu. Pengelola ingin mengetahui apakah pengumuman meningkatkan minat.','Perbandingan yang paling adil adalah …',[
      'Hari dengan pengumuman dan potongan harga dibandingkan dengan hari tanpa keduanya.',
      'Hari pengumuman dengan potongan dibandingkan dengan hari tanpa pengumuman tetapi tetap memakai harga yang sama, sambil menyamakan hari dan jam.',
      'Jumlah unggahan promosi di media sosial dibandingkan dengan jumlah tiket.',
      'Jumlah pengunjung hari terakhir dibandingkan dengan hari pertama tanpa konteks.',
      'Pendapat penyelenggara tentang keberhasilan acara.'
    ],1,'Untuk memisahkan efek pengumuman dari potongan harga, harga perlu sama pada kondisi pembanding. Hari dan jam juga sebaiknya setara.'),
    makeQuestion('Penalaran probabilistik','Sebuah kotak berisi 5 kartu merah dan 3 kartu biru. Satu kartu diambil, dicatat, lalu dikembalikan sebelum pengambilan berikutnya. Rafi mengambil kartu merah tiga kali berturut-turut.','Pernyataan yang benar adalah …',[
      'Pengambilan keempat pasti biru.',
      'Peluang merah pada pengambilan berikutnya tetap 5/8 jika pengembalian dilakukan.',
      'Peluang merah menjadi 2/5 karena tiga merah telah terambil.',
      'Kotak sekarang tidak memiliki kartu merah.',
      'Peluang biru pada pengambilan berikutnya nol.'
    ],1,'Kartu dikembalikan, sehingga komposisi kotak tetap 5 merah dan 3 biru. Pengambilan sebelumnya tidak mengubah peluang berikutnya.'),
    makeQuestion('Memilih simpulan terbatas','Sensor kualitas udara di tiga titik menunjukkan konsentrasi partikel tinggi pada pagi hari selama dua pekan. Dua titik berada dekat jalan, satu dekat dapur umum. Angin lebih lemah pada pagi pengukuran.','Simpulan yang paling dapat dipertanggungjawabkan adalah …',[
      'Kendaraan merupakan satu-satunya sumber partikel di semua titik.',
      'Konsentrasi tinggi berkaitan dengan kondisi pagi pada lokasi yang diamati; sumber dan pola umum perlu diuji dengan data tambahan.',
      'Dapur umum tidak menghasilkan partikel.',
      'Kualitas udara sepanjang tahun pasti buruk.',
      'Angin tidak berpengaruh pada sebaran partikel.'
    ],1,'Pengamatan terbatas pada tiga titik dan dua pekan serta melibatkan sumber emisi berbeda. Data menunjukkan kondisi yang diamati, bukan penyebab tunggal atau pola tahunan.'),
    makeQuestion('Kecukupan syarat','Untuk mengajukan dana proyek, kelompok harus memiliki proposal, persetujuan sekolah, dan dua penanggung jawab. Kelompok K memiliki proposal dan dua penanggung jawab, tetapi persetujuan sekolah belum dibahas.','Apa status pengajuan kelompok K?',[
      'Pasti diterima karena dua syarat sudah ada.',
      'Belum dapat dipastikan memenuhi seluruh syarat sampai persetujuan sekolah diketahui.',
      'Pasti ditolak karena memiliki dua penanggung jawab.',
      'Tidak memerlukan proposal.',
      'Diterima jika kelompok lain belum mendaftar.'
    ],1,'Syaratnya merupakan gabungan tiga unsur. Dua unsur terpenuhi, sedangkan satu belum diketahui; karena itu kelayakan belum dapat dipastikan.'),
    makeQuestion('Evaluasi bukti pembanding','Sebuah kampus mengubah sistem peminjaman buku. Waktu transaksi turun dari rata-rata 6 menit menjadi 4 menit. Pada saat bersamaan, jumlah petugas meja ditambah dari dua menjadi tiga.','Untuk mengetahui pengaruh sistem baru, apa langkah yang paling tepat?',[
      'Menguji sistem pada periode atau meja pembanding dengan jumlah petugas setara, lalu mencatat waktu transaksi dan jenis layanan.',
      'Menyimpulkan sistem baru menghemat dua menit karena terjadi lebih dahulu.',
      'Menghitung jumlah buku di rak tanpa mencatat transaksi.',
      'Mengurangi petugas setelah uji selesai tanpa mengukur ulang.',
      'Menggunakan hanya transaksi tercepat sebagai bukti.'
    ],0,'Jumlah petugas adalah faktor lain yang berubah. Perbandingan dengan tenaga kerja setara membantu memisahkan pengaruh sistem dari tambahan petugas.'),
    makeQuestion('Memilih pernyataan benar','Sebuah laporan menyatakan: (1) jumlah perjalanan kereta meningkat setelah jadwal ditambah; (2) tidak ada perubahan tarif; (3) kapasitas penumpang setiap kereta sama; (4) kenaikan penumpang pasti seluruhnya akibat jadwal.','Pilih pernyataan yang merupakan fakta dalam laporan, bukan simpulan kausal yang melampaui data.',[
      '(1) dan (2) saja','(1), (2), dan (3)','(2), (3), dan (4)','(1) dan (4) saja','Semua pernyataan'
    ],1,'Butir (1)–(3) disebut sebagai kondisi laporan. Butir (4) adalah klaim sebab-akibat yang belum dibuktikan hanya dengan urutan waktu.'),
    makeQuestion('Menyusun prioritas dari indikator','Tiga ruang baca dinilai dari kebisingan, ketersediaan kursi, dan jumlah kunjungan. Ruang A paling tenang tetapi kursi sering penuh. Ruang B memiliki kursi cukup dan kebisingan sedang. Ruang C jarang dikunjungi karena tangga menuju ruang itu rusak.','Jika tujuan program adalah memperluas akses, tindakan pertama paling langsung adalah …',[
      'Memperbaiki akses tangga ke ruang C dan kemudian mengukur perubahan pemanfaatannya.',
      'Menambah dekorasi di ruang A.',
      'Mengurangi kursi ruang B.',
      'Menutup ruang C karena kunjungan rendah.',
      'Menganggap kebisingan sebagai satu-satunya indikator akses.'
    ],0,'Hambatan fisik yang disebut secara langsung dapat menjelaskan rendahnya kunjungan C. Perbaikan lalu pemantauan menguji apakah akses menjadi lebih baik.'),
    makeQuestion('Sintesis bukti','Dalam percobaan penyimpanan benih, wadah kedap mempertahankan daya kecambah 82%, sedangkan wadah terbuka 68%. Sampel kedap disimpan pada rak bawah yang lebih sejuk; sampel terbuka berada dekat jendela.','Apa kelemahan utama simpulan bahwa wadah kedap meningkatkan daya kecambah?',[
      'Kondisi suhu dan paparan cahaya berbeda, sehingga pengaruh wadah bercampur dengan lokasi penyimpanan.',
      'Persentase tidak dapat digunakan untuk menilai benih.',
      'Jumlah daya kecambah harus lebih dari 100%.',
      'Benih tidak dapat disimpan dalam wadah.',
      'Rak bawah selalu lebih panas daripada jendela.'
    ],0,'Perlakuan wadah tidak diuji pada kondisi lingkungan sebanding. Suhu dan cahaya dapat memengaruhi hasil, sehingga lokasi perlu diacak atau disamakan.'),
    makeQuestion('Menilai generalisasi data kecil','Dalam uji coba aplikasi belajar, 9 dari 12 siswa menyelesaikan latihan lebih cepat setelah memakai fitur penanda waktu. Sekolah lain memiliki perangkat dan kualitas jaringan berbeda.','Pernyataan yang paling wajar adalah …',[
      'Fitur pasti mempercepat semua siswa di semua sekolah.',
      'Pada kelompok uji kecil ini, sebagian besar siswa menyelesaikan latihan lebih cepat; penerapan lebih luas masih perlu diuji.',
      'Tiga siswa yang tidak lebih cepat berarti aplikasi gagal seluruhnya.',
      'Kualitas jaringan tidak mungkin berpengaruh.',
      'Jumlah peserta tidak perlu dicantumkan.'
    ],1,'Data mendukung gambaran kelompok uji, tetapi sampel kecil dan kondisi sekolah lain berbeda. Simpulan universal akan melampaui cakupan bukti.'),
    makeQuestion('Menghubungkan premis','Semua dokumen yang memuat data pribadi harus disimpan dalam lemari terkunci. Berkas X tidak disimpan dalam lemari terkunci. Petugas menyatakan seluruh aturan penyimpanan dipatuhi.','Jika aturan dan pernyataan petugas benar, apa simpulan tentang Berkas X?',[
      'Berkas X pasti memuat data pribadi.',
      'Berkas X tidak memuat data pribadi.',
      'Berkas X pasti sudah dimusnahkan.',
      'Semua berkas tidak memuat data pribadi.',
      'Lemari terkunci tidak diperlukan.'
    ],1,'Kontrapositif aturan: jika suatu berkas memuat data pribadi, berkas harus terkunci. Karena X tidak terkunci dan aturan dipatuhi, X tidak termasuk berkas yang memuat data pribadi.'),
    makeQuestion('Menilai indikator keberhasilan','Sebuah program pelatihan mencatat 100 peserta mendaftar, 82 hadir pada sesi pertama, 60 menyelesaikan seluruh sesi, dan 18 mendapat pekerjaan dalam tiga bulan. Pengelola menyebut program sukses karena pendaftaran tinggi.','Indikator yang paling dekat dengan tujuan peningkatan peluang kerja adalah …',[
      'Jumlah pendaftar saja.',
      'Jumlah peserta yang bekerja, dibandingkan dengan peserta yang menyelesaikan pelatihan dan kondisi pembanding yang relevan.',
      'Jumlah kursi di ruang pelatihan.',
      'Jumlah brosur yang dibagikan.',
      'Jumlah instruktur yang hadir di sesi pertama.'
    ],1,'Pendaftaran adalah masukan, bukan hasil ketenagakerjaan. Hasil kerja perlu dilihat bersama penyelesaian program dan pembanding agar perubahan tidak keliru diatribusikan.'),
    makeQuestion('Membaca batas kesimpulan','Pada empat kelas, penggunaan kuis singkat sebelum pelajaran diikuti peningkatan skor rata-rata. Guru yang memilih memakai kuis juga lebih sering memberi latihan tambahan.','Pernyataan yang paling akurat adalah …',[
      'Kuis singkat terbukti sebagai penyebab tunggal peningkatan.',
      'Kuis dan latihan tambahan sama-sama mungkin berperan; desain perlu memisahkan kontribusi keduanya.',
      'Latihan tambahan pasti tidak berpengaruh.',
      'Peningkatan skor tidak pernah bermakna.',
      'Guru yang tidak memakai kuis tidak mengajar.'
    ],1,'Dua intervensi berubah bersama, sehingga pengaruh kuis tidak terisolasi. Perbandingan terkontrol atau pencatatan latihan diperlukan.'),
    makeQuestion('Menguji pola dengan batas','Sebuah panel surya menghasilkan energi 18, 22, 26, dan 30 kWh pada empat hari cerah berturut-turut. Hari kelima diperkirakan cerah, tetapi suhu diprediksi lebih tinggi dan efisiensi panel menurun saat panas berlebih.','Perkiraan yang paling bertanggung jawab adalah …',[
      'Pasti 34 kWh karena selisih selalu empat.',
      'Pola sebelumnya memberi acuan 34 kWh, tetapi kondisi suhu baru dapat mengubah hasil sehingga angka itu bukan kepastian.',
      'Pasti 30 kWh karena suhu meningkat.',
      'Tidak boleh membuat perkiraan apa pun.',
      'Energi hari kelima selalu nol.'
    ],1,'Ekstrapolasi pola selisih menghasilkan 34, tetapi informasi suhu memberi faktor baru yang dapat mengganggu pola. Perkiraan harus dinyatakan bersyarat.'),
    makeQuestion('Penalaran proporsional','Sebuah tim mengemas 360 bibit dalam 6 jam dengan laju tetap. Setelah dua jam, dua dari enam pekerja dialihkan ke tugas lain. Empat pekerja tersisa bekerja dengan laju per orang yang sama.','Jika laju tiap pekerja setara dan tidak ada jeda, berapa bibit seluruhnya selesai setelah 6 jam?',[
      '240','280','300','320','360'
    ],1,'Dua jam pertama laju tim 60 bibit per jam, menghasilkan 120. Empat pekerja berikutnya bekerja pada 2/3 laju, yaitu 40 per jam selama empat jam: 160. Totalnya 280 bibit.'
    ),
  ]),
  ppu:section('Pengetahuan dan Pemahaman Umum',20,15,'Makna kata, hubungan gagasan, inferensi, dan ketepatan simpulan.',[
    makeQuestion('Makna istilah dalam kebijakan','Dalam laporan transportasi, istilah “permintaan terpendam” dipakai untuk menyebut perjalanan yang sebenarnya ingin dilakukan warga, tetapi tidak terjadi karena layanan tidak tersedia atau terlalu sulit dijangkau. Penulis membedakannya dari jumlah penumpang yang tercatat, sebab angka penumpang hanya merekam orang yang berhasil menggunakan layanan.','Makna “permintaan terpendam” yang sesuai konteks adalah …',[
      'Jumlah perjalanan yang tercatat setelah layanan dibuka.',
      'Kebutuhan perjalanan yang tidak tampak dalam catatan pemakaian karena hambatan akses.',
      'Kapasitas kursi yang sengaja dikosongkan operator.',
      'Permintaan penumpang untuk menaikkan tarif.',
      'Perjalanan yang dilakukan tanpa tujuan tertentu.'
    ],1,'Teks menjelaskan bahwa perjalanan diinginkan tetapi tidak terjadi karena hambatan layanan. Karena itu, kebutuhan tersebut tidak tercermin dalam jumlah pengguna aktual.'),
    makeQuestion('Hubungan gagasan','Sebuah museum menyimpan artefak di ruang berkelembapan terkendali. Digitalisasi koleksi membantu peneliti memeriksa detail tanpa sering menyentuh benda asli. Namun, pemindaian tidak menggantikan konservasi fisik: perubahan warna, tekstur, dan struktur bahan tetap perlu dipantau langsung.','Hubungan kalimat kedua dan ketiga paling tepat adalah …',[
      'Kalimat ketiga memberi batas pada manfaat digitalisasi yang disebut sebelumnya.',
      'Kalimat ketiga menyatakan digitalisasi tidak berguna.',
      'Kalimat kedua menjelaskan sebab artefak menjadi rusak.',
      'Keduanya menyampaikan gagasan yang tidak berkaitan.',
      'Kalimat ketiga mengulang seluruh informasi kalimat kedua.'
    ],0,'Kalimat kedua menyebut manfaat akses digital, sedangkan kalimat ketiga menegaskan batasnya karena konservasi fisik tetap diperlukan.'),
    makeQuestion('Inferensi terbatas','Sebuah desa memasang papan penunjuk jalur evakuasi di tiga dusun. Setelah latihan, sebagian warga masih memilih jalan yang lebih pendek meskipun melewati lereng rawan longsor. Petugas kemudian mengadakan simulasi malam hari karena banyak warga mengaku belum pernah melihat papan saat gelap.','Simpulan paling kuat dari informasi tersebut adalah …',[
      'Semua warga menolak mengikuti jalur aman.',
      'Papan saja belum memastikan warga memahami dan dapat mengikuti jalur dalam kondisi berbeda.',
      'Jalur pendek selalu lebih aman daripada jalur evakuasi.',
      'Simulasi malam pasti menghilangkan risiko longsor.',
      'Warga tidak pernah menerima informasi kebencanaan.'
    ],1,'Perilaku latihan dan pengakuan warga menunjukkan bahwa keberadaan papan belum menjamin pemahaman maupun keterlihatan. Teks tidak menyatakan semua warga menolak.'),
    makeQuestion('Tujuan penulis','Sebuah artikel membahas penggunaan kecerdasan buatan untuk menyaring lamaran kerja. Penulis memaparkan bahwa sistem dapat mempercepat pemeriksaan berkas, tetapi data historis yang bias berpotensi mengulang ketimpangan. Ia mendorong audit berkala dan mekanisme sanggah bagi pelamar.','Tujuan utama penulis adalah …',[
      'Menolak seluruh penggunaan teknologi dalam rekrutmen.',
      'Menjelaskan manfaat sekaligus risiko sistem otomatis dan menawarkan pengawasan.',
      'Membuktikan bahwa semua perekrut sengaja melakukan diskriminasi.',
      'Menyarankan pelamar menghindari perusahaan besar.',
      'Membandingkan gaji semua pekerjaan.'
    ],1,'Artikel menyajikan efisiensi dan risiko bias, lalu merekomendasikan audit serta mekanisme sanggah. Sikapnya bersyarat, bukan penolakan total.'),
    makeQuestion('Makna kata dalam konteks','Dalam rapat perencanaan, fasilitator mengatakan keputusan perlu “inklusif”. Ia menjelaskan bahwa kelompok yang terdampak—termasuk penyandang disabilitas, pedagang kecil, dan warga yang tinggal jauh dari pusat—perlu mendapat kesempatan menyampaikan pengalaman sebelum rancangan ditetapkan.','“Inklusif” pada konteks tersebut berarti …',[
      'Keputusan dibuat cepat oleh kelompok ahli saja.',
      'Berbagai kelompok terdampak dilibatkan dan dipertimbangkan dalam proses.',
      'Semua usulan harus diterima tanpa penilaian.',
      'Rancangan hanya diberikan kepada warga pusat kota.',
      'Rapat dilaksanakan di ruang tertutup.'
    ],1,'Penjelasan setelah kata sasaran menyebut pelibatan kelompok yang beragam. Inklusif tidak berarti setiap usulan otomatis disetujui.'),
    makeQuestion('Menentukan informasi penentu','Sebuah laporan menyatakan bahwa pasar malam meningkatkan pendapatan pedagang. Data yang ditampilkan membandingkan omzet satu akhir pekan sebelum acara dengan satu akhir pekan saat acara. Pada akhir pekan acara, cuaca cerah dan bertepatan dengan hari libur nasional.','Informasi tambahan yang paling penting untuk menilai klaim adalah …',[
      'Perbandingan omzet pada beberapa periode sebanding, termasuk hari libur dan kondisi cuaca yang mirip.',
      'Jumlah lampu yang dipasang panitia.',
      'Warna seragam petugas pasar.',
      'Daftar seluruh makanan yang dijual.',
      'Jumlah pengunjung yang mengunggah foto.'
    ],0,'Hari libur dan cuaca dapat meningkatkan kunjungan secara terpisah dari pasar malam. Beberapa pembanding yang setara memperkuat penilaian perubahan omzet.'),
    makeQuestion('Simpulan argumentasi','Pengelola taman membangun jalur ramah kursi roda di sisi barat. Jalur itu memenuhi standar kemiringan, tetapi pintu masuknya sering tertutup kendaraan layanan. Warga meminta agar evaluasi akses tidak berhenti pada spesifikasi konstruksi.','Simpulan yang sejalan dengan argumen adalah …',[
      'Aksesibilitas perlu dinilai dari penggunaan nyata, termasuk keterbukaan pintu masuk, bukan hanya spesifikasi jalur.',
      'Standar teknis tidak pernah berguna.',
      'Kendaraan layanan harus dilarang di seluruh taman.',
      'Jalur barat pasti tidak dapat digunakan siapa pun.',
      'Warga meminta taman ditutup.'
    ],0,'Teks mengakui jalur memenuhi spesifikasi tetapi menyoroti hambatan operasional. Karena itu, evaluasi harus mencakup akses nyata.'),
    makeQuestion('Membaca batas istilah','Dalam kajian sejarah, “sumber primer” merujuk pada dokumen atau kesaksian yang berasal dari masa atau pelaku peristiwa yang diteliti. Buku sejarah yang ditulis puluhan tahun kemudian tetap berguna, tetapi biasanya merupakan sumber sekunder karena menafsirkan bukti terdahulu.','Pernyataan yang tepat berdasarkan teks adalah …',[
      'Semua buku sejarah merupakan sumber primer.',
      'Kesaksian pelaku dapat menjadi sumber primer, sedangkan buku retrospektif umumnya sumber sekunder.',
      'Sumber sekunder tidak boleh digunakan dalam penelitian.',
      'Sumber primer selalu bebas dari bias.',
      'Usia dokumen tidak berhubungan dengan klasifikasi sumber.'
    ],1,'Definisi dalam teks membedakan sumber berdasarkan kedekatan dengan peristiwa. Sumber primer pun tetap perlu dikritisi dan tidak otomatis bebas bias.'),
    makeQuestion('Memahami sikap penulis','Penulis menilai kerja jarak jauh mengurangi waktu perjalanan dan memperluas kesempatan bagi sebagian pekerja. Ia juga mencatat bahwa batas waktu kerja dapat kabur ketika pesan kantor masuk sepanjang malam. Menurutnya, kebijakan terbaik perlu memberi fleksibilitas sekaligus menetapkan jam keterhubungan yang jelas.','Sikap penulis terhadap kerja jarak jauh adalah …',[
      'Sepenuhnya menolak karena semua pekerja kehilangan waktu istirahat.',
      'Mendukung secara bersyarat dengan pengaturan batas kerja.',
      'Menganggap fleksibilitas tidak memiliki manfaat.',
      'Menyatakan semua pekerjaan harus dilakukan dari rumah.',
      'Tidak memiliki pandangan tentang topik.'
    ],1,'Penulis mengakui manfaat dan risiko, lalu mengusulkan aturan batas waktu. Ini menunjukkan dukungan bersyarat.'),
    makeQuestion('Pernyataan yang benar','Sebuah pusat arsip membuka koleksi digital. (1) Akses daring dapat membantu peneliti dari luar kota. (2) Koleksi digital otomatis menggantikan pemeriksaan keaslian dokumen. (3) Metadata membantu menemukan asal dan konteks berkas. (4) Salinan digital tidak memerlukan pencadangan.','Pilih pernyataan yang didukung prinsip pengelolaan arsip.',[
      '(1) dan (3).','(1), (2), dan (4).','(2) dan (3).','(1), (3), dan (4).','Semua pernyataan.'
    ],0,'Akses daring membantu jangkauan, metadata membantu penelusuran. Salinan digital tidak otomatis membuktikan keaslian dan tetap memerlukan pencadangan.'),
    makeQuestion('Makna ungkapan','Dalam editorial, kebijakan subsidi disebut “pisau bermata dua”: membantu rumah tangga berpendapatan rendah, tetapi dapat mendorong konsumsi berlebih apabila tidak disertai pengawasan.','Ungkapan tersebut menunjukkan bahwa kebijakan …',[
      'selalu merugikan semua pihak.',
      'memiliki manfaat sekaligus potensi dampak negatif.',
      'tidak memiliki tujuan yang jelas.',
      'hanya menguntungkan produsen.',
      'harus dihentikan tanpa evaluasi.'
    ],1,'Konteks menyebut manfaat dan risiko. Ungkapan itu menandai konsekuensi ganda, bukan penilaian bahwa kebijakan sepenuhnya buruk.'),
    makeQuestion('Menilai dukungan bukti','Sebuah tulisan menyebut kebun sekolah meningkatkan kepedulian lingkungan. Bukti yang dikemukakan ialah 70% siswa mengikuti kegiatan panen dan beberapa siswa membawa pulang bibit. Tidak ada pengukuran sikap sebelum program atau kelompok pembanding.','Penilaian paling tepat adalah …',[
      'Bukti menunjukkan partisipasi, tetapi belum cukup untuk memastikan perubahan kepedulian disebabkan kebun sekolah.',
      'Kepedulian pasti meningkat 70%.',
      'Tidak ada siswa yang tertarik pada lingkungan.',
      'Kelompok pembanding tidak berguna untuk evaluasi.',
      'Membawa bibit membuktikan perubahan sikap jangka panjang.'
    ],0,'Kegiatan panen dan membawa bibit adalah indikator partisipasi. Untuk klaim perubahan sikap diperlukan pengukuran sikap dan pembanding yang relevan.'),
    makeQuestion('Hubungan sebab dan akibat','Sebuah kota menambah ruang terbuka di kawasan padat. Setelahnya, kunjungan keluarga meningkat. Pada periode yang sama, layanan bus baru dibuka dan pusat kuliner berpindah ke dekat taman.','Kalimat yang paling cermat untuk laporan adalah …',[
      'Ruang terbuka sendirian menyebabkan seluruh kenaikan kunjungan.',
      'Kunjungan meningkat setelah beberapa perubahan kawasan; kontribusi tiap perubahan perlu diteliti lebih lanjut.',
      'Layanan bus menurunkan jumlah keluarga.',
      'Pusat kuliner tidak berkaitan dengan kunjungan.',
      'Taman tidak memiliki fungsi sosial.'
    ],1,'Beberapa intervensi berlangsung bersamaan. Laporan sebaiknya menyatakan perubahan yang diamati tanpa mengatribusikan seluruh dampak pada satu faktor.'),
    makeQuestion('Menemukan asumsi','Sebuah opini menyatakan bahwa semua rapat warga sebaiknya dilakukan daring karena lebih banyak orang dapat bergabung. Argumen itu mengutip pengalaman satu kota dengan akses internet yang tinggi.','Asumsi yang paling perlu diuji adalah …',[
      'Semua warga memiliki perangkat dan koneksi yang cukup untuk berpartisipasi daring.',
      'Rapat warga membutuhkan agenda.',
      'Sebagian warga tinggal di kota.',
      'Internet dapat digunakan untuk mengirim pesan.',
      'Rapat dapat dilakukan pada malam hari.'
    ],0,'Manfaat partisipasi daring bergantung pada akses perangkat dan jaringan. Pengalaman kota dengan konektivitas tinggi belum tentu berlaku di semua wilayah.'),
    makeQuestion('Merangkum gagasan','Sebuah artikel menjelaskan bahwa pasar tradisional bukan hanya tempat transaksi. Hubungan langganan membantu pedagang memahami kebutuhan pelanggan, sementara ruang pasar menjadi tempat bertukar informasi. Namun, perubahan tata ruang dan biaya sewa dapat menggeser pedagang kecil.','Ringkasan paling tepat adalah …',[
      'Pasar hanya berfungsi sebagai tempat menjual barang.',
      'Pasar memiliki fungsi ekonomi dan sosial yang perlu dipertimbangkan saat penataan, terutama agar pedagang kecil tidak tersisih.',
      'Biaya sewa tidak memengaruhi pedagang.',
      'Semua perubahan tata ruang harus ditolak.',
      'Hubungan pelanggan menghambat transaksi.'
    ],1,'Ringkasan mencakup fungsi transaksi dan sosial serta risiko penggusuran pedagang kecil. Opsi lain menghilangkan atau membalik salah satu gagasan.'),
    makeQuestion('Konsistensi istilah','Dalam laporan, “aksesibilitas” didefinisikan sebagai kemudahan orang mencapai dan menggunakan layanan. Bagian berikutnya hanya mencantumkan jarak rumah ke gedung, tanpa mengukur jadwal, biaya, atau hambatan fisik.','Kelemahan pengukuran tersebut adalah …',[
      'Jarak tidak pernah relevan dalam aksesibilitas.',
      'Ukuran hanya mencakup kedekatan geografis, padahal definisi juga meliputi kemampuan menggunakan layanan.',
      'Biaya dan jadwal selalu sama untuk semua orang.',
      'Gedung tidak dapat dikunjungi warga.',
      'Aksesibilitas hanya dapat diukur dengan wawancara.'
    ],1,'Definisi mencakup mencapai dan menggunakan layanan. Jarak saja tidak menangkap biaya, jadwal, dan hambatan fisik yang memengaruhi penggunaan.'),
    makeQuestion('Menilai inferensi','Sebuah komunitas melaporkan bahwa setelah lokakarya pengelolaan sampah, lebih banyak rumah memilah sisa makanan. Tim belum mencatat perubahan aturan pengangkutan yang juga dimulai pada minggu yang sama.','Pernyataan yang paling tepat adalah …',[
      'Lokakarya pasti menjadi penyebab tunggal perubahan.',
      'Pemilahan meningkat setelah lokakarya, tetapi perubahan layanan angkut juga mungkin berperan.',
      'Aturan angkut tidak memengaruhi perilaku warga.',
      'Semua rumah telah memilah sampah.',
      'Lokakarya tidak mungkin berpengaruh.'
    ],1,'Urutan waktu memberi asosiasi, tetapi kebijakan angkut yang berubah bersamaan adalah penjelasan alternatif yang perlu diuji.'),
    makeQuestion('Ketepatan pernyataan','Sebuah artikel menyebut “data terbuka” sebagai data yang dapat diakses dan digunakan kembali dengan ketentuan yang jelas. Berkas yang dapat diunduh tetapi formatnya terkunci dan lisensinya tidak diketahui belum tentu memenuhi prinsip tersebut.','Simpulan yang tepat adalah …',[
      'Setiap berkas unduhan otomatis merupakan data terbuka.',
      'Keterbukaan mencakup akses dan kemungkinan penggunaan kembali, bukan sekadar tombol unduh.',
      'Lisensi tidak diperlukan untuk data publik.',
      'Format terkunci memudahkan pengolahan otomatis.',
      'Data terbuka berarti semua informasi pribadi harus dipublikasikan.'
    ],1,'Definisi mencakup akses serta penggunaan kembali dengan ketentuan. Unduhan saja tidak menjamin interoperabilitas atau hak penggunaan.'),
    makeQuestion('Pernyataan benar dari bacaan','Perpustakaan membuat katalog digital. (1) Katalog membantu penelusuran koleksi. (2) Metadata dapat mencatat pencipta dan tahun. (3) Semua isi buku otomatis tersedia dalam katalog. (4) Katalog tidak perlu diperbarui setelah koleksi berubah.','Pernyataan yang benar adalah …',[
      '(1) dan (2).','(1), (2), dan (3).','(2) dan (4).','(1), (3), dan (4).','Semua benar.'
    ],0,'Katalog membantu penelusuran dan metadata dapat menyimpan informasi deskriptif. Katalog tidak otomatis memuat isi lengkap dan perlu diperbarui.'),
  ]),
  pbm:section('Pemahaman Bacaan dan Menulis',20,25,'Kepaduan, ketepatan kalimat, penyuntingan, dan organisasi gagasan.',[
    makeQuestion('Kalimat efektif','Dalam laporan kegiatan tertulis: “Para peserta-peserta yang hadir diminta untuk mengisi formulir terlebih dahulu sebelum memasuki ruangan.”','Perbaikan paling efektif tanpa mengubah maksud adalah …',[
      'Peserta yang hadir diminta mengisi formulir sebelum memasuki ruangan.',
      'Para peserta-peserta hadir diminta untuk formulir terlebih dahulu sebelum ruangan.',
      'Peserta-peserta yang hadir diminta agar untuk mengisi formulir terlebih dahulu.',
      'Para peserta yang hadir diminta untuk terlebih dahulu sebelum memasuki ruangan mengisi formulir.',
      'Yang hadir para peserta diminta mengisi terlebih dahulu formulir sebelum ruangan.'
    ],0,'Bentuk “para peserta-peserta” mengulang penanda jamak, sementara “diminta untuk” dapat dipadatkan menjadi “diminta”. Susunan opsi pertama mempertahankan urutan tindakan dengan jelas.'),
    makeQuestion('Kepaduan antarkalimat','(1) Pengelola memasang penampung air hujan di atap gedung. (2) Air yang terkumpul digunakan untuk menyiram taman saat musim kering. (3) ________. (4) Dengan cara itu, pemakaian air bersih untuk perawatan ruang hijau dapat dikurangi.','Kalimat yang paling padu untuk mengisi bagian rumpang adalah …',[
      'Sistem tersebut dilengkapi saringan sederhana agar daun dan kotoran tidak ikut masuk ke penampung.',
      'Gedung itu memiliki beberapa ruang rapat yang digunakan setiap pekan.',
      'Musim kering biasanya berlangsung pada bulan-bulan tertentu.',
      'Pengelola taman juga mengadakan lomba fotografi.',
      'Air bersih dapat dibeli melalui berbagai ukuran galon.'
    ],0,'Kalimat saringan menjelaskan cara kerja penampung sebelum kalimat simpulan menyebut pengurangan pemakaian air. Opsi lain tidak membangun hubungan dengan sistem yang dijelaskan.'),
    makeQuestion('Mengurutkan gagasan','(1) Setelah data terkumpul, tim memeriksa apakah catatan ganda telah dihapus. (2) Mula-mula petugas mencatat suhu di titik yang telah ditentukan. (3) Hasil pengukuran kemudian dimasukkan ke tabel bersama waktu dan kondisi cuaca. (4) Baru setelah pemeriksaan itu, tim membandingkan pola antarlokasi.','Urutan paling logis adalah …',[
      '2–3–1–4','1–2–4–3','3–2–1–4','2–1–3–4','4–1–3–2'
    ],0,'Pengukuran dilakukan lebih dulu, lalu dicatat. Setelah data terkumpul dan diperiksa dari duplikasi, pola antarlokasi dapat dibandingkan.'),
    makeQuestion('Ketepatan konjungsi','“Kawasan itu memiliki banyak sumur resapan. ________, genangan masih muncul karena saluran di hilir tersumbat.”','Konjungsi yang paling tepat untuk menunjukkan pertentangan adalah …',[
      'Selain itu','Oleh karena itu','Namun','Kemudian','Bahkan'
    ],2,'Kalimat kedua berlawanan dengan dugaan bahwa banyak sumur resapan akan menghilangkan genangan. “Namun” menandai pertentangan tersebut.'),
    makeQuestion('Menghindari rujukan ambigu','“Rina mengirim berkas kepada Maya setelah ia memperbaikinya.” Kalimat ini tidak jelas karena “ia” dapat merujuk kepada Rina atau Maya. Maksud penulis: Rina memperbaiki berkas sebelum mengirimkannya.','Perbaikan yang paling jelas adalah …',[
      'Setelah memperbaiki berkas, Rina mengirimkannya kepada Maya.',
      'Rina mengirim berkas kepada Maya setelah ia memperbaiki.',
      'Berkas dikirim Rina setelah Maya mengirimkannya.',
      'Setelah berkas memperbaiki Rina, Maya mengirim kepada Rina.',
      'Rina dan Maya memperbaiki setelah berkas dikirim.'
    ],0,'Subjek yang melakukan perbaikan disebut langsung, dan kata “-nya” merujuk pada berkas. Dengan demikian, urutan dan pelaku tindakan tidak ambigu.'),
    makeQuestion('Memilih kalimat utama','Paragraf: “Sebagian sekolah mulai menyediakan tempat pengisian ulang air minum. Siswa membawa botol sendiri dan mengisinya sesuai kebutuhan. Kebijakan ini mengurangi pembelian air kemasan, tetapi keberhasilannya bergantung pada kebersihan dispenser dan ketersediaan air.”','Kalimat utama yang paling mewakili paragraf adalah …',[
      'Dispenser sekolah harus dibersihkan setiap hari.',
      'Tempat pengisian ulang dapat mengurangi pembelian air kemasan, dengan syarat fasilitasnya terawat dan tersedia.',
      'Semua siswa telah membawa botol sendiri.',
      'Air kemasan tidak lagi dijual di sekolah.',
      'Sekolah sebaiknya melarang semua minuman.'
    ],1,'Kalimat ini merangkum kebijakan, manfaat, dan syarat keberhasilannya. Opsi lain terlalu sempit atau menambahkan informasi yang tidak dinyatakan.'),
    makeQuestion('Menghapus kalimat sumbang','(1) Pusat data menyimpan salinan dokumen penting di dua lokasi. (2) Pemisahan lokasi mengurangi risiko kehilangan seluruh berkas akibat satu kejadian. (3) Petugas menguji pemulihan data secara berkala. (4) Gedung pusat data memiliki kantin di lantai dasar. (5) Pengujian memastikan salinan dapat dipakai saat dibutuhkan.','Kalimat yang paling sumbang adalah …',[
      '(1)','(2)','(3)','(4)','(5)'
    ],3,'Kalimat (4) membahas fasilitas gedung, bukan pencadangan dan pemulihan data. Kalimat lain membentuk uraian yang padu tentang perlindungan dokumen.'),
    makeQuestion('Memperbaiki kalimat tidak logis','“Karena hujan deras, maka pertandingan ditunda sehingga lapangan tetap basah.” Penulis ingin menyatakan bahwa hujan menyebabkan penundaan dan kondisi lapangan menjadi alasan tambahan.','Perbaikan yang paling logis adalah …',[
      'Pertandingan ditunda karena hujan deras dan kondisi lapangan yang basah.',
      'Karena hujan deras maka lapangan sehingga pertandingan ditunda basah.',
      'Hujan deras, pertandingan ditunda, lapangan tetap basah karena itu.',
      'Lapangan basah menunda hujan deras dan pertandingan.',
      'Pertandingan ditunda agar hujan deras terjadi di lapangan.'
    ],0,'Opsi pertama menyatakan dua alasan yang selaras dengan maksud penulis dan menghilangkan hubungan sebab-akibat yang rancu.'),
    makeQuestion('Menentukan transisi','Sebuah paragraf menjelaskan bahwa sistem reservasi daring mempercepat pencatatan. Paragraf berikutnya membahas pengguna lanjut usia yang kesulitan mengisi formulir digital tanpa bantuan.','Transisi yang paling sesuai untuk membuka paragraf kedua adalah …',[
      'Dengan demikian, semua warga langsung memperoleh manfaat yang sama.',
      'Meski demikian, kemudahan tersebut belum dirasakan merata oleh semua pengguna.',
      'Sebagai contoh, pencatatan menjadi lebih cepat.',
      'Di samping itu, formulir memiliki beberapa warna.',
      'Oleh sebab itu, reservasi daring harus selalu digunakan.'
    ],1,'Paragraf kedua membatasi klaim manfaat dengan menunjukkan kelompok yang menghadapi hambatan. “Meski demikian” menandai kontras.'),
    makeQuestion('Memadatkan kalimat','“Dalam rangka untuk meningkatkan mutu layanan, pihak pengelola melakukan evaluasi terhadap layanan yang diberikan kepada para pengguna.”','Bentuk paling hemat dan tetap baku adalah …',[
      'Untuk meningkatkan mutu, pengelola mengevaluasi layanan bagi pengguna.',
      'Dalam rangka meningkatkan mutu layanan yang diberikan, evaluasi dilakukan kepada pengguna oleh pengelola.',
      'Pengelola melakukan evaluasi dalam rangka untuk mutu layanan para pengguna.',
      'Layanan kepada pengguna dievaluasi untuk dalam rangka meningkatkan mutu yang diberikan.',
      'Pihak pengelola melakukan evaluasi terhadap para layanan pengguna.'
    ],0,'Frasa berulang “dalam rangka untuk” dipadatkan menjadi “untuk”, sedangkan “melakukan evaluasi terhadap” diringkas menjadi “mengevaluasi”.'),
    makeQuestion('Memperbaiki paralelisme','“Program itu bertujuan meningkatkan kemampuan membaca, penulisan laporan, dan agar siswa mampu berdiskusi.”','Perbaikan paralel paling tepat adalah …',[
      'Program itu bertujuan meningkatkan kemampuan membaca, menulis laporan, dan berdiskusi.',
      'Program itu bertujuan membaca, penulisan laporan, dan agar berdiskusi.',
      'Program itu bertujuan untuk membaca, laporan ditulis, dan diskusi siswa.',
      'Program itu bertujuan meningkatkan kemampuan membaca, laporan, serta siswa berdiskusi.',
      'Program itu bertujuan agar membaca, menulis laporan, dan diskusi.'
    ],0,'Ketiga unsur disusun sebagai kata kerja yang sejajar: membaca, menulis, dan berdiskusi. Bentuk ini juga mempertahankan makna tujuan program.'),
    makeQuestion('Memilih urutan paragraf','(1) Setelah itu, warga dapat memeriksa laporan penggunaan dana melalui papan informasi. (2) Kelurahan mengumumkan rencana perbaikan jalan sebelum pekerjaan dimulai. (3) Selama pengerjaan, petugas mencatat perubahan biaya dan jadwal. (4) Catatan akhir dibandingkan dengan rencana awal.','Urutan yang membangun proses kronologis adalah …',[
      '2–3–4–1','1–2–3–4','3–2–1–4','2–1–4–3','4–3–2–1'
    ],0,'Rencana diumumkan sebelum pekerjaan, perubahan dicatat saat pekerjaan, hasil dibandingkan setelah selesai, lalu laporan dibuka kepada warga.'),
    makeQuestion('Kohesi rujukan','“Pemerintah membangun dua jembatan kecil di jalur desa. Fasilitas itu mempersingkat perjalanan siswa saat hujan.”','Fungsi frasa “fasilitas itu” adalah …',[
      'Mengacu pada dua jembatan kecil yang disebut pada kalimat sebelumnya.',
      'Memperkenalkan fasilitas lain yang belum disebut.',
      'Mengacu pada perjalanan siswa.',
      'Menggantikan kata pemerintah.',
      'Menunjukkan sebab hujan turun.'
    ],0,'Frasa demonstratif “fasilitas itu” merujuk pada dua jembatan kecil. Rujukan tersebut menghubungkan kalimat dan mencegah pengulangan.'),
    makeQuestion('Penyuntingan ejaan','Kalimat laporan: “Kegiatan di laksanakan di ruang rapat utama, pada hari Senin.”','Perbaikan ejaan dan tanda baca yang tepat adalah …',[
      'Kegiatan dilaksanakan di ruang rapat utama pada hari Senin.',
      'Kegiatan di-laksanakan di ruang rapat utama pada hari senin.',
      'Kegiatan dilaksanakan, diruang rapat utama pada hari Senin.',
      'Kegiatan di laksanakan diruang rapat utama pada hari senin.',
      'Kegiatan dilaksanakan di ruang rapat utama, pada Hari Senin.'
    ],0,'Awalan di- pada kata kerja ditulis serangkai, sedangkan kata depan di pada tempat ditulis terpisah. Keterangan waktu tidak perlu dipisahkan koma.'),
    makeQuestion('Mengisi kalimat simpulan','Survei pengunjung menunjukkan bahwa jalur teduh dipilih lebih sering pada siang hari. Namun, pada pagi hari, jalur terpendek tetap menjadi pilihan utama. ________.','Simpulan yang paling sesuai untuk melengkapi paragraf adalah …',[
      'Pilihan rute berubah menurut kondisi waktu, sehingga rancangan jalur perlu mempertimbangkan kenyamanan sekaligus jarak.',
      'Semua pengunjung selalu memilih jalur teduh.',
      'Pengunjung tidak memperhatikan kondisi jalur.',
      'Jalur terpendek harus ditutup pada siang hari.',
      'Survei tidak dapat digunakan untuk memahami pilihan.'
    ],0,'Data menunjukkan preferensi berbeda menurut waktu. Simpulan tersebut menggabungkan kedua temuan tanpa membuat klaim universal.'),
    makeQuestion('Memilih kalimat pembuka','Sebuah paragraf berikutnya membahas cara mengukur kualitas suara rekaman, membandingkan tingkat kebisingan latar, dan mengulang pengukuran pada jarak tetap.','Kalimat pembuka paling tepat adalah …',[
      'Penilaian kualitas rekaman perlu menggunakan prosedur yang konsisten agar hasil antarsesi dapat dibandingkan.',
      'Beberapa alat rekaman memiliki bentuk yang menarik.',
      'Suara manusia dapat terdengar berbeda bagi setiap orang.',
      'Pengukuran dilakukan setelah seluruh alat disimpan.',
      'Musik memiliki beragam genre.'
    ],0,'Rincian setelahnya menjelaskan prosedur konsisten untuk perbandingan. Kalimat pembuka tersebut menaungi pengukuran jarak, kebisingan, dan pengulangan.'),
    makeQuestion('Memilah fakta dan opini','Kalimat dalam laporan: “Sebanyak 43 dari 50 lampu koridor berfungsi saat pemeriksaan hari Selasa. Kondisi penerangan itu sangat memuaskan dan patut menjadi contoh bagi semua gedung.”','Bagian yang berupa penilaian subjektif adalah …',[
      'Sebanyak 43 dari 50 lampu berfungsi.',
      'Pemeriksaan dilakukan hari Selasa.',
      'Kondisi penerangan sangat memuaskan dan patut menjadi contoh.',
      'Lampu berada di koridor.',
      'Jumlah lampu yang diperiksa 50.'
    ],2,'Pernyataan jumlah dan waktu merupakan data yang dapat diverifikasi. “Sangat memuaskan” dan “patut menjadi contoh” menyatakan evaluasi penulis.'),
    makeQuestion('Menghilangkan pengulangan makna','“Para siswa bekerja sama secara kolaboratif untuk menyusun peta bersama-sama.”','Perbaikan paling ringkas adalah …',[
      'Siswa bekerja sama menyusun peta.',
      'Para siswa bekerja sama secara kolaboratif bersama-sama menyusun peta.',
      'Siswa menyusun peta dengan kerja sama kolaboratif bersama.',
      'Peta disusun para siswa secara bersama dan kolaboratif bekerja.',
      'Para siswa melakukan kerja bersama secara bersama-sama.'
    ],0,'Kata “bekerja sama”, “kolaboratif”, dan “bersama-sama” mengulang gagasan. Satu ungkapan kerja sama cukup untuk menyampaikan maksud.'),
    makeQuestion('Pernyataan benar dalam penyuntingan','Penyunting memperhatikan kalimat: (1) subjek dan predikat harus jelas; (2) semua kalimat panjang pasti tidak efektif; (3) kata penghubung harus sesuai hubungan gagasan; (4) pengulangan dapat dipakai jika memberi penekanan yang beralasan.','Pilih semua prinsip yang tepat.',[
      'Pernyataan (1).','Pernyataan (2).','Pernyataan (3).','Pernyataan (1), (3), dan (4).','Semua pernyataan.'
    ],[0,2,3],'Kalimat panjang tidak otomatis tidak efektif; yang dinilai ialah kejelasan dan ketepatan. Kejelasan struktur, konjungsi sesuai, dan pengulangan berfungsi dapat diterima.'),
  ]),
  pk:section('Pengetahuan Kuantitatif',20,20,'Matematika teknis: aljabar, fungsi, geometri, data, dan peluang.',[
    makeQuestion('Persamaan rasional','Untuk x ≠ 2, persamaan (x² − 4)/(x − 2) = 7 diberikan.','Nilai x yang memenuhi persamaan adalah …',[
      '3','4','5','6','7'
    ],2,'Faktorkan x²−4=(x−2)(x+2). Karena x≠2, ruas kiri menjadi x+2. Maka x+2=7, sehingga x=5.'),
    makeQuestion('Fungsi komposisi','Diberikan f(x)=2x−3 dan g(x)=x²+1.','Nilai (g∘f)(2) adalah …',[
      '2','3','5','10','17'
    ],0,'f(2)=1, kemudian g(1)=1²+1=2.'),
    makeQuestion('Akar persamaan kuadrat','Persamaan x²−7x+10=0 memiliki akar r dan s.','Nilai rs adalah …',[
      '5','7','10','−7','−10'
    ],2,'Menurut rumus Vieta, hasil kali akar persamaan kuadrat x²+bx+c=0 adalah c/a. Jadi rs=10.'),
    makeQuestion('Nilai mutlak','Selesaikan |2x−5|<3 pada bilangan real.','Himpunan penyelesaiannya adalah …',[
      '1<x<4','x<1 atau x>4','−1<x<4','1≤x≤4','x>1'
    ],0,'−3<2x−5<3. Tambahkan 5 menjadi 2<2x<8, lalu bagi 2: 1<x<4.'),
    makeQuestion('Eksponen','Jika 3^(x+1)=81 dan 81=3⁴.','Nilai x adalah …',[
      '1','2','3','4','5'
    ],2,'3^(x+1)=3⁴ sehingga x+1=4 dan x=3.'),
    makeQuestion('Logaritma','Untuk x>0, log₂(x)+log₂(x−2)=3.','Nilai x yang memenuhi adalah …',[
      '2','3','4','5','6'
    ],2,'Gabungkan menjadi log₂(x(x−2))=3, maka x²−2x=8. Akar persamaan adalah 4 dan −2; syarat x>2 menyisakan x=4.'),
    makeQuestion('Sistem persamaan linear','Diketahui 2x+y=11 dan x−y=1.','Nilai x+y adalah …',[
      '6','7','8','9','10'
    ],1,'Dari x−y=1 diperoleh y=x−1. Substitusi ke 2x+y=11 memberi 3x−1=11, jadi x=4 dan y=3. Maka x+y=7.'),
    makeQuestion('Pertidaksamaan kuadrat','Tentukan daerah x yang memenuhi (x−1)(x−5)≤0.','Himpunan penyelesaian adalah …',[
      'x≤1 atau x≥5','1≤x≤5','1<x<5','x<1','x>5'
    ],1,'Akar batasnya 1 dan 5. Parabola berkoefisien utama positif bernilai tidak positif di antara kedua akar, termasuk batas.'),
    makeQuestion('Suku barisan','Barisan aritmetika memiliki suku pertama 7 dan beda −3.','Suku ke-12 adalah …',[
      '−29','−26','−23','−20','−17'
    ],1,'U₁₂=7+(12−1)(−3)=7−33=−26.'),
    makeQuestion('Jumlah geometri','Deret geometri 5+10+20+… memiliki enam suku.','Jumlah enam suku pertamanya adalah …',[
      '155','255','315','320','405'
    ],2,'Enam sukunya 5, 10, 20, 40, 80, dan 160. Jumlahnya 315.'),
    makeQuestion('Domain fungsi akar','Fungsi h(x)=√(5−2x)/(x−1) terdefinisi pada bilangan real.','Syarat domain x adalah …',[
      'x≤5/2 dan x≠1','x≥5/2','x<1','x≤1','semua bilangan real'
    ],0,'Radikan harus 5−2x≥0 sehingga x≤5/2. Penyebut tidak boleh nol, jadi x≠1.'),
    makeQuestion('Transformasi grafik','Grafik y=x² digeser 3 satuan ke kanan dan 2 satuan ke bawah.','Persamaan grafik hasil transformasi adalah …',[
      'y=(x+3)²+2','y=(x−3)²−2','y=(x−2)²−3','y=x²−5','y=(x+3)²−2'
    ],1,'Geser kanan mengganti x dengan x−3, lalu geser turun mengurangi 2. Hasilnya y=(x−3)²−2.'),
    makeQuestion('Luas segitiga koordinat','Titik A(1,2), B(7,2), dan C(4,8) membentuk segitiga.','Luas segitiga ABC adalah …',[
      '12','15','18','24','36'
    ],2,'Panjang alas AB=6 dan tinggi dari C ke garis y=2 adalah 6. Luas=½×6×6=18.'),
    makeQuestion('Lingkaran','Sebuah lingkaran berpusat di (2,−1) dan berjari-jari 5.','Persamaan lingkaran tersebut adalah …',[
      '(x−2)²+(y+1)²=25','(x+2)²+(y−1)²=25','(x−2)²+(y−1)²=5','(x+2)²+(y+1)²=25','x²+y²=25'
    ],0,'Bentuk standar berpusat (a,b) berjari-jari r adalah (x−a)²+(y−b)²=r². Substitusi a=2, b=−1, r=5.'),
    makeQuestion('Trigonometri','Pada segitiga siku-siku, sisi di depan sudut θ adalah 8 dan sisi miring 17.','Nilai cos θ adalah …',[
      '8/17','15/17','8/15','17/15','15/8'
    ],1,'Sisi samping diperoleh dari √(17²−8²)=√225=15. Cosinus adalah sisi samping dibagi sisi miring, yaitu 15/17.'),
    makeQuestion('Determinan matriks','Matriks A=[[3,2],[5,4]].','Determinan A adalah …',[
      '−2','−1','2','5','22'
    ],2,'Determinan matriks 2×2 adalah ad−bc=3×4−2×5=2.'),
    makeQuestion('Peluang kombinatorial','Sebuah kode terdiri atas tiga digit berbeda yang dipilih dari {1,2,3,4,5}.','Banyak kode yang nilainya lebih dari 300 adalah …',[
      '24','30','36','40','48'
    ],2,'Digit pertama dapat 3,4,5 (3 pilihan). Dua posisi berikutnya diisi 4×3 cara, jadi 3×12=36.'),
    makeQuestion('Statistik kuartil','Data terurut: 2, 4, 5, 7, 9, 10, 13, 16. Dengan metode median separuh data.','Kuartil bawah Q1 adalah …',[
      '3','4','4,5','5','6'
    ],2,'Separuh bawah adalah 2, 4, 5, 7. Mediannya (4+5)/2=4,5.'),
    makeQuestion('Peluang bersyarat','Dalam kotak terdapat 4 bola putih dan 3 hitam. Dua bola diambil berturut-turut tanpa pengembalian. Diketahui bola pertama putih.','Peluang bola kedua hitam adalah …',[
      '2/5','3/7','1/2','4/7','2/3'
    ],2,'Setelah satu bola putih diambil, tersisa 3 bola hitam dari 6 bola. Peluangnya 3/6=1/2.'),
    makeQuestion('Identitas aljabar','Diketahui dua bilangan real a dan b memenuhi a+b=9 serta ab=14. Tanpa mencari nilai a dan b satu per satu, tentukan a²+b².','Nilai a²+b² adalah …',[
      '39','43','53','67','81'
    ],2,'a²+b²=(a+b)²−2ab=81−28=53.'),
  ]),
  lbi:section('Literasi dalam Bahasa Indonesia',30,42.5,'Memahami, menilai, dan merefleksi bacaan dalam beragam konteks.',[
    makeQuestion('Inferensi dari bacaan',''+lbiTeks1,'Mengapa tim tidak langsung menyatakan bunyi mesin menyebabkan ikan menjauh?',[
      'Rekaman tidak dapat merekam suara di bawah air.',
      'Beberapa sumber bunyi dan perubahan arus dapat memengaruhi pengamatan, sehingga penyebab perlu dipisahkan.',
      'Nelayan menolak semua pengukuran ilmiah.',
      'Jumlah perjalanan nelayan selalu sama.',
      'Alat perekam hanya dipasang pada malam hari.'
    ],1,'Tim mencatat sumber bunyi lain, keadaan pasang, dan perubahan arus. Faktor-faktor tersebut dapat menjelaskan pola tangkapan tanpa menjadikan mesin sebagai penyebab tunggal.'),
    makeQuestion('Makna istilah dalam konteks',''+lbiTeks1,'Dalam laporan, “hasil tangkapan per perjalanan” dipisahkan dari “total ikan yang dibawa pulang”. Pemisahan itu terutama mencegah …',[
      'nelayan mencatat jenis ikan yang berbeda.',
      'penurunan jumlah perjalanan disalahartikan sebagai penurunan ketersediaan ikan.',
      'tim mengukur kedalaman teluk.',
      'operator kapal membaca peta jalur.',
      'warga memilih titik rekam yang baru.'
    ],1,'Total ikan dapat turun hanya karena perjalanan lebih sedikit. Membandingkan hasil per perjalanan membantu membedakan intensitas melaut dari hasil tiap perjalanan.'),
    makeQuestion('Pernyataan benar dari teks',''+lbiTeks1,'Pilih pernyataan yang didukung bacaan.',[
      'Tim menganggap rekaman suara cukup untuk menggantikan seluruh data tangkapan.',
      'Nelayan ikut memberi masukan tentang lokasi pengukuran.',
      'Hubungan suara dan lokasi tangkapan konsisten pada semua musim.',
      'Operator kapal menyetujui pembatasan jalur tanpa pembicaraan.',
      'Catatan tangkapan tidak dipengaruhi jumlah perjalanan.'
    ],1,'Nelayan mengusulkan pemindahan titik rekam dan tim memasukkan usulan itu. Bacaan justru menyatakan hasil belum konsisten di semua musim dan keputusan perlu dibicarakan.'),
    makeQuestion('Tujuan katalog',''+lbiTeks2,'Mengapa petugas menandai tanggal yang belum pasti alih-alih memilih satu tanggal?',[
      'Agar katalog terlihat lebih panjang.',
      'Agar dugaan tidak disajikan sebagai fakta dan perbedaan jenis tanggal tetap dapat ditelusuri.',
      'Agar dokumen tidak dapat dicari.',
      'Karena tanggal penerimaan selalu tidak penting.',
      'Supaya pemilik dokumen kehilangan hak koreksi.'
    ],1,'Tanggal penulisan, pengiriman, dan penerimaan dapat berbeda dan bermakna. Menandai ketidakpastian menjaga kejujuran deskripsi serta memungkinkan penelusuran.'),
    makeQuestion('Simpulan tentang akses arsip',''+lbiTeks2,'Simpulan yang paling sesuai mengenai keterbukaan dokumen adalah …',[
      'Semua dokumen hasil pemindaian harus langsung dibuka untuk umum.',
      'Akses dapat diatur menurut persetujuan dan risiko privasi, tanpa meniadakan kemungkinan penelitian.',
      'Dokumen pribadi tidak boleh dipindai.',
      'Pemilik tidak boleh mengubah persetujuan.',
      'Pameran harus menghapus perbedaan pendapat keluarga.'
    ],1,'Teks menjelaskan persetujuan bertingkat, pembatasan bagian tertentu, dan hak pemilik mengubah keputusan. Pengelolaan akses bukan pilihan antara terbuka total atau tidak dipindai.'),
    makeQuestion('Menilai pernyataan',''+lbiTeks2,'Pernyataan mana yang benar menurut bacaan?',[
      'Koreksi katalog menghapus riwayat deskripsi sebelumnya.',
      'Semua keluarga menyetujui akses publik tanpa batas.',
      'Katalog menyimpan kapan dan mengapa keterangan diperbarui.',
      'Kurator menyatakan satu surat mewakili seluruh kelompok.',
      'Tanggal amplop selalu sama dengan tanggal surat.'
    ],2,'Katalog mencatat versi dan alasan perubahan. Bacaan secara eksplisit menyebut tanggal dapat berbeda dan satu dokumen tidak mewakili semua pengalaman.'),
    makeQuestion('Batas pengujian ilmiah',''+lbiTeks3,'Apa alasan hasil uji awal tidak langsung diterapkan pada semua produk koperasi?',[
      'Uji dilakukan pada kain dengan serat berbeda dari produk utama.',
      'Laboratorium tidak memakai contoh kain.',
      'Perajin tidak memiliki pelanggan.',
      'Warna alami tidak dapat diuji.',
      'Semua sampel sudah dicuci berkali-kali.'
    ],0,'Serat kain memengaruhi ketahanan warna. Karena sampel awal berbeda dari produk utama, tim perlu mengulang pengujian pada bahan yang relevan.'),
    makeQuestion('Hubungan bukti dan simpulan',''+lbiTeks3,'Mengapa penjualan dan ketahanan produk dicatat sebagai hasil yang terpisah?',[
      'Karena penjualan tidak pernah dipengaruhi mutu.',
      'Karena ketahanan adalah ukuran mutu, sedangkan penjualan juga dipengaruhi harga, selera, dan akses pasar.',
      'Agar peningkatan mutu tidak dicatat.',
      'Karena produk yang tahan lama tidak boleh dijual.',
      'Agar koperasi dapat mengabaikan keluhan.'
    ],1,'Teks menyatakan ketahanan membaik, tetapi penjualan tidak otomatis naik karena faktor pasar lain. Kedua indikator mengukur hal yang berbeda.'),
    makeQuestion('Inferensi tentang pengetahuan lokal',''+lbiTeks3,'Sikap koperasi terhadap rekomendasi laboratorium dapat digambarkan sebagai …',[
      'menerima semua rekomendasi tanpa pertimbangan.',
      'menolak seluruh pengujian karena bertentangan dengan tradisi.',
      'memakai hasil uji untuk memperbaiki mutu sambil mempertahankan variasi dan kendali atas resep.',
      'menghentikan produksi kain alami.',
      'menyerahkan seluruh proses kepada perusahaan besar.'
    ],2,'Perajin menerima pengurangan warna yang mudah luntur tetapi menolak penyeragaman total. Mereka memadukan pengujian dengan tujuan produk serta perlindungan pengetahuan.'),
    makeQuestion('Membaca informasi ilmiah','Laboratorium pangan menguji dua cara menyimpan tempe. Sampel dalam wadah berpori bertahan lebih lama daripada sampel dalam wadah tertutup rapat pada suhu yang sama. Peneliti menduga pertukaran udara berperan, tetapi belum menguji kelembapan di dalam setiap wadah.','Informasi yang paling diperlukan untuk menguji dugaan peneliti adalah …',[
      'Pengukuran kelembapan dan pertukaran udara pada masing-masing wadah selama penyimpanan.',
      'Harga wadah di pasar tradisional.',
      'Jumlah merek tempe di kota.',
      'Warna label pada wadah.',
      'Pendapat penjual tentang bentuk kemasan.'
    ],0,'Dugaan berkaitan dengan mekanisme udara dan kelembapan. Pengukuran keduanya pada kondisi penyimpanan yang sama dapat menguji hubungan itu.'),
    makeQuestion('Konteks sosial','Sebuah kelurahan mengubah jam layanan administrasi menjadi dua sif. Jumlah warga yang datang setelah pukul 16.00 bertambah, tetapi jumlah permohonan yang selesai dalam sehari tidak berubah.','Penafsiran paling cermat adalah …',[
      'Perubahan jam memperluas pilihan waktu bagi sebagian warga, tetapi belum menunjukkan peningkatan kapasitas penyelesaian.',
      'Kebijakan gagal karena tidak semua angka meningkat.',
      'Semua warga lebih menyukai layanan malam.',
      'Jumlah permohonan pasti turun.',
      'Sif baru tidak digunakan siapa pun.'
    ],0,'Kedatangan sore bertambah, yang menunjukkan perubahan pola akses. Penyelesaian harian tetap, sehingga kapasitas keluaran belum terbukti meningkat.'),
    makeQuestion('Makna perbandingan','Peneliti mengukur kadar garam pada tiga sumur. Sumur A diuji setelah hujan, B pada masa kering, dan C setelah kemarau panjang. Peneliti menulis bahwa perbedaan angka “belum dapat dibaca sebagai tren lokasi”.','Alasan paling mungkin untuk pernyataan itu adalah …',[
      'Kondisi musim dan waktu pengambilan sampel berbeda, sehingga lokasi bukan satu-satunya pembeda.',
      'Kadar garam tidak dapat diukur.',
      'Semua sumur memiliki kedalaman yang sama.',
      'Angka hasil laboratorium tidak boleh dibandingkan.',
      'Peneliti hanya memakai satu alat.'
    ],0,'Musim memengaruhi kadar air dan sampel tiap lokasi diambil pada kondisi berbeda. Untuk menyimpulkan tren lokasi, waktu pengukuran perlu disejajarkan.'),
    makeQuestion('Penilaian argumen','Sebuah artikel menyatakan pembelajaran luar ruang selalu lebih efektif karena siswa dapat melihat objek secara langsung. Dalam contoh yang diberikan, siswa mengamati batuan di halaman sekolah selama satu jam, kemudian menjawab kuis. Tidak ada kelompok pembelajaran di kelas sebagai pembanding.','Kelemahan utama argumen itu adalah …',[
      'Pengamatan langsung tidak pernah membantu pembelajaran.',
      'Klaim “selalu lebih efektif” lebih luas daripada bukti satu kegiatan tanpa kelompok pembanding.',
      'Kuis tidak boleh digunakan dalam pendidikan.',
      'Batuan tidak dapat diamati di halaman.',
      'Pembelajaran kelas pasti lebih baik.'
    ],1,'Satu contoh dapat menunjukkan kegiatan berlangsung, tetapi tidak cukup membuktikan keunggulan universal. Perbandingan hasil dengan metode lain diperlukan.'),
    makeQuestion('Struktur informasi','Sebuah tulisan dimulai dengan kisah seorang pasien yang harus menempuh dua jam menuju klinik. Setelah itu penulis menyajikan data jarak layanan antarkecamatan, lalu membandingkan tiga cara membuka klinik keliling.','Fungsi kisah pembuka dalam struktur tersebut adalah …',[
      'Menggantikan seluruh data statistik.',
      'Memberi contoh konkret persoalan yang kemudian dibahas lebih luas dengan data dan alternatif.',
      'Membuktikan klinik keliling pasti berhasil.',
      'Menjelaskan cara menghitung jarak.',
      'Menyimpulkan bahwa semua pasien memiliki pengalaman sama.'
    ],1,'Kisah memberi ilustrasi personal, data memperluas konteks, dan alternatif kebijakan dibahas sesudahnya. Satu kisah tidak mewakili semua pasien.'),
    makeQuestion('Perbedaan korelasi dan sebab','Pada sejumlah desa, penggunaan kompor listrik berkaitan dengan berkurangnya pembelian kayu bakar. Desa yang lebih dekat jaringan listrik juga cenderung memiliki pendapatan lebih tinggi.','Simpulan yang paling berhati-hati adalah …',[
      'Kompor listrik pasti menjadi satu-satunya sebab perubahan pembelian kayu.',
      'Hubungan yang diamati dapat dipengaruhi akses listrik dan pendapatan; faktor tersebut perlu diperiksa.',
      'Pendapatan tidak berhubungan dengan pilihan energi.',
      'Semua desa harus memakai kompor listrik.',
      'Pembelian kayu tidak dapat diukur.'
    ],1,'Akses jaringan dan pendapatan dapat memengaruhi penggunaan kompor sekaligus pembelian kayu. Korelasi tidak cukup untuk memastikan sebab tunggal.'),
    makeQuestion('Menyimpulkan isi tabel','Sebuah tabel memperlihatkan konsumsi air per kilogram hasil panen: teknik A 180 liter, B 150 liter, C 165 liter. Hasil panen per petak berbeda dan biaya pemasangan alat tidak dicantumkan.','Simpulan yang didukung tabel adalah …',[
      'Teknik B memiliki angka konsumsi air per kilogram terendah di antara tiga teknik yang dicatat.',
      'Teknik B pasti paling murah secara keseluruhan.',
      'Teknik A menghasilkan panen paling banyak.',
      'Teknik C tidak layak digunakan.',
      'Teknik B selalu terbaik untuk semua jenis lahan.'
    ],0,'Tabel mendukung perbandingan indikator air per kilogram saja. Biaya, hasil total, dan kesesuaian lahan belum tersedia.'),
    makeQuestion('Pernyataan yang tidak didukung','Sebuah lembaga membuka kelas literasi pada akhir pekan. Jumlah pendaftar meningkat setelah jadwal dipindah dari pagi ke siang. Pengelola menyebut perubahan jadwal sebagai penyebab kenaikan, meskipun pada periode yang sama pendaftaran juga dipromosikan melalui radio lokal.','Pernyataan yang tidak didukung adalah …',[
      'Jumlah pendaftar meningkat setelah perubahan jadwal.',
      'Promosi radio berlangsung pada periode yang sama.',
      'Perubahan jadwal merupakan satu-satunya penyebab kenaikan pendaftar.',
      'Perubahan waktu dapat berkaitan dengan kenaikan.',
      'Promosi merupakan faktor yang juga patut diperiksa.'
    ],2,'Data menyebut dua perubahan berlangsung bersamaan. Tidak ada dasar untuk mengisolasi jadwal sebagai satu-satunya penyebab.'),
    makeQuestion('Hubungan definisi dan contoh','Dalam panduan, “ketahanan pangan” mencakup ketersediaan, keterjangkauan, keamanan, dan kestabilan akses makanan. Desa memiliki stok beras cukup, tetapi harga melonjak dan jembatan penghubung terputus saat banjir.','Mengapa stok yang cukup belum menjamin ketahanan pangan?',[
      'Karena ketersediaan saja belum memastikan makanan terjangkau dan dapat diakses secara stabil.',
      'Karena beras bukan makanan.',
      'Karena harga tidak termasuk faktor pangan.',
      'Karena jembatan selalu memengaruhi mutu beras.',
      'Karena semua warga pasti memiliki stok pribadi.'
    ],0,'Definisi memiliki beberapa dimensi. Stok menunjukkan ketersediaan, sedangkan kenaikan harga dan akses terputus menghambat keterjangkauan serta kestabilan.'),
    makeQuestion('Inferensi terhadap data survei','Survei daring tentang kebiasaan membaca dibagikan melalui komunitas penggemar buku. Sebagian besar responden menyatakan membaca setiap hari. Penulis laporan menyimpulkan bahwa mayoritas penduduk kota membaca setiap hari.','Masalah utama simpulan tersebut adalah …',[
      'Survei daring tidak dapat mencatat jawaban.',
      'Sampel berasal dari komunitas yang kemungkinan lebih gemar membaca daripada populasi umum.',
      'Penduduk kota tidak menggunakan internet.',
      'Jawaban tentang kebiasaan membaca selalu salah.',
      'Jumlah buku tidak disebutkan.'
    ],1,'Cara penyebaran survei menyebabkan bias seleksi: anggota komunitas buku tidak mewakili seluruh penduduk kota.'),
    makeQuestion('Pernyataan benar dari bacaan','Sebuah penelitian membandingkan bahan kemasan. (1) Bahan X lebih ringan. (2) Bahan Y lebih mudah didaur ulang di fasilitas setempat. (3) Bahan X selalu menghasilkan jejak lingkungan lebih kecil. (4) Pilihan kemasan bergantung pada fungsi dan sistem pengelolaan setelah digunakan.','Pernyataan yang didukung bacaan adalah …',[
      '(1) dan (2) saja.','(1), (2), dan (4).','(2) dan (3).','(3) dan (4) saja.','Semua benar.'
    ],1,'Data menyebut X lebih ringan, Y lebih mudah didaur ulang, dan penilaian lingkungan bergantung pada fungsi serta sistem akhir. Klaim “selalu” pada butir 3 tidak didukung.'),
    makeQuestion('Mengidentifikasi asumsi kebijakan','Sebuah kota memindahkan loket pembayaran ke aplikasi. Pemerintah beralasan bahwa semua transaksi akan lebih cepat karena antrean fisik berkurang.','Asumsi yang perlu diuji adalah …',[
      'Warga memiliki akses perangkat, jaringan, dan kemampuan menggunakan aplikasi.',
      'Loket lama memakai meja.',
      'Pembayaran memiliki nominal tertentu.',
      'Antrean fisik dapat dihitung.',
      'Aplikasi membutuhkan nama pengguna.'
    ],0,'Peralihan layanan dapat mempercepat sebagian transaksi hanya jika warga dapat mengakses dan menggunakan kanal digital. Tanpa akses, hambatan bisa berpindah bentuk.'),
    makeQuestion('Menilai simpulan laporan','Catatan kebun menunjukkan tiga varietas cabai menghasilkan panen berbeda pada satu musim. Varietas P unggul pada jumlah buah, Q pada bobot rata-rata, sedangkan R lebih tahan terhadap serangan hama.','Simpulan yang paling sesuai adalah …',[
      'Varietas P terbaik untuk semua tujuan.',
      'Keunggulan varietas bergantung pada indikator yang diprioritaskan; pengujian lintas musim dapat menilai kestabilannya.',
      'Varietas R menghasilkan buah paling berat.',
      'Jumlah buah tidak relevan bagi panen.',
      'Satu musim cukup untuk menentukan hasil sepanjang tahun.'
    ],1,'Setiap varietas unggul pada ukuran berbeda. Rekomendasi perlu menyesuaikan tujuan dan menguji apakah hasil bertahan pada musim lain.'),
    makeQuestion('Menafsirkan pilihan kata','Penulis menyebut angka penggunaan energi sebagai “indikasi awal”, bukan “bukti final”. Pada bagian lain ia meminta pengukuran berulang di beberapa musim.','Pilihan kata tersebut menunjukkan bahwa penulis …',[
      'menganggap data tidak berguna.',
      'membatasi kekuatan simpulan karena bukti masih perlu diperkuat.',
      'sudah memastikan hubungan sebab-akibat.',
      'menolak pengukuran tambahan.',
      'hanya menulis untuk hiburan.'
    ],1,'“Indikasi awal” menandakan temuan sementara. Permintaan pengukuran lintas musim memperlihatkan perlunya bukti lebih luas.'),
    makeQuestion('Mengevaluasi rekomendasi','Sebuah laporan merekomendasikan penutupan pasar selama satu bulan untuk mengurangi sampah kemasan. Laporan mencatat sampah turun saat uji coba satu hari, tetapi tidak menghitung perpindahan aktivitas ke pasar lain atau dampak pada pedagang.','Penilaian paling tepat terhadap rekomendasi adalah …',[
      'Sudah terbukti efektif untuk seluruh bulan.',
      'Temuan awal menjanjikan, tetapi dampak lebih luas dan konsekuensi bagi pedagang perlu dianalisis sebelum penutupan panjang.',
      'Sampah tidak dapat dikurangi.',
      'Pedagang tidak termasuk pihak terdampak.',
      'Uji satu hari pasti lebih akurat daripada uji panjang.'
    ],1,'Uji satu hari memberi indikasi perubahan, tetapi tidak menjawab perpindahan sampah dan dampak sosial-ekonomi. Durasi kebijakan yang panjang memerlukan evaluasi lebih lengkap.'),
    makeQuestion('Kohesi gagasan','Sebuah paragraf membahas peta banjir yang dibuat dari citra satelit. Peta itu kemudian diverifikasi melalui wawancara warga dan pemeriksaan bekas tinggi air.','Alasan penggabungan dua sumber informasi tersebut adalah …',[
      'Pengalaman warga dapat menambah detail lokal yang tidak tertangkap oleh citra, sementara citra memberi cakupan wilayah yang lebih luas.',
      'Citra satelit selalu salah dan harus dibuang.',
      'Wawancara menggantikan kebutuhan peta.',
      'Ketinggian air tidak dapat diperiksa.',
      'Peta hanya berguna untuk wilayah perkotaan.'
    ],0,'Citra memberi gambaran luas, sedangkan pengalaman warga dan tanda fisik membantu memeriksa detail setempat. Kedua sumber saling melengkapi.'),
    makeQuestion('Menentukan batas generalisasi','Sebuah eksperimen membaca dilakukan pada 24 siswa kelas XI di satu sekolah. Teks digital dengan jeda paragraf menghasilkan pemahaman lebih baik daripada teks tanpa jeda pada tes tersebut.','Pernyataan yang paling layak adalah …',[
      'Jeda paragraf meningkatkan pemahaman semua pembaca dalam segala kondisi.',
      'Pada kelompok dan tugas yang diuji, format berjeda berkaitan dengan hasil lebih baik; penerapan umum perlu diteliti lagi.',
      'Teks tanpa jeda tidak dapat dipahami siapa pun.',
      'Jumlah peserta tidak perlu disebutkan.',
      'Tes tersebut membuktikan kebiasaan membaca digital selalu lebih baik.'
    ],1,'Simpulan dibatasi pada sampel dan tugas eksperimen. Generalisasi ke pembaca dan konteks lain memerlukan sampel serta pengujian tambahan.'),
  ]),
};

// Soal pelengkap agar jumlah setiap subtes sesuai rancangan tryout.
// Materi berikut orisinal untuk simulasi belajar dan tidak menyalin soal resmi.
SNBT_TRYOUT_DATA_PAKET2.ppu.questions.push(
  makeQuestion('Membedakan fakta dan penilaian','Dalam laporan revitalisasi pasar, jumlah kios yang masih beroperasi dicatat melalui pendataan lapangan. Kalimat “pasar itu kehilangan daya tariknya” berasal dari wawancara dengan tiga pedagang. Penulis laporan menggabungkan keduanya dalam satu paragraf tanpa menjelaskan perbedaan sumber.','Perbaikan penyajian yang paling bertanggung jawab adalah …',[
    'Menghapus semua hasil wawancara karena tidak berbentuk angka.',
    'Menandai jumlah kios sebagai hasil pendataan dan mengatribusikan penilaian daya tarik kepada narasumber.',
    'Mengubah pendapat tiga pedagang menjadi kesimpulan seluruh pengunjung.',
    'Mengganti jumlah kios dengan perkiraan agar paragraf lebih lancar.',
    'Menyatakan pasar pasti tidak menarik karena kiosnya berkurang.'
  ],1,'Jumlah kios dan penilaian daya tarik memiliki dasar bukti berbeda. Sumber dan cakupan pendapat perlu disebut agar pembaca tidak mengira wawancara kecil mewakili semua pengunjung.')
);

SNBT_TRYOUT_DATA_PAKET2.pbm.questions.push(
  makeQuestion('Memperbaiki kehematan kalimat','Dalam laporan kegiatan tertulis: “Para peserta-peserta yang hadir diminta untuk mengisi formulir terlebih dahulu sebelum kemudian memasuki ruang diskusi.” Kata jamak, penanda tujuan, dan urutan waktu digunakan berlebihan.','Perbaikan paling hemat tanpa mengubah maksud adalah …',[
    'Peserta yang hadir diminta mengisi formulir sebelum memasuki ruang diskusi.',
    'Para peserta-peserta diminta untuk mengisi formulir lebih dahulu sebelum kemudian masuk.',
    'Peserta yang hadir diminta agar supaya mengisi formulir terlebih dahulu.',
    'Sebelum kemudian memasuki ruang diskusi, formulir peserta diisi oleh para peserta yang hadir.',
    'Para peserta yang hadir diminta mengisi formulir terlebih dahulu sebelum kemudian memasuki ruang diskusi.'
  ],0,'“Peserta” sudah dapat bermakna jamak dari konteks, “diminta mengisi” lebih hemat daripada “diminta untuk mengisi”, dan “sebelum” sudah menunjukkan urutan sehingga “terlebih dahulu sebelum kemudian” tidak diperlukan.')
);

SNBT_TRYOUT_DATA_PAKET2.lbi.questions.push(
  makeQuestion('Menilai kekuatan bukti','Sebuah kabupaten membangun perpustakaan keliling untuk wilayah yang jauh dari pusat kota. Pada tahun pertama, jumlah peminjaman naik setelah jadwal kunjungan diumumkan melalui sekolah dan kelompok warga. Namun, pencatatan hanya dilakukan pada kendaraan baru; beberapa taman baca lokal tidak diminta melaporkan peminjaman.','Simpulan yang paling kuat berdasarkan informasi tersebut adalah …',[
    'Perpustakaan keliling menyebabkan seluruh warga kabupaten membaca lebih banyak.',
    'Peminjaman yang tercatat pada layanan keliling meningkat, tetapi perubahan kebiasaan membaca seluruh wilayah belum dapat dipastikan.',
    'Taman baca lokal tidak lagi dibutuhkan karena kendaraan baru lebih populer.',
    'Pengumuman jadwal adalah satu-satunya penyebab peningkatan peminjaman.',
    'Jumlah pembaca pasti meningkat sama besar dengan jumlah peminjaman.'
  ],1,'Data menunjukkan kenaikan pada catatan layanan keliling, bukan seluruh sumber bacaan atau seluruh warga. Tidak ada pembanding yang dapat memastikan sebab tunggal maupun perubahan kebiasaan membaca.'),
  makeQuestion('Mengidentifikasi asumsi','Sebuah tim menyarankan agar jadwal bus ditambah pada jam pulang sekolah. Dasarnya, halte tertentu ramai pada pukul 14.00. Tim belum memisahkan siswa yang menunggu bus dari penumpang umum dan belum mencatat berapa lama antrean berlangsung.','Data tambahan yang paling langsung menguji dasar rekomendasi adalah …',[
    'Warna bus yang paling disukai siswa.',
    'Jumlah orang di halte menurut waktu, tujuan perjalanan, serta lama menunggu selama beberapa hari sekolah.',
    'Jumlah seluruh halte di provinsi tanpa informasi waktu.',
    'Pendapat satu sopir tentang kepadatan jalan pada akhir pekan.',
    'Daftar merek kendaraan pribadi milik warga sekitar.'
  ],1,'Rekomendasi menyangkut kebutuhan layanan pada waktu dan kelompok tertentu. Pengamatan berulang yang memilah penumpang dan mengukur waktu tunggu dapat menunjukkan apakah penambahan jadwal memang diperlukan.'),
  makeQuestion('Memahami hubungan antarparagraf','Dalam sebuah esai, paragraf pertama menjelaskan bahwa sensor murah dapat memperluas pemantauan kualitas udara. Paragraf kedua menyebutkan bahwa sensor tersebut perlu dibandingkan secara berkala dengan alat rujukan karena hasilnya dipengaruhi suhu dan kelembapan.','Hubungan gagasan kedua paragraf adalah …',[
    'Paragraf kedua membatalkan seluruh manfaat sensor murah.',
    'Paragraf kedua memberi batas dan syarat mutu bagi manfaat yang dijelaskan pada paragraf pertama.',
    'Keduanya membahas topik yang tidak berkaitan.',
    'Paragraf pertama merupakan contoh dari kesimpulan paragraf kedua.',
    'Paragraf kedua menyatakan bahwa alat rujukan tidak diperlukan.'
  ],1,'Paragraf kedua tidak menolak perluasan pemantauan, melainkan menjelaskan kalibrasi sebagai syarat agar data sensor murah dapat ditafsirkan dengan layak.'),
  makeQuestion('Menentukan simpulan terbatas','Sebuah uji coba ruang belajar tanpa telepon genggam diikuti 18 siswa selama dua pekan. Nilai kuis mereka meningkat dibandingkan kuis awal, tetapi pada saat yang sama guru mengganti bentuk latihan dan peserta mengetahui bahwa mereka sedang diamati.','Pernyataan yang paling hati-hati adalah …',[
    'Larangan telepon genggam terbukti menjadi penyebab tunggal peningkatan nilai.',
    'Nilai kuis meningkat selama uji coba, tetapi pengaruh larangan telepon belum dapat dipisahkan dari perubahan latihan dan efek pengamatan.',
    'Ruang belajar tanpa telepon selalu meningkatkan hasil semua siswa.',
    'Uji coba tidak menghasilkan informasi apa pun.',
    'Guru sebaiknya menghapus semua bentuk latihan.'
  ],1,'Ada perubahan hasil yang teramati, tetapi beberapa faktor berubah bersamaan dan sampelnya terbatas. Karena itu, klaim sebab tunggal melampaui data.')
);

const lbeTeks3=`A coastal library started lending small audio recorders to residents who wanted to document changes in local bird calls. The project was designed with conservation groups, but the organizers did not assume that every recording would be scientifically useful. Wind, distance, and the recorder's position could alter what it captured.\n\nAt the beginning, volunteers received a short guide on recording time, location, and weather. They were asked not to approach nests or play sounds to attract birds. The rule was intended to protect wildlife, even if it meant that some recordings would be less clear.\n\nA biologist reviewed a sample of files and found that several volunteers had recorded the same species at different times of day. The pattern suggested a possible change in activity, but the sample came mostly from residents living near the coast road.\n\nTo broaden coverage, the library invited people from inland villages and offered a loan desk at a community hall. Participation increased, although the new recordings used several phone models and could not be compared directly without noting the equipment.\n\nThe team created a catalogue that separated verified species identifications from volunteer suggestions. A suggestion remained searchable, but it was not displayed as confirmed. This distinction allowed residents to contribute observations without making uncertainty disappear.\n\nSome volunteers worried that public maps might reveal the location of rare nests. The group therefore displayed broad zones instead of exact coordinates and restricted sensitive files to trained reviewers. Open participation did not require unrestricted access to every detail.\n\nAfter a year, the project had more recordings but still lacked consistent coverage across seasons. Organizers published the gap alongside the findings and invited schools to join the next winter survey. They treated missing data as a planning problem rather than evidence that birds were absent.\n\nThe library's work shows how a community archive can support research when collection rules, uncertainty, and privacy are made visible. More contributions improve coverage only when their limits are recorded and the people and habitats involved are respected.`;

const lbeTeks4=`When a city museum began collecting oral histories about an old railway, it expected to produce a single timeline of the line's decline. Interviews quickly complicated that plan. Former mechanics remembered the loss of repair work, while market sellers described how passenger services had once brought customers to the station district.\n\nThe museum asked interviewees to review transcripts before publication. Some corrected dates; others asked that family names be removed. A few wanted a passage deleted because it described a dispute that remained painful. The curators had to distinguish factual corrections from requests about privacy and interpretation.\n\nA researcher compared memories with timetables and company records. The documents helped establish when services changed, but they said little about how residents experienced the change. The interviews supplied that dimension, though memories sometimes differed about the same event.\n\nRather than choose one version, the exhibition placed conflicting accounts beside a note explaining what could be verified. Visitors could see both the shared chronology and the disagreement about its meaning. The design made uncertainty part of the historical record.\n\nThe museum also found that its first interview list overrepresented people who had worked directly for the railway. It contacted shopkeepers, commuters, and residents who had moved away. Their accounts widened the subject from an employer's history to a neighbourhood's changing economy.\n\nNot every proposed story was included in the public gallery. Some interviews contained personal information unrelated to the railway, and the museum stored those sections with restricted access. Consent was treated as an ongoing conversation rather than a signature that settled every future use.\n\nAttendance rose after the exhibition opened, but the curators did not claim that the display had improved historical understanding simply from visitor numbers. They gathered feedback, observed which sections prompted questions, and planned a follow-up study with local schools.\n\nThe project changed its original goal. Instead of presenting a seamless account of decline, it showed how records, memory, and access rules shape what a community can responsibly say about its past.`;

const lbeTeks5=`A small city introduced a heat alert system after several unusually hot summers. The first version sent a warning whenever the forecast crossed a fixed temperature. Emergency workers later noticed that some neighbourhoods experienced dangerous indoor heat even when the citywide forecast stayed below that threshold.\n\nThe public health team added information about night-time temperatures, housing materials, tree cover, and access to cooling spaces. These indicators did not affect every resident in the same way. Older adults living alone and outdoor workers faced different risks and needed different messages.\n\nThe revised alert was tested in two districts. One received a phone message and a map of nearby cooling rooms; the other received the standard forecast notice. The districts differed in income and building density, so the comparison could not isolate the effect of the new message by itself.\n\nResidents said that a cooling room was useful only if it stayed open after work and could be reached without a long walk. The city changed its opening hours and arranged transport from several blocks. Those practical details had not appeared in the initial model.\n\nSome people did not receive phone alerts because their numbers were outdated or they used basic phones. Community groups therefore shared printed notices and checked on residents who had requested assistance. The city kept the digital channel but stopped treating it as a complete solution.\n\nAfter the next hot period, calls to a health line fell in one district and rose slightly in the other. The team examined call reasons, population differences, and reporting access before interpreting the contrast. A lower call count could mean fewer emergencies, but it could also reflect barriers to seeking help.\n\nThe city published the results with a list of uncertainties and a schedule for another evaluation. It also invited residents to report whether the alert reached them and whether the cooling spaces were usable. The system was adjusted in response to these reports.\n\nThe heat programme treats an alert as one part of protection, not as protection itself. Forecasts, housing conditions, trusted communication, transport, and staffed cooling spaces all influence whether a warning can help people act.`;

const lbeTeks6=`A group of farmers tested a phone-based service that sent advice about irrigation. The service combined rainfall forecasts with soil moisture readings from a limited number of fields. Its designers hoped that the advice would reduce water use without lowering harvests.\n\nThe first messages were written in technical language and arrived at the same time for every farm. Farmers said that the recommendation to delay watering was risky for plots with shallow soil, even when the forecast was accurate for the district as a whole.\n\nThe team added a question about soil type and allowed users to choose a preferred delivery time. It also marked each message as a forecast rather than a guarantee. The change made the advice more specific, but it depended on users entering reliable information.\n\nDuring a dry month, participating farms used less water on average than they had in the previous season. Harvests varied, and the comparison lacked a group that did not receive the service. Weather, crop choice, and labour availability could also explain part of the difference.\n\nSeveral farmers shared screenshots with neighbours who had no internet access. This informal sharing extended the service, although neighbours sometimes applied advice to fields with different conditions. The team began attaching a short explanation of when a recommendation should not be transferred.\n\nA cooperative asked whether the data could be sold to suppliers. Farmers agreed that anonymous summaries might help planning but objected to sharing identifiable field records. The project adopted separate permissions for research, public reporting, and commercial use.\n\nAt the end of the trial, the team reported reduced water use in the observed group and stated that a causal effect on harvests remained uncertain. It planned a larger comparison across different soil types and seasons before recommending wider adoption.\n\nThe service became more useful as it incorporated local conditions and farmer feedback. Its value depended not only on forecast accuracy but also on clear limits, responsible data use, and the user's ability to judge whether advice fit a particular field.`;

SNBT_TRYOUT_DATA_PAKET2.lbe= {
  name:'Literasi dalam Bahasa Inggris',count:20,minutes:20,note:'Reading for evidence, inference, argument, and vocabulary in context.',questions:[
    makeQuestion('Inference from a long passage',lbeTeks1,'Why did the team keep both gauge readings and farmers’ accounts in the report?',['The accounts replaced all measurements.','The two sources described different dimensions: water storage and practical effects on work.','The gauges could not measure water.','Farmers were asked to approve every scientific conclusion.','The team wanted to avoid comparing trial and control sites.'],1,'The passage explicitly distinguishes measured water levels from reported access and crop timing. Each source contributes evidence that the other cannot provide.'),
    makeQuestion('Evaluating a recommendation',lbeTeks1,'Which conclusion is best supported by the North Fen trial?',['Blocking every channel will benefit every farm.','The trial showed longer water retention at selected sites, while broader effects and local costs still require monitoring.','The project failed because one farmer reported delayed access.','Marsh plants expanded only because drainage stopped everywhere.','The team has enough evidence to end consultation.'],1,'The trial recorded a specific benefit and a practical cost, and the team recommended another season. A universal claim would exceed the evidence.'),
    makeQuestion('Statement selection',lbeTeks1,'Which statements are supported? (1) Comparison sites kept their drainage unchanged. (2) Rainfall differences were recorded. (3) Every farmer supported immediate expansion. (4) The office agreed to publish unsuccessful trial locations.',['(1) and (2) only','(1), (2), and (4) only','(2) and (3) only','(3) and (4) only','All four'],1,'Statements 1, 2, and 4 are stated in the passage. No unanimous support for immediate expansion is reported.'),
    makeQuestion('Purpose of a method',lbeTeks2,'Why were difficult images included in the observatory’s practice set?',['To make volunteers feel unsuccessful.','To test whether the guide helped users handle uncertain or obscured classifications.','To prove that specialists disagree about every galaxy.','To remove the need for expert review.','To ensure that every image had one obvious label.'],1,'The passage says some images were deliberately difficult because dust or distance obscured features; this helps test how the training handles ambiguity.'),
    makeQuestion('Interpreting evidence',lbeTeks2,'What is the most cautious interpretation of volunteer labels that differ from specialist labels?',['Volunteers should be removed from the programme.','The difference identifies cases for review and may reveal where the guide or image is ambiguous.','The specialist labels must be wrong.','The images should be deleted.','Every disagreement proves a new galaxy type.'],1,'A disagreement is informative but not a final discovery. The programme uses multiple reviewers and expert checks to distinguish ambiguity from error.'),
    makeQuestion('Statement selection',lbeTeks2,'Which statements follow from the passage? (1) Volunteers practised using examples with known classifications. (2) Every volunteer label became a scientific finding. (3) The programme treats uncertainty as something to document. (4) Repeated labels can help identify cases needing review.',['(1) and (2) only','(1), (3), and (4) only','(2) and (3) only','(3) only','All four'],1,'The text describes guided practice, non-final volunteer labels, and repeated review. Statement 2 reverses the stated method.'),
    makeQuestion('Main idea',lbeTeks3,'What is the central lesson of the coastal library project?',['Community recordings become useful when participation is paired with safety rules, uncertainty labels, and privacy protections.','Every recording should be treated as a confirmed scientific observation.','Exact nest coordinates must be published to make a project transparent.','Missing seasonal data prove that the birds left the region.','Phone models do not affect the quality of field recordings.'],0,'The passage connects wider participation with safeguards: volunteers follow non-intrusive methods, uncertain identifications remain provisional, sensitive locations are generalized, and seasonal gaps are reported.'),
    makeQuestion('Evaluating a conclusion',lbeTeks3,'Why does the report avoid treating the larger number of recordings as proof that bird populations increased?',['More files show broader participation, but coverage remains uneven across seasons and the recordings do not directly establish population size.','The library did not lend recorders.','The volunteers recorded only in winter.','Bird calls cannot be stored digitally.','The project prohibited expert review.'],0,'The text states that coverage was still inconsistent across seasons. Recording count reflects collected files, not automatically the number of birds or a population trend.'),
    makeQuestion('Purpose of classification',lbeTeks3,'Why did the catalogue keep volunteer suggestions searchable while labelling them unverified?',['It allowed contributions to remain useful for review without presenting uncertain identifications as established facts.','It ensured every suggestion would appear on public maps with exact coordinates.','It replaced the need for specialists to inspect recordings.','It prevented volunteers from correcting their observations.','It showed that all species identifications were equally certain.'],0,'The catalogue preserves the observations as leads while distinguishing them from confirmed identifications. That makes uncertainty visible instead of erasing contributions or overstating their reliability.'),
    makeQuestion('Argument structure','An article argues that repairing household appliances can reduce waste. It then notes that repair is not always affordable and that some devices are designed without replaceable parts.','What role does the second point play?',['It qualifies the recommendation by identifying practical barriers.','It proves that repair never reduces waste.','It changes the topic to transport.','It repeats the claim without adding information.','It shows that all appliances are inexpensive.'],0,'The barriers limit a broad recommendation and point to conditions needed for repair to be practical.'),
    makeQuestion('Reference and cohesion','A city planted trees along three streets. “This measure” reduced afternoon surface temperatures on two streets, while the third showed little change because construction had removed much of the shade.','What does “This measure” refer to?',['The construction work','The planting of trees along the streets','The temperature measurement','The removal of shade','The city’s budget'],1,'The demonstrative phrase refers to the immediately preceding action: planting trees.'),
    makeQuestion('Evaluating a survey','An online survey about commuting was shared through a cycling club. Most respondents said they cycled to work.','Why should the result not be generalized to all workers in the city?',['The survey used a digital form.','The distribution channel likely attracted people already interested in cycling.','Workers do not commute.','The result contains no opinion.','Cycling cannot be counted.'],1,'The sample is self-selected from a cycling club and is unlikely to represent all workers.'),
    makeQuestion('Best-supported inference','A clinic added evening appointments. The number of missed appointments fell among patients who had reported difficulty leaving work during the day.','What is the strongest inference?',['Evening appointments may have improved access for at least the group facing daytime work barriers.','Every patient prefers evening care.','The clinic no longer needs daytime appointments.','Work schedules were the only cause of missed visits.','The service reduced the cost of treatment.'],0,'The change aligns with the stated barrier for that subgroup, but the passage does not establish preferences or causes for all patients.'),
    makeQuestion('Tone and stance','The author describes a new recycling target as “ambitious but measurable” and asks the council to publish quarterly progress.','The author’s stance is best described as …',['unconditionally hostile','supportive while expecting accountability','indifferent to the target','certain that the target has failed','opposed to public reporting'],1,'“Ambitious but measurable” is cautiously positive, while the request for regular reporting demands accountability.'),
    makeQuestion('Inference from comparison','Two neighbourhoods received flood warnings. One had door-to-door volunteers as well as text alerts; the other used text alerts only. More residents in the first neighbourhood reported receiving the warning.','Which interpretation is most reasonable?',['The combined approach may have improved reach, though other neighbourhood differences should be checked.','Text alerts never work.','Volunteers caused the flood.','The two neighbourhoods were identical in every respect.','The warning should not be repeated.'],0,'The comparison is consistent with a benefit from multiple channels, but the passage provides no controls for all other differences.'),
    makeQuestion('Completing an argument','A museum digitized fragile maps so researchers could consult them without handling the originals. The digital images, however, did not preserve every colour and texture detail.','Which sentence best completes the argument?',['Therefore, digital copies expand access but should be accompanied by a note about details that require inspection of the originals.','Therefore, the originals should be destroyed.','Therefore, researchers should stop using digital records.','Therefore, colour is irrelevant to map research.','Therefore, digitization guarantees perfect preservation.'],0,'The passage presents a benefit and a limitation. The balanced conclusion preserves access while acknowledging what the copy cannot represent.'),
    makeQuestion('Statement selection','A report on a community garden says that (1) harvest totals varied by season, (2) volunteers shared tools, (3) the garden eliminated food insecurity, and (4) the project created a place for neighbours to meet. The report measured harvests but did not survey household food access.','Which statements are supported by the information?',['(1) and (2) only','(1), (2), and (4) only','(2) and (3) only','(3) and (4) only','All four'],1,'Seasonal variation, shared tools, and a meeting place are described. The claim that food insecurity was eliminated is not measured.'),
    makeQuestion('Identifying an assumption','A company claims that reusable cups will reduce waste at its café because fewer disposable cups will be purchased.','Which assumption is most important to test?',['Customers will reuse the cups often enough and the washing process will not create an offsetting environmental cost.','The café has a counter.','Disposable cups have a printed logo.','Every customer orders the same drink.','The cups are stored indoors.'],0,'The environmental claim depends on repeated use and the impacts of washing, not merely on purchasing fewer disposable cups.'),
    makeQuestion('Purpose of a qualification','A scientist writes, “The pattern is consistent with a decline, although the monitoring period is too short to rule out natural variation.”','Why is the qualification important?',['It distinguishes an observed pattern from a confirmed long-term trend.','It says no pattern was observed.','It proves that natural variation caused the result.','It makes monitoring unnecessary.','It replaces the data with opinion.'],0,'The scientist acknowledges the observation while limiting certainty because the time series is short.'),
    makeQuestion('Synthesis','A coastal town restored dunes and installed signs asking visitors to stay on marked paths. Plant cover increased in monitored plots, but visitor numbers and storm intensity also changed during the study.','Which summary is most accurate?',['The combined measures coincided with increased plant cover, but the separate contribution of each measure and other changes remains uncertain.','Signs alone caused all plant growth.','Dune restoration had no measurable result.','Visitor numbers do not affect dunes.','The town has proved the same outcome will occur on every coast.'],0,'The evidence reports an increase but includes multiple interventions and changing conditions, so a causal conclusion should remain limited.')
  ]
};

// Pemeriksaan data sengaja dijalankan saat modul dimuat agar Paket 2 tidak diam-diam

SNBT_TRYOUT_DATA_PAKET2.pm={
  name:'Penalaran Matematika',count:20,minutes:42.5,note:'Memodelkan situasi, menafsirkan data, dan menilai strategi pemecahan masalah.',questions:[
    makeQuestion('Model biaya bertingkat','Sebuah laboratorium mengenakan biaya layanan Rp18.000 untuk tiga jam pertama, lalu Rp5.000 untuk setiap jam berikutnya. Durasi dibulatkan ke atas per jam setelah tiga jam. Seorang siswa memakai layanan selama 5 jam 20 menit.','Biaya yang harus dibayar adalah …',['Rp23.000','Rp28.000','Rp33.000','Rp38.000','Rp43.000'],2,'Setelah tiga jam, durasi tambahan 2 jam 20 menit dibulatkan menjadi tiga jam. Biaya = Rp18.000 + 3 × Rp5.000 = Rp33.000.'),
    makeQuestion('Skala dan luas','Pada denah berskala 1 : 2.500, sebuah taman berbentuk persegi panjang berukuran 6 cm × 4 cm. Pemerintah akan memasang rumput pada 75% luas taman dan menyisakan sisanya untuk jalur.','Luas yang dipasangi rumput adalah …',['8.250 m²','10.000 m²','11.250 m²','12.500 m²','15.000 m²'],2,'Ukuran sebenarnya 150 m × 100 m sehingga luas taman 15.000 m². Sebanyak 75% × 15.000 = 11.250 m².'),
    makeQuestion('Rasio campuran','Larutan A mengandung pewarna dan air dengan perbandingan 2 : 5. Larutan B memakai perbandingan 1 : 3. Sebanyak 14 liter A dicampur dengan 16 liter B.','Fraksi volume pewarna dalam campuran adalah …',['3/10','4/15','1/3','2/5','1/2'],1,'Pada A, pewarna 2/7 × 14 = 4 liter. Pada B, pewarna 1/4 × 16 = 4 liter. Total pewarna 8 dari 30 liter = 4/15.'),
    makeQuestion('Membaca perubahan persentase','Harga sebuah alat naik 20% saat stok terbatas, kemudian turun 20% dari harga baru ketika stok kembali. Harga awal Rp250.000.','Harga akhir dibandingkan harga awal adalah …',['Sama, Rp250.000','Lebih rendah Rp10.000','Lebih rendah Rp12.000','Lebih tinggi Rp10.000','Lebih tinggi Rp12.000'],1,'Harga setelah naik = 250.000 × 1,2 = 300.000. Setelah turun 20%: 300.000 × 0,8 = 240.000, yakni Rp10.000 lebih rendah.'),
    makeQuestion('Kecepatan rata-rata','Sebuah kendaraan menempuh 60 km pertama dengan kecepatan rata-rata 40 km/jam dan 60 km berikutnya dengan kecepatan 60 km/jam.','Kecepatan rata-rata seluruh perjalanan adalah …',['45 km/jam','48 km/jam','50 km/jam','52 km/jam','55 km/jam'],1,'Waktu perjalanan = 60/40 + 60/60 = 1,5 + 1 = 2,5 jam. Jarak total 120 km, maka kecepatan rata-rata 120/2,5 = 48 km/jam.'),
    makeQuestion('Menentukan kapasitas','Sebuah tangki berkapasitas 1.200 liter mula-mula terisi 35%. Air masuk 18 liter per menit selama 20 menit, sementara kebocoran mengeluarkan 3 liter per menit.','Persentase isi tangki pada akhir proses adalah …',['50%','55%','60%','65%','70%'],2,'Isi awal 420 liter. Pertambahan bersih (18−3)×20 = 300 liter. Isi akhir 720 liter, yaitu 720/1.200 = 60%.'),
    makeQuestion('Optimasi sederhana','Sebuah percetakan memiliki biaya tetap Rp120.000 dan biaya Rp4.000 per buku. Harga jual tiap buku Rp10.000.','Jumlah buku minimum agar pendapatan menutup seluruh biaya adalah …',['15','18','20','24','30'],2,'Titik impas memenuhi 10.000n = 120.000 + 4.000n. Maka 6.000n = 120.000 dan n = 20.'),
    makeQuestion('Pola data','Jumlah bibit yang ditanam pada empat petak berturut-turut adalah 18, 24, 30, dan 36. Setiap petak berikutnya mengikuti pertambahan yang sama.','Jika pola berlanjut, jumlah bibit pada petak ke-9 adalah …',['60','66','68','72','78'],1,'Barisan aritmetika memiliki suku pertama 18 dan beda 6. Suku ke-9 = 18 + 8×6 = 66.'),
    makeQuestion('Probabilitas gabungan','Dari 40 peserta, 22 mengikuti klub sains, 18 klub bahasa, dan 8 mengikuti keduanya. Seorang peserta dipilih acak.','Peluang peserta mengikuti tepat satu klub adalah …',['1/5','3/10','3/5','4/5','9/10'],2,'Yang hanya sains 22−8=14 dan hanya bahasa 18−8=10. Tepat satu klub =24 dari 40 =3/5.'),
    makeQuestion('Menafsirkan tabel','Pusat air mencatat penggunaan tiga wilayah: A 240 m³ untuk 120 rumah, B 210 m³ untuk 100 rumah, C 270 m³ untuk 150 rumah.','Wilayah dengan penggunaan rata-rata per rumah tertinggi adalah …',['A, 2 m³','B, 2,1 m³','C, 1,8 m³','A dan B sama','Semua sama'],1,'Rata-rata A=240/120=2; B=210/100=2,1; C=270/150=1,8 m³ per rumah. Nilai tertinggi adalah B.'),
    makeQuestion('Geometri ruang','Kotak tanpa tutup berukuran panjang 40 cm, lebar 25 cm, dan tinggi 20 cm. Bagian dalam alas dan dinding akan dilapisi bahan.','Luas bahan minimum yang diperlukan adalah …',['3.200 cm²','3.400 cm²','3.600 cm²','4.000 cm²','4.500 cm²'],2,'Alas 40×25=1.000. Dua dinding panjang 2×40×20=1.600; dua dinding lebar 2×25×20=1.000. Total 3.600 cm².'),
    makeQuestion('Perbandingan laju kerja','Mesin A mencetak 480 lembar dalam 8 menit. Mesin B mencetak 630 lembar dalam 9 menit. Keduanya bekerja bersama tanpa mengubah kecepatannya.','Berapa lama waktu yang diperlukan untuk mencetak 1.110 lembar bersama-sama?',['8 menit','8 menit 15 detik','8 menit 32 detik (sekitar)','9 menit','10 menit'],2,'Laju A 60 lembar/menit dan B 70 lembar/menit, sehingga laju gabungan 130 lembar/menit. Waktu = 1.110/130 = 8,538… menit, sekitar 8 menit 32 detik.'),
    makeQuestion('Menghitung kebutuhan bahan','Satu resep untuk 12 porsi memerlukan 450 gram beras. Acara diperkirakan dihadiri 85 orang dan panitia menyiapkan cadangan 10% dari kebutuhan porsi.','Beras minimum yang perlu disiapkan adalah …',['3.000 g','3.200 g','3.506,25 g','3.750 g','4.000 g'],2,'Kebutuhan setara 85×1,10=93,5 porsi. Tiap porsi 450/12=37,5 g, sehingga total 93,5×37,5=3.506,25 g.'),
    makeQuestion('Menentukan titik pertemuan','Dua kurir berangkat dari tempat yang sama ke arah berlawanan pada jalur lurus. Kecepatan mereka 48 km/jam dan 36 km/jam.','Setelah berapa menit jarak mereka 21 km?',['10','12','15','18','20'],2,'Jarak saling menjauh per jam 48+36=84 km. Waktu 21/84 jam = 0,25 jam = 15 menit.'),
    makeQuestion('Membandingkan paket','Paket data A memberi 12 GB seharga Rp54.000. Paket B memberi 18 GB seharga Rp81.000, tetapi ada biaya aktivasi Rp9.000.','Pernyataan yang benar adalah …',['A lebih murah per GB setelah semua biaya.','B lebih murah per GB setelah biaya aktivasi.','Biaya per GB keduanya sama.','Paket B memberi kuota lebih kecil.','Informasi tidak cukup membandingkan biaya per GB.'],0,'Biaya per GB A=54.000/12=4.500. B=(81.000+9.000)/18=5.000. Jadi paket A lebih murah per GB.'),
    makeQuestion('Menafsirkan perubahan stok','Sebuah gudang mengirim 30% persediaan pada Senin. Pada Selasa, gudang menerima 180 unit sehingga stok menjadi 740 unit.','Persediaan sebelum pengiriman Senin adalah …',['700','760','800','820','860'],2,'Misalkan awal x. Setelah mengirim 30%, tersisa 0,7x; lalu ditambah 180 menjadi 740. Maka 0,7x=560 dan x=800.'),
    makeQuestion('Peluang dari data frekuensi','Dalam 200 hari pengamatan, bus terlambat 30 hari ketika hujan dan 18 hari ketika tidak hujan. Ada 80 hari hujan dan 120 hari tanpa hujan.','Jika hari hujan dipilih, peluang bus terlambat berdasarkan data adalah …',['3/20','3/8','9/20','3/5','3/4'],1,'Peluang bersyarat empiris = 30/80 = 3/8.'),
    makeQuestion('Menghitung luas gabungan','Sebuah halaman terdiri atas persegi panjang 18 m × 12 m dan setengah lingkaran berdiameter 12 m yang menempel pada salah satu sisi pendek. Gunakan π=3,14.','Luas seluruh halaman adalah …',['216 m²','272,52 m²','328,52 m²','441,36 m²','554,52 m²'],1,'Luas persegi panjang 216. Setengah lingkaran berjari-jari 6 luasnya ½×3,14×36=56,52. Total 272,52 m².'),
    makeQuestion('Membuat keputusan berbasis kendala','Sebuah bus memiliki 44 kursi. Panitia harus mengangkut 126 siswa dan 5 pendamping, dan setiap perjalanan harus membawa semua pendamping.','Jumlah perjalanan minimum adalah …',['2','3','4','5','6'],1,'Total 131 orang. Tiga perjalanan menyediakan 132 kursi, cukup; dua hanya 88 kursi.'),
    makeQuestion('Pernyataan dari model','Biaya parkir terdiri atas tarif masuk Rp4.000 yang mencakup jam pertama dan Rp2.500 untuk setiap jam atau bagian jam berikutnya. Rina masuk pukul 09.20 dan keluar pukul 12.05.','Pernyataan yang benar adalah …',['Rina membayar Rp6.500.','Rina membayar Rp9.000.','Rina membayar Rp11.500.','Rina membayar Rp12.000.','Rina membayar Rp14.000.'],1,'Durasi 2 jam 45 menit: satu jam pertama tercakup tarif masuk, sedangkan sisa 1 jam 45 menit dibulatkan menjadi dua jam tambahan. Total Rp4.000 + 2×Rp2.500 = Rp9.000.'),
  ]
};

// Paket 2 memakai soal PK teknis tingkat lanjut; semua butir berbeda dari Paket 1.
SNBT_TRYOUT_DATA_PAKET2.pk.questions=[
  makeQuestion('Persamaan rasional','Untuk x ≠ 2, bentuk (x² − 4) dibagi (x − 2) dapat disederhanakan. Persamaan hasil penyederhanaan itu disamakan dengan 4.','Himpunan penyelesaian persamaan tersebut adalah …',['Tidak ada solusi real.','x = 2.','x = 4.','x = 2 atau x = 4.','Semua bilangan real.'],0,'Untuk x ≠ 2, (x²−4)/(x−2) = (x−2)(x+2)/(x−2) = x+2. Persamaan x+2=4 memberi x=2, tetapi nilai itu dilarang oleh syarat awal. Jadi tidak ada solusi.'),
  makeQuestion('Selisih nilai fungsi','Diberikan f(x)=x²−3x+1. Perhitungan f(a+1)−f(a) dapat dilakukan tanpa mengembangkan seluruh bentuk kuadrat secara terpisah.','Bentuk sederhananya adalah …',['2a−2','2a−1','2a+1','a−2','a²−2a'],0,'f(a+1)=a²−a−1, sedangkan f(a)=a²−3a+1. Selisihnya (a²−a−1)−(a²−3a+1)=2a−2.'),
  makeQuestion('Akar dan koefisien','Akar-akar persamaan 2x²−5x−3=0 adalah α dan β. Nilai yang diminta dapat diperoleh dari jumlah dan hasil kali akar tanpa mencari masing-masing akar.','Nilai α²+β² adalah …',['25/4','31/4','37/4','41/4','49/4'],2,'Dari rumus Vieta, α+β=5/2 dan αβ=−3/2. Maka α²+β²=(α+β)²−2αβ=25/4+3=37/4.'),
  makeQuestion('Pertidaksamaan nilai mutlak','Sebuah nilai x harus memenuhi |2x−3|<5. Tafsirkan nilai mutlak sebagai jarak 2x−3 dari nol.','Himpunan penyelesaiannya adalah …',['−1<x<4','−4<x<1','x<−1 atau x>4','x≤−1 atau x≥4','−1≤x≤4'],0,'Pertidaksamaan setara dengan −5<2x−3<5. Tambahkan 3 sehingga −2<2x<8, lalu bagi 2: −1<x<4. Batas tidak ikut karena tanda ketat.'),
  makeQuestion('Persamaan eksponen','Untuk x real, persamaan 4^(x+1)=8^(2x−1) memiliki basis yang dapat ditulis sebagai pangkat 2.','Nilai x adalah …',['1','5/4','3/2','7/4','2'],1,'4^(x+1)=2^(2x+2) dan 8^(2x−1)=2^(6x−3). Karena basis sama, 2x+2=6x−3, sehingga 4x=5 dan x=5/4.'),
  makeQuestion('Logaritma dan domain','Persamaan logaritma berikut hanya sah jika kedua argumen positif: log₂(x−1)+log₂(x+1)=3.','Penyelesaian real yang memenuhi domain adalah …',['−3','−1','1','3','−3 dan 3'],3,'Domain mengharuskan x>1. Gabungkan logaritma: log₂((x−1)(x+1))=3, sehingga x²−1=8 dan x²=9. Akar yang memenuhi x>1 hanya x=3.'),
  makeQuestion('Sistem linear berparameter','Sistem 2x+ky=4 dan x+2y=3 memiliki tepat satu pasangan solusi jika determinan matriks koefisiennya tidak nol.','Nilai k yang membuat sistem tidak memiliki solusi tunggal adalah …',['−4','−2','0','2','4'],4,'Determinan matriks [[2,k],[1,2]] adalah 4−k. Sistem tidak memiliki solusi tunggal saat determinan nol, yaitu k=4.'),
  makeQuestion('Inequality kuadrat','Grafik y=x²−5x+6 memotong sumbu-x di dua titik. Nilai y tidak negatif pada bagian luar interval antara kedua akar.','Himpunan x yang memenuhi x²−5x+6 ≥ 0 adalah …',['2≤x≤3','x≤2 atau x≥3','x<2 atau x>3','x≥2','x≤3'],1,'Faktorkan menjadi (x−2)(x−3)≥0. Hasil kali dua faktor bernilai nonnegatif di luar akar: x≤2 atau x≥3.'),
  makeQuestion('Barisan rekursif','Barisan didefinisikan oleh a₁=2 dan aₙ₊₁=3aₙ−2. Mengurangi setiap suku dengan 1 menghasilkan barisan geometri.','Nilai a₅ adalah …',['79','80','82','121','243'],2,'Misalkan bₙ=aₙ−1. Maka b₁=1 dan bₙ₊₁=3bₙ, sehingga bₙ=3^(n−1). Jadi a₅=3⁴+1=82.'),
  makeQuestion('Jumlah deret geometri','Enam suku pertama deret geometri adalah 3, −6, 12, dan seterusnya.','Jumlah keenam suku tersebut adalah …',['−63','−45','−21','63','189'],0,'Rasio r=−2. S₆=3(1−(−2)⁶)/(1−(−2))=3(1−64)/3=−63.'),
  makeQuestion('Domain fungsi akar rasional','Fungsi g(x)=akar dari (x−1)/(x+2) bernilai real jika pecahan di dalam akar tidak negatif dan penyebut tidak nol.','Domain g adalah …',['x<−2 atau x≥1','x≤−2 atau x>1','−2<x≤1','x≥−2','semua bilangan real kecuali −2'],0,'Titik kritisnya −2 dan 1. Uji tanda pecahan menunjukkan nilainya nonnegatif pada x<−2 dan x≥1. x=−2 dikeluarkan karena penyebut nol; x=1 boleh karena nilai akar 0.'),
  makeQuestion('Fungsi nilai mutlak','Didefinisikan h(x)=|x−2|+x untuk semua x real. Bentuk fungsi berubah ketika x melewati 2.','Range h adalah …',['(−∞,2]','[2,∞)','(0,∞)','semua bilangan real','[0,∞)'],1,'Jika x<2, h=2−x+x=2. Jika x≥2, h=x−2+x=2x−2≥2. Nilai terkecil 2 tercapai untuk semua x≤2; semua nilai di atas 2 juga tercapai.'),
  makeQuestion('Geometri koordinat','Titik A(1,2), B(5,4), dan C(k,8) membentuk segitiga. Diketahui 0<k<13 dan luas segitiga tersebut 7 satuan luas.','Nilai k adalah …',['4','5','6','7','20'],2,'Luas = ½|det((4,2),(k−1,6))| = ½|24−2(k−1)|=|13−k|. Maka |13−k|=7 memberi k=6 atau 20. Syarat 0<k<13 memilih k=6.'),
  makeQuestion('Lingkaran dalam bentuk umum','Persamaan lingkaran x²+y²−6x+4y−12=0 dapat ditulis sebagai jumlah dua kuadrat setelah melengkapkan kuadrat.','Jari-jari lingkaran adalah …',['3','4','5','6','25'],2,'Kelompokkan x²−6x+y²+4y=12. Setelah melengkapkan kuadrat: (x−3)²+(y+2)²=25, sehingga jari-jari √25=5.'),
  makeQuestion('Identitas trigonometri','Sudut A lancip dan sin A=3/5. Karena A lancip, cos A bernilai positif.','Nilai cos 2A adalah …',['−7/25','0','7/25','16/25','24/25'],2,'cos A=4/5 dari segitiga 3−4−5. Identitas cos 2A=cos²A−sin²A memberi 16/25−9/25=7/25.'),
  makeQuestion('Determinan berparameter','Matriks M memiliki baris (1,2,0), (0,a,1), dan (2,1,3). Nilai a dipilih agar matriks singular.','Nilai a adalah …',['−3','−1','0','1','3'],1,'Determinannya =1(3a−1)−2(0−2)=3a−1+4=3a+3. Matriks singular saat determinan 0, jadi a=−1.'),
  makeQuestion('Kombinatorika dengan larangan','Dari 8 peserta, termasuk R dan S, akan dipilih 3 orang untuk sebuah tim. R dan S tidak boleh terpilih bersama. Urutan anggota tim tidak diperhitungkan.','Banyak tim yang mungkin adalah …',['42','48','50','52','56'],2,'Semua tim C(8,3)=56. Tim yang memuat R dan S sekaligus harus memilih satu orang dari enam peserta lain, ada 6. Jadi yang sah 56−6=50.'),
  makeQuestion('Sebaran dan kuartil','Data terurut adalah 3, 4, 5, 7, 8, 10, 11, 15. Kuartil dihitung dengan membagi data menjadi dua bagian sama banyak, lalu mengambil median tiap bagian.','Jangkauan interkuartil data tersebut adalah …',['5','6','6,5','7','8'],1,'Bagian bawah 3,4,5,7 memiliki Q1=(4+5)/2=4,5. Bagian atas 8,10,11,15 memiliki Q3=(10+11)/2=10,5. IQR=Q3−Q1=6.'),
  makeQuestion('Peluang kombinatorial','Sebuah kantong berisi 2 kartu merah, 3 biru, dan 4 hijau. Tiga kartu diambil sekaligus tanpa pengembalian.','Peluang terambil tepat dua warna berbeda adalah …',['1/3','55/84','2/3','3/4','5/6'],1,'Total cara C(9,3)=84. Untuk pasangan merah-biru: C(2,2)C(3,1)+C(2,1)C(3,2)=3+6=9. Pasangan merah-hijau memberi 4+12=16; biru-hijau 12+18=30. Total 55 cara, peluang 55/84.'),
  makeQuestion('Pernyataan aljabar','Bilangan real a,b,c memenuhi a+b+c=6 dan ab+bc+ca=9. Gunakan identitas kuadrat jumlah untuk menentukan nilai simetrisnya.','Pernyataan yang benar adalah …',['a²+b²+c²=9','a²+b²+c²=18','a²+b²+c²=27','a²+b²+c²=36','Nilainya tidak dapat ditentukan'],1,'(a+b+c)²=a²+b²+c²+2(ab+bc+ca). Maka 36=a²+b²+c²+18, sehingga a²+b²+c²=18.')
];

const p2Passage=(...paragraphs)=>paragraphs.join('\n\n');
const p2LongReads={
  lbi:[
    p2Passage(
      'Di Teluk Aruna, nelayan mulai mengeluhkan perubahan lokasi gerombolan ikan kecil setelah sebuah terminal kapal memperluas jam operasinya. Keluhan itu muncul pada musim yang sama ketika angin barat datang lebih awal.',
      'Sebuah kelompok peneliti memasang perekam akustik di tiga titik: dekat jalur kapal, di teluk terlindung, dan di muara sungai. Mereka memilih lokasi pembanding agar bunyi yang tertangkap tidak hanya mewakili satu kondisi perairan.',
      'Pada minggu pertama, rekaman dekat jalur kapal memang menunjukkan bunyi mesin lebih lama. Namun alat itu juga menangkap suara pompa tambak dan gelombang yang memecah di pemecah ombak.',
      'Nelayan meminta tim mencatat arah arus dan jam kapal melintas. Mereka menjelaskan bahwa ikan sering berpindah mengikuti arus, bahkan ketika lalu lintas kapal tidak berubah.',
      'Tim lalu menyandingkan rekaman dengan catatan perjalanan nelayan, tetapi tidak memakai jumlah ikan total sebagai satu-satunya ukuran. Jumlah perjalanan dan jenis alat tangkap berbeda dari hari ke hari.',
      'Dalam beberapa pekan, lokasi tangkapan menjauh dari jalur kapal. Pada pekan lain, perubahan serupa terjadi juga di teluk pembanding setelah hujan deras mengubah salinitas muara.',
      'Peneliti melaporkan adanya hubungan pada sebagian pengamatan, bukan hubungan sebab-akibat yang sudah pasti. Mereka menyebut cuaca, arus, dan aktivitas terminal sebagai faktor yang masih perlu dipisahkan.',
      'Pemerintah daerah meminta rekomendasi pembatasan jam kapal. Tim menolak memberi angka ambang sebelum pengamatan lintas musim selesai dan sebelum dampaknya bagi nelayan kecil dibahas.'
    ),
    p2Passage(
      'Sebuah kota pesisir menguji layanan pemesanan hasil laut melalui aplikasi koperasi. Pada bulan pertama, 240 pesanan masuk dan 96 selesai dikirim dalam dua hari. Pengelola menganggap jumlah kiriman cepat sebagai ukuran utama mutu layanan.',
      'Bulan berikutnya, pesanan meningkat menjadi 300. Sebanyak 135 pesanan tiba dalam dua hari, sementara sebagian pelanggan memilih tanggal kirim yang lebih lambat karena sedang tidak berada di rumah.',
      'Koperasi menyimpan jumlah pesanan dan waktu pengiriman secara terpisah. Satu pesanan dapat dibatalkan, dijadwalkan ulang, atau dikirim ke alamat yang berbeda dari alamat pemesanan.',
      'Petugas layanan menemukan bahwa sebagian keterlambatan terjadi karena kapal pengangkut tidak berangkat saat gelombang tinggi. Keterlambatan lain terjadi ketika alamat penerima sulit ditemukan.',
      'Tim kemudian membandingkan bukan hanya jumlah kiriman cepat, tetapi juga proporsinya terhadap seluruh pesanan. Perubahan proporsi memberi gambaran berbeda dari kenaikan jumlah absolut.',
      'Wawancara pelanggan menunjukkan ada yang lebih mementingkan kesegaran daripada kecepatan, sedangkan restoran meminta kepastian jadwal agar dapat mengatur persediaan.',
      'Pengelola memutuskan menguji kategori layanan yang berbeda, sebab satu angka waktu tidak menjelaskan seluruh pengalaman pelanggan. Mereka juga menghindari menyebut kenaikan volume sebagai perbaikan mutu tanpa ukuran pembanding.',
      'Laporan akhir menyebut hasil awal menjanjikan, tetapi menyarankan pemantauan pembatalan, kondisi laut, dan kepuasan pelanggan sebelum perubahan prosedur diterapkan ke semua rute.'
    ),
    p2Passage(
      'Di rumah kaca sekolah, dua petak selada memperoleh pupuk cair dengan frekuensi berbeda. Petak A diberi pupuk setiap tujuh hari dan petak B setiap empat belas hari selama enam minggu.',
      'Rata-rata berat tanaman di petak A lebih besar pada akhir pengamatan. Guru segera mengaitkan selisih itu dengan frekuensi pemberian pupuk yang lebih tinggi.',
      'Catatan harian memperlihatkan tiga pot A berada dekat panel transparan sehingga menerima cahaya lebih lama pada siang hari. Pot lain tidak ditempatkan secara acak.',
      'Suhu rumah kaca juga berubah saat kipas diperbaiki pada minggu ketiga. Perbaikan itu tidak memengaruhi kedua petak secara sama karena posisi rak berbeda.',
      'Siswa mengukur berat basah, bukan berat kering. Tanaman yang baru disiram dapat tampak lebih berat meskipun pertumbuhan jaringan sebenarnya belum tentu berbeda.',
      'Kelompok lain mengusulkan uji ulang dengan jumlah tanaman sama, posisi pot diacak, jadwal penyiraman seragam, dan pencatatan cahaya tiap hari.',
      'Guru menerima bahwa pengamatan pertama menunjukkan perbedaan, tetapi mengingatkan bahwa satu perbedaan hasil tidak mengisolasi satu penyebab jika kondisi lain berubah bersamaan.',
      'Laporan akhirnya menyebut frekuensi pupuk sebagai dugaan yang layak diuji, bukan kesimpulan final. Pengulangan terkontrol diperlukan sebelum sekolah mengubah panduan budidaya.'
    ),
    p2Passage(
      'Sebuah rumah sakit daerah membuka ruang penyimpanan dokumen lama untuk relawan digitalisasi. Akses ke ruang itu hanya diberikan kepada orang yang telah mengikuti pelatihan keamanan arsip.',
      'Pelatihan tersebut membahas cara menangani kertas rapuh, menjaga kerahasiaan identitas pasien, dan mencatat setiap peminjaman berkas.',
      'Sebagian peserta juga memiliki sertifikat pertolongan pertama, tetapi sertifikat itu bukan syarat untuk memasuki ruang arsip.',
      'Dita tercatat sebagai petugas ruang arsip pada jadwal hari Selasa. Koordinator memeriksa daftar petugas sebelum memberikan kunci ruangan.',
      'Dalam aturan tertulis, pelatihan merupakan syarat perlu untuk penugasan, tetapi tidak otomatis menjamin seseorang mendapat tugas. Jumlah relawan yang diterima tetap bergantung pada kebutuhan jadwal.',
      'Kartu akses diberikan setelah pelatihan selesai dan tanda tangan kerahasiaan diserahkan. Petugas yang belum memenuhi salah satu syarat tidak boleh membuka lemari arsip.',
      'Koordinator menekankan bahwa kepemilikan sertifikat tambahan tidak dapat menggantikan pelatihan keamanan dokumen. Kedua hal tersebut memiliki tujuan yang berbeda.',
      'Catatan penugasan Dita menjadi bukti bahwa syarat pelatihan telah dipenuhi menurut aturan yang berlaku, walaupun tidak memberi informasi tentang sertifikat pertolongan pertamanya.'
    ),
    p2Passage(
      'Sebuah perusahaan layanan antrean digital mengadakan survei kepada 80 pelanggan yang datang pada hari kerja. Sebanyak 62 responden memilih sistem layar dibandingkan antrean kertas.',
      'Survei itu dilaksanakan di satu cabang yang baru memasang layar besar dan menyediakan petugas untuk membantu pengguna. Cabang lain masih memakai nomor kertas.',
      'Manajer menyimpulkan bahwa hampir seluruh pelanggan di kota menghendaki sistem digital. Pernyataan itu kemudian dimasukkan ke proposal perluasan layanan.',
      'Tim evaluasi menyadari bahwa pengunjung hari kerja mungkin memiliki pola berbeda dari pengunjung akhir pekan. Warga yang tidak nyaman dengan perangkat juga mungkin menghindari cabang tersebut.',
      'Mereka meminta data dari cabang pembanding, kelompok pengguna dengan rentang usia berbeda, dan catatan pelanggan yang memerlukan bantuan petugas.',
      'Survei lanjutan juga perlu menjelaskan apakah pilihan responden berarti kemudahan, kecepatan, atau sekadar kebaruan layar yang baru dipasang.',
      'Jumlah responden cukup untuk menggambarkan jawaban kelompok yang disurvei, tetapi tidak dengan sendirinya menghapus bias lokasi dan cara pemilihan peserta.',
      'Laporan yang lebih hati-hati menyebut mayoritas responden di cabang tersebut menyukai layar. Klaim tentang seluruh kota menunggu sampel yang lebih beragam.'
    ),
    p2Passage(
      'Sebuah perpustakaan kampung memperpanjang jam buka hingga pukul sembilan malam setelah pekerja pasar meminta waktu kunjungan yang lebih sesuai dengan jadwal kerja mereka.',
      'Pada bulan pertama, jumlah pengunjung setelah pukul enam meningkat. Namun, total kunjungan harian hampir sama dengan bulan sebelumnya.',
      'Pengelola ingin mengetahui apakah kebijakan itu benar-benar membuka akses bagi orang yang sebelumnya tidak dapat datang, atau hanya memindahkan waktu kunjungan pelanggan tetap.',
      'Buku tamu lama hanya mencatat jumlah pengunjung dan jam masuk. Nama yang dicatat tidak selalu dapat dipakai untuk mengenali orang yang sama karena banyak pengunjung datang bersama keluarga.',
      'Petugas mengusulkan survei singkat tentang kebiasaan kunjungan sebelum perubahan, alasan datang malam, dan pilihan waktu jika perpustakaan tutup lebih awal.',
      'Mereka juga berencana memeriksa kelompok yang menggunakan layanan peminjaman, ruang belajar, dan akses internet, karena kebutuhan malam mungkin berbeda.',
      'Perbandingan total kunjungan saja tidak dapat membedakan akses baru dari perpindahan waktu. Wawancara pengunjung yang dahulu jarang datang dapat memberi bukti lebih langsung.',
      'Evaluasi akan berlangsung beberapa bulan agar perubahan tidak dinilai hanya dari minggu pembukaan yang mungkin dipengaruhi rasa ingin tahu warga.'
    ),
    p2Passage(
      'Di sebuah persemaian mangrove, petugas mencatat bibit yang tumbuh selama empat minggu. Jumlahnya berturut-turut 48, 57, 68, dan 81.',
      'Koordinator tidak menganggap pertumbuhan sebagai persentase tetap. Ia memeriksa selisih antarminggu, yaitu 9, 11, dan 13 bibit.',
      'Selisih tersebut bertambah dua setiap minggu dalam catatan yang tersedia. Jika pola itu berlanjut, selisih berikutnya diperkirakan 15.',
      'Pola hitung digunakan untuk menyusun kebutuhan wadah, bukan untuk menjanjikan jumlah bibit yang pasti tumbuh di lapangan.',
      'Hujan, kadar garam, dan kualitas benih dapat mengubah hasil aktual. Karena itu, proyeksi matematis dicatat terpisah dari jumlah yang benar-benar terukur.',
      'Petugas membuat tabel yang memuat nilai awal dan setiap perubahan agar anggota tim dapat menelusuri dari mana angka perkiraan berasal.',
      'Mereka juga menghindari penggunaan istilah “pertumbuhan tetap” karena selisih bertambah, sedangkan rasio antarnilai tidak sama.',
      'Perkiraan minggu kelima menjadi 96 bibit menurut aturan selisih yang diberikan. Angka itu merupakan lanjutan pola, bukan kepastian biologis.'
    ),
    p2Passage(
      'Sebuah inkubator laboratorium mempunyai alarm yang akan menyala jika suhu melampaui 40 derajat Celsius. Selama satu sesi pengujian, layar tidak menunjukkan alarm.',
      'Petugas diminta menarik kesimpulan berdasarkan aturan perangkat dengan asumsi sensor, kabel, layar, dan perangkat lunak bekerja normal.',
      'Catatan suhu maksimum yang tampil adalah 39,8 derajat. Nilai itu masih berada di bawah ambang yang memicu peringatan.',
      'Teknisi menjelaskan bahwa aturan bersifat satu arah: suhu di atas ambang menimbulkan alarm. Dengan sistem yang normal, tidak munculnya alarm menyingkirkan kondisi yang seharusnya memicu alarm.',
      'Di luar asumsi tersebut, sensor rusak atau layar mati dapat membuat kesimpulan tidak sah. Karena soal menetapkan sistem normal, kemungkinan kerusakan itu tidak dipakai.',
      'Petugas tetap mencatat hasil pengujian untuk memastikan tidak ada pesan kesalahan lain yang muncul pada saat bersamaan.',
      'Logika ini berbeda dari mengatakan bahwa suhu pasti jauh di bawah 40 derajat. Suhu dapat saja mendekati ambang tanpa melewatinya.',
      'Dengan demikian, kesimpulan yang sah hanya menyangkut kondisi pemicu yang ditetapkan oleh aturan alat, bukan keadaan suhu pada waktu lain.'
    ),
    p2Passage(
      'Dua kelompok siswa mengamati burung di lahan basah. Kelompok A berisi 12 siswa dan mencatat rata-rata tujuh spesies per siswa, sedangkan kelompok B berisi 20 siswa dengan rata-rata lima spesies.',
      'Koordinator menyebut A mengamati lebih banyak spesies secara keseluruhan karena nilai rata-ratanya lebih besar.',
      'Setiap anggota mencatat temuan sendiri, lalu beberapa catatan digabung jika spesies yang sama terlihat pada hari yang sama. Karena itu, jumlah catatan individu belum tentu sama dengan jumlah spesies unik di lokasi.',
      'Untuk membandingkan total catatan individu, rata-rata harus dikalikan dengan jumlah anggota pada masing-masing kelompok.',
      'Perhitungan tersebut menghasilkan 84 catatan untuk A dan 100 untuk B. Nilai itu masih bukan jumlah spesies unik gabungan.',
      'Jika tujuan penelitian adalah mengukur keragaman lokasi, tim perlu menghapus pengulangan spesies dan menyeragamkan durasi pengamatan.',
      'Rata-rata menjelaskan capaian per siswa, sementara total menjelaskan akumulasi seluruh catatan. Keduanya menjawab pertanyaan berbeda.',
      'Laporan yang baik menyebut ukuran mana yang digunakan dan tidak menyamakan rata-rata tinggi dengan total yang lebih besar.'
    )
  ]
};

p2LongReads.lbi.push(
  p2Passage('Sebuah laboratorium pangan membandingkan tempe yang disimpan dalam wadah berpori dan wadah tertutup rapat. Kedua jenis wadah diletakkan di lemari pendingin dengan suhu yang sama.','Sampel dalam wadah berpori bertahan lebih lama sebelum menunjukkan perubahan aroma. Peneliti menduga pertukaran udara berperan, tetapi pengamatan awal belum menjelaskan mekanisme tersebut.','Kelembapan di dalam setiap wadah tidak diukur. Padahal, wadah yang berbeda dapat menahan uap air dalam kadar yang berlainan meskipun suhu lemari sama.','Tim mencatat waktu sejak tempe diproduksi, jenis kedelai, jumlah ragi, dan ketebalan potongan. Variasi bahan dapat memengaruhi kecepatan perubahan sehingga perlu dijaga tetap sebanding.','Pada uji berikutnya, sensor kecil ditempatkan di beberapa wadah dan posisi sampel di lemari diacak. Pengacakan mengurangi kemungkinan satu jenis wadah selalu berada di bagian yang lebih dingin.','Peneliti juga mengulang pengujian dengan beberapa batch produksi. Satu batch saja mungkin memiliki kadar air atau aktivitas fermentasi yang tidak mewakili produksi harian.','Dugaan tentang udara baru akan menguat jika perbedaan ketahanan tetap muncul setelah kelembapan, suhu, dan kondisi awal sampel dicatat.','Laporan sementara tidak menyebut wadah berpori sebagai penyebab pasti. Ia menyebutnya sebagai pola yang layak diuji dengan pengukuran tambahan.'),
  p2Passage('Sebuah kelurahan membagi jam layanan administrasi menjadi sif pagi dan sore setelah warga yang bekerja mengeluhkan sulit mengurus dokumen. Perubahan itu diuji selama dua bulan.','Jumlah warga yang datang setelah pukul empat bertambah dibandingkan periode sebelumnya. Namun, jumlah berkas yang selesai diproses setiap hari tidak berubah berarti.','Petugas mengira layanan sore akan meningkatkan keluaran karena lebih banyak warga dapat hadir. Catatan ternyata menunjukkan beberapa berkas sore memerlukan pemeriksaan lanjutan pada hari berikutnya.','Kelurahan mencatat kedatangan, jenis permohonan, waktu tunggu, berkas yang selesai, dan alasan berkas tertunda. Masing-masing indikator menggambarkan bagian layanan yang berbeda.','Wawancara memperlihatkan bahwa sebagian warga kini tidak perlu meminta izin meninggalkan pekerjaan. Bagi kelompok itu, perubahan akses tetap berguna walaupun jumlah berkas harian sama.','Di sisi lain, jumlah petugas tidak bertambah. Sif sore menggunakan tim yang sama secara bergiliran sehingga kapasitas pemeriksaan tidak otomatis meningkat.','Evaluasi memisahkan perubahan pola kedatangan dari perubahan produktivitas. Keduanya tidak boleh disamakan hanya karena berlangsung setelah kebijakan diberlakukan.','Kesimpulan paling kuat adalah layanan sore mengubah waktu akses warga, sedangkan peningkatan jumlah permohonan yang selesai belum terbukti.'),
  p2Passage('Tiga sumur di Desa Lembah diuji untuk memahami perbedaan kadar garam. Sampel pertama diambil setelah hujan, sampel kedua pada puncak musim kering, dan sampel ketiga setelah kemarau panjang.','Angka dari sumur C paling tinggi. Seorang petugas menyebut sumur itu mungkin berada di lapisan air tanah yang lebih asin.','Ahli hidrologi meminta agar pengukuran tidak langsung dianggap sebagai tren lokasi. Curah hujan dan lama musim kering dapat mengubah konsentrasi air tanah.','Setiap sumur juga memiliki kedalaman dan konstruksi berbeda. Perbedaan itu dapat memengaruhi lapisan air yang masuk ke dalam sampel.','Tim merencanakan pengambilan sampel pada tanggal yang berdekatan di ketiga lokasi, lalu mengulangnya pada beberapa musim.','Catatan warga tentang rasa air berguna sebagai petunjuk, tetapi tidak menggantikan pengukuran laboratorium dengan prosedur seragam.','Perbandingan yang adil memerlukan metode, alat, waktu, dan cara penyimpanan sampel yang sebanding.','Sebelum kondisi tersebut dipenuhi, data hanya menunjukkan hasil pada waktu pengambilan masing-masing, bukan perbedaan tetap antarlokasi.'),
  p2Passage('Sebuah artikel pendidikan menyatakan bahwa pembelajaran di luar ruang selalu lebih efektif karena siswa dapat melihat objek secara langsung. Contohnya adalah kegiatan mengamati batuan di halaman sekolah.','Siswa mengelompokkan batu berdasarkan tekstur dan warna, lalu mengerjakan kuis singkat setelah kegiatan satu jam. Sebagian besar mampu menyebutkan ciri yang diamati.','Penulis menggunakan keberhasilan kegiatan itu untuk mendukung klaim yang luas tentang semua mata pelajaran dan semua siswa.','Tidak ada kelompok pembanding yang belajar materi sama di kelas. Hasil kuis juga tidak dibandingkan dengan kemampuan awal siswa.','Kegiatan luar ruang bisa memberi pengalaman konkret, tetapi cuaca, kebisingan, akses fisik, dan rancangan tugas dapat memengaruhi hasilnya.','Guru lain mengusulkan uji perbandingan dengan materi, waktu, dan evaluasi yang sama, tetapi metode belajar berbeda.','Hasil dari satu kelas akan tetap terbatas; penelitian di beberapa sekolah dapat melihat apakah pola itu bertahan pada kondisi lain.','Contoh tersebut memperlihatkan bahwa kegiatan dapat berjalan, tetapi belum membuktikan keunggulan universal metode luar ruang.'),
  p2Passage('Seorang penulis membuka laporan akses kesehatan dengan kisah seorang pasien yang menempuh dua jam menuju klinik. Pasien itu tinggal di kecamatan yang hanya dilayani kendaraan umum pada jam tertentu.','Kisah tersebut menjelaskan pengalaman yang dapat dibayangkan pembaca, tetapi satu orang tidak menggambarkan seluruh penduduk.','Setelah kisah pembuka, laporan menyajikan peta jarak klinik dan waktu perjalanan dari setiap kecamatan. Data itu menunjukkan bahwa beberapa wilayah menghadapi hambatan berbeda.','Penulis kemudian membandingkan klinik keliling, subsidi perjalanan, dan penambahan jadwal layanan. Masing-masing pilihan memiliki biaya dan jangkauan yang tidak sama.','Wawancara tambahan dilakukan kepada warga lanjut usia, keluarga dengan anak kecil, serta orang yang membutuhkan pemeriksaan rutin.','Kisah personal membantu pembaca memahami mengapa persoalan penting, sedangkan data wilayah memperluas gambaran di luar pengalaman pasien tersebut.','Pilihan kebijakan baru dibahas setelah penulis menguraikan sebaran masalah dan kebutuhan kelompok terdampak.','Dengan susunan itu, anekdot berfungsi sebagai ilustrasi awal, bukan bukti tunggal untuk menentukan kebijakan seluruh daerah.'),
  p2Passage('Di beberapa desa, survei rumah tangga menemukan bahwa penggunaan kompor listrik berkaitan dengan berkurangnya pembelian kayu bakar. Desa yang dekat jaringan listrik juga mencatat pendapatan rata-rata lebih tinggi.','Peneliti tidak menganggap hubungan tersebut sebagai bukti bahwa kompor listrik sendirilah yang menurunkan pembelian kayu.','Akses listrik, pendapatan, ukuran rumah, dan jarak ke hutan dapat berkaitan satu sama lain. Faktor-faktor itu mungkin memengaruhi pilihan bahan bakar secara bersamaan.','Rumah dengan pendapatan lebih tinggi mungkin memiliki lebih banyak pilihan alat masak, sementara desa terpencil menghadapi pasokan listrik yang tidak stabil.','Tim mengusulkan perbandingan rumah dengan kondisi sosial serupa tetapi tingkat akses energi berbeda. Mereka juga ingin mengamati perubahan sebelum dan sesudah jaringan diperluas.','Catatan pengeluaran bahan bakar dapat melengkapi jawaban survei karena responden mungkin lupa jumlah kayu yang dibeli.','Laporan juga membedakan pengurangan pembelian dari pengurangan pemakaian; keluarga dapat memakai kayu yang dikumpulkan sendiri.','Hubungan yang ditemukan menjadi petunjuk untuk penelitian berikutnya, bukan dasar untuk memastikan satu penyebab tunggal.'),
  p2Passage('Sebuah kebun percobaan membandingkan tiga teknik irigasi berdasarkan jumlah air yang digunakan untuk setiap kilogram hasil panen. Teknik A memakai 180 liter, B 150 liter, dan C 165 liter.','Pengelola tertarik pada teknik B karena nilai indikatornya paling rendah. Ia mengusulkan agar teknik tersebut diterapkan di semua petak.','Namun, ukuran petak dan jumlah panen tiap teknik berbeda. Angka per kilogram tidak langsung memberi tahu total hasil panen atau kebutuhan air satu musim.','Biaya pompa, pemasangan pipa, dan perawatan tidak dicatat dalam tabel. Pada lahan berbukit, kebutuhan energi untuk mengalirkan air mungkin mengubah biaya keseluruhan.','Jenis tanaman juga berbeda di beberapa petak. Tanaman dengan akar dangkal dapat merespons irigasi secara berbeda dari tanaman berakar dalam.','Tabel mendukung satu perbandingan terbatas: konsumsi air per kilogram yang tercatat. Ia tidak memuat semua ukuran yang dibutuhkan untuk menetapkan teknik terbaik.','Tim berencana menguji teknik yang sama pada petak seragam dan melaporkan hasil, biaya, serta kebutuhan tenaga secara terpisah.','Sebelum data itu tersedia, simpulan paling aman hanya menyebut B terendah pada indikator air per kilogram dalam tabel.'),
  p2Passage('Sebuah lembaga pelatihan memindahkan kelas dari pagi ke siang agar peserta yang bekerja dapat hadir. Setelah perubahan, jumlah pendaftar bertambah.','Pada periode yang sama, lembaga itu menyiarkan promosi melalui radio lokal dan menghapus biaya pendaftaran.','Pengelola menyatakan jadwal siang menjadi penyebab kenaikan. Klaim itu mungkin benar bagi sebagian pendaftar, tetapi perubahan lain terjadi bersama-sama.','Catatan pendaftaran belum menanyakan sumber informasi yang membuat peserta mengetahui program. Formulir juga tidak mencatat jadwal kerja calon peserta.','Tim evaluasi mengusulkan survei kepada pendaftar dan orang yang tidak jadi mendaftar, termasuk alasan memilih atau menolak jadwal.','Perbandingan tahun lalu saja kurang memadai jika biaya dan promosi berbeda. Data dari kelas sejenis yang jadwalnya tidak berubah dapat menjadi pembanding tambahan.','Hasil yang akan dicari bukan sekadar jumlah pendaftar, melainkan apakah kelompok yang sebelumnya terkendala waktu kini benar-benar terjangkau.','Tanpa informasi itu, jadwal baru baru dapat dikatakan bertepatan dengan kenaikan pendaftaran, belum sebagai satu-satunya penyebab.'),
  p2Passage('Di sebuah pusat dokumentasi, petugas mengelompokkan kertas berdasarkan masa, pembuat, dan tujuan penggunaannya. Beberapa catatan dibuat oleh warga, sedangkan dokumen lain berasal dari kantor pemerintah.','Satu bundel berisi surat, kuitansi, dan daftar pengiriman yang ditemukan di rumah seorang mantan pegawai. Tidak semua tanggal dapat dibaca dengan jelas.','Kurator tidak mengisi bagian yang pudar berdasarkan perkiraan. Ia mencatat ketidakpastian agar peneliti berikutnya tahu mana informasi yang terbaca dan mana yang ditafsirkan.','Seorang relawan menyarankan satu label umum supaya pencarian lebih cepat. Kurator khawatir label itu menyembunyikan perbedaan fungsi dokumen.','Surat dapat menunjukkan hubungan antarorang, sedangkan kuitansi menunjukkan transaksi dan daftar pengiriman membantu menelusuri pergerakan barang.','Katalog yang baik memberi akses tanpa mengubah dugaan menjadi kepastian. Istilah yang dipakai juga perlu konsisten agar pengguna memahami kategori yang sama.','Petugas menguji katalog dengan meminta dua peneliti mencari dokumen yang sama. Perbedaan hasil membantu memperbaiki kata kunci dan deskripsi.','Klasifikasi akhirnya mempertahankan kategori yang bermakna, meskipun pencarian memerlukan beberapa langkah tambahan.'),
  p2Passage('Sebuah perusahaan rintisan mengiklankan botol minum sebagai pilihan yang lebih ramah lingkungan daripada botol sekali pakai. Iklan itu menonjolkan bahan yang dapat didaur ulang di sejumlah fasilitas kota.','Perusahaan belum membandingkan berapa kali botol digunakan sebelum hilang atau rusak. Dampak pencucian dan pengangkutan produk juga tidak dihitung.','Pakar lingkungan menjelaskan bahwa satu bahan tidak otomatis lebih baik pada semua tahap siklus hidup. Produksi, masa pakai, cara pembuangan, dan fasilitas setempat perlu dipertimbangkan.','Botol ringan dapat mengurangi bahan saat pengiriman, sedangkan bahan lain mungkin lebih mudah diproses ulang di fasilitas yang tersedia.','Konsumen juga menggunakan botol dengan kebiasaan berbeda. Satu orang menggunakannya bertahun-tahun; orang lain dapat menyimpannya tanpa pernah memakainya.','Penilaian yang bertanggung jawab membandingkan fungsi yang sama dan menetapkan batas analisis secara jelas. Klaim “selalu lebih baik” memerlukan bukti luas.','Perusahaan kemudian menerbitkan keterangan tentang bahan, ketahanan, dan lokasi fasilitas daur ulang yang benar-benar menerima produk tersebut.','Keputusan kemasan dinilai dari konteks penggunaan dan sistem akhir, bukan dari satu ciri bahan saja.'),
  p2Passage('Sebuah kota mengalihkan pembayaran retribusi dari loket ke aplikasi dengan harapan antrean akan berkurang. Pemerintah memperkirakan transaksi warga menjadi lebih cepat.','Uji coba awal berlangsung di pusat kota yang memiliki jaringan seluler kuat dan penggunaan telepon pintar tinggi. Hasil itu dipakai untuk menyusun rencana perluasan.','Petugas belum memeriksa apakah warga di pinggiran memiliki perangkat yang sesuai atau cukup memahami cara memakai aplikasi.','Sebagian pengguna mungkin memerlukan bantuan untuk mengunggah dokumen, membuat kata sandi, atau menangani pesan kegagalan transaksi.','Loket lama juga membantu warga yang tidak memiliki rekening digital dan memberi kesempatan bertanya langsung kepada petugas.','Tim evaluasi menyarankan kanal pendampingan dan opsi pembayaran alternatif selama masa transisi. Kecepatan tidak boleh dihitung hanya dari transaksi yang berhasil.','Data perlu memuat transaksi yang gagal, waktu memperoleh bantuan, dan kelompok yang tidak dapat mengakses layanan.','Asumsi paling penting adalah bahwa warga dapat mengakses serta menggunakan aplikasi; jika tidak, antrean fisik dapat berubah menjadi hambatan digital.'),
  p2Passage('Sebuah kebun percobaan menanam tiga varietas cabai pada petak dengan ukuran sama. Panen pertama terjadi pada satu musim hujan yang relatif pendek.','Varietas P menghasilkan buah paling banyak, varietas Q memiliki bobot rata-rata terbesar, dan varietas R paling jarang terserang hama.','Pengelola ingin merekomendasikan satu varietas untuk seluruh petani di kabupaten. Namun, petani memiliki tujuan berbeda: ada yang menjual berdasarkan jumlah, ada yang berdasarkan bobot, dan ada yang mengutamakan ketahanan tanaman.','Harga jual tiap varietas berubah menurut bentuk, ukuran, dan permintaan pasar. Jumlah buah yang tinggi belum tentu menghasilkan pendapatan terbesar.','Ketahanan terhadap hama juga dapat berubah ketika cuaca dan tekanan hama berbeda. Satu musim belum cukup untuk mengukur kestabilan sifat tersebut.','Tim mengumpulkan biaya benih, kebutuhan pestisida, waktu panen, dan nilai jual untuk melengkapi data produksi.','Uji lintas musim akan membantu melihat apakah keunggulan yang tercatat muncul kembali pada kondisi lain.','Simpulan yang tepat menyesuaikan varietas dengan indikator tujuan dan menahan diri dari menyebut satu jenis terbaik untuk semua keadaan.'),
  p2Passage('Sebuah laporan energi menggunakan istilah “indikasi awal” untuk menyebut penurunan konsumsi setelah penggantian lampu di gedung sekolah. Penulis tidak menyebut hasil itu sebagai bukti final.','Meter listrik mencatat penggunaan selama empat minggu sebelum dan sesudah perubahan. Jadwal sekolah pada kedua periode tidak sepenuhnya sama karena ada kegiatan akhir tahun.','Petugas meminta pengukuran di beberapa musim karena penggunaan pendingin udara dan pencahayaan alami berubah sepanjang tahun.','Gedung pembanding yang belum mengganti lampu dapat membantu memperkirakan perubahan umum, tetapi kondisinya perlu diperiksa agar benar-benar sebanding.','Penulis juga membedakan konsumsi seluruh gedung dari konsumsi per jam penggunaan ruang. Perubahan jadwal dapat mengubah angka total tanpa mengubah efisiensi lampu.','Kata “indikasi” memberi ruang bagi temuan awal untuk diuji ulang. Kata itu tidak berarti data tidak berguna, tetapi membatasi tingkat kepastian.','Laporan mengusulkan pencatatan bulanan serta dokumentasi jumlah ruang yang digunakan. Pembaca dapat menilai apa yang diketahui dan apa yang belum.','Permintaan pengukuran berulang menunjukkan bahwa penulis melihat temuan sebagai pola sementara yang perlu diperkuat.'),
  p2Passage('Sebuah pasar menerapkan uji coba satu hari tanpa kemasan plastik sekali pakai. Petugas mencatat bahwa jumlah sampah kemasan di lokasi pasar turun dibandingkan hari pasar biasa.','Dinas kemudian mengusulkan penutupan pasar selama satu bulan agar kebiasaan baru terbentuk. Pedagang kecil meminta agar dampak terhadap pendapatan dan pasokan ikut diperiksa.','Uji coba belum menghitung apakah pembeli beralih ke toko di jalan sebelah atau membawa barang tanpa kemasan yang kemudian dibuang di tempat lain.','Jumlah pengunjung pada hari uji juga lebih sedikit karena hujan. Perbandingan dengan hari cerah dapat memberi gambaran yang berbeda.','Pedagang menggunakan bahan pengganti dengan harga dan daya tahan yang bervariasi. Pilihan yang cocok untuk satu komoditas belum tentu sesuai untuk komoditas lain.','Penilaian kebijakan perlu mencakup sampah total di sekitar pasar, perubahan biaya, penerimaan pembeli, dan dampak bagi pekerja.','Uji sehari memberi petunjuk, tetapi durasi panjang akan menciptakan konsekuensi yang tidak terukur oleh pengamatan singkat.','Sebelum menutup pasar selama sebulan, dinas perlu merancang evaluasi yang lebih lengkap dan melibatkan pihak yang terdampak.'),
  p2Passage('Peta banjir kabupaten disusun menggunakan citra satelit yang merekam genangan pada malam setelah hujan lebat. Citra itu menunjukkan wilayah luas yang tertutup air.','Di beberapa desa, pepohonan menutupi permukaan tanah sehingga batas genangan sulit dibedakan. Bangunan dan bayangan juga menghasilkan bentuk yang menyerupai air.','Tim kemudian mewawancarai warga tentang lokasi air mencapai rumah dan kapan genangan mulai surut. Kesaksian itu memberi rincian tingkat lingkungan yang tidak tampak jelas di citra.','Petugas memeriksa bekas garis air pada dinding, tiang, dan batang pohon. Tanda fisik membantu menguji ingatan dan menentukan ketinggian relatif genangan.','Citra memberikan cakupan wilayah luas, tetapi waktu pengambilannya terbatas. Wawancara dapat memberi urutan kejadian, walaupun ingatan warga bisa berbeda.','Peneliti menandai area dengan tingkat keyakinan berbeda dan mencatat sumber tiap informasi. Mereka tidak memaksakan semua bukti menjadi satu garis batas yang pasti.','Peta digunakan untuk merencanakan survei lanjutan dan bukan sebagai satu-satunya dasar relokasi rumah.','Penggabungan citra, kesaksian, dan tanda fisik membuat peta lebih dapat diperiksa daripada mengandalkan satu sumber saja.'),
  p2Passage('Sebuah eksperimen membaca dilakukan pada 24 siswa kelas XI di satu sekolah. Setengah kelompok membaca teks digital dengan jeda antarbagian, sedangkan kelompok lain membaca teks yang sama tanpa jeda visual.','Setelah membaca, siswa menjawab pertanyaan yang menguji gagasan utama, hubungan sebab, dan rujukan kata. Kelompok berjeda memiliki nilai rata-rata lebih tinggi pada tes tersebut.','Guru mengingatkan bahwa siswa berasal dari satu tingkat kelas dan satu lingkungan sekolah. Kebiasaan membaca di tempat lain bisa berbeda.','Tes hanya mengukur pemahaman langsung setelah membaca. Penelitian itu tidak menguji daya ingat beberapa hari kemudian atau penerapan informasi pada tugas baru.','Siswa tidak dipilih secara acak dari seluruh sekolah. Pembagian kelompok dilakukan berdasarkan kelas agar jadwal kegiatan lebih mudah diatur.','Peneliti mencatat kondisi tersebut dalam laporan dan menyarankan pengulangan dengan lebih banyak sekolah serta jenis bacaan berbeda.','Hasil percobaan tetap berguna untuk merancang studi lanjutan, tetapi tidak membuktikan bahwa jeda visual membantu setiap pembaca dalam semua situasi.','Klaim yang layak dibatasi pada kelompok, bahan, dan tugas yang benar-benar diuji.'),
  p2Passage('Sebuah koperasi desa memperkenalkan perpustakaan keliling ke tiga dusun yang berjarak jauh dari pusat kecamatan. Kendaraan membawa buku anak, panduan pertanian, dan bacaan umum.','Pada tahun pertama, jumlah peminjaman yang tercatat pada kendaraan meningkat setelah jadwal diumumkan di sekolah dan kelompok warga. Pengelola menyebut kegiatan itu berhasil memperbaiki kebiasaan membaca.','Di dua dusun, taman baca lokal telah meminjamkan buku selama bertahun-tahun, tetapi catatan mereka tidak diminta masuk ke laporan program baru.','Kenaikan pada kendaraan keliling mungkin menunjukkan bahwa layanan baru digunakan. Angka itu belum menunjukkan perubahan seluruh peminjaman di wilayah tersebut.','Jadwal yang diumumkan dan promosi dapat memengaruhi kunjungan. Belum ada kelompok wilayah yang menerima layanan serupa tanpa promosi untuk menjadi pembanding.','Survei kebiasaan membaca sebelum dan sesudah program dapat melengkapi catatan peminjaman, terutama jika melibatkan warga yang tidak memakai kendaraan.','Pencatatan taman baca lokal juga diperlukan agar perubahan total akses tidak dihitung dari satu saluran saja.','Simpulan paling kuat adalah peminjaman yang tercatat pada layanan keliling naik; klaim perubahan perilaku membaca seluruh warga masih memerlukan bukti.'),
  p2Passage('Sebuah tim transportasi mengusulkan penambahan bus pada pukul dua siang karena halte dekat sekolah tampak ramai. Pengamatan awal dilakukan tiga kali pada hari kerja.','Di halte yang sama, penumpang umum juga menunggu bus menuju pasar dan rumah sakit. Petugas belum memisahkan kelompok tersebut dari siswa.','Foto keramaian tidak menunjukkan berapa lama setiap orang menunggu. Sebagian bus mungkin tiba berdekatan, sementara antrean lain terbentuk karena satu keberangkatan terlewat.','Tim ingin memeriksa jumlah penumpang per tujuan, waktu kedatangan, kapasitas bus, dan durasi menunggu selama beberapa minggu.','Data perlu diambil pada masa ujian dan masa sekolah biasa karena pola perjalanan siswa mungkin berubah. Hari hujan juga dapat memengaruhi jumlah pengguna.','Jika siswa menjadi mayoritas dan waktu tunggu panjang berulang, tambahan layanan dapat lebih beralasan. Jika ramai hanya sesaat, perubahan jadwal mungkin cukup.','Petugas akan menggabungkan hitungan otomatis dengan pengamatan manual agar penumpang yang naik tanpa kartu tetap tercatat.','Rekomendasi jadwal sebaiknya didasarkan pada permintaan terukur pada waktu dan kelompok yang benar-benar dituju.'),
  p2Passage('Dalam sebuah esai tentang teknologi udara bersih, paragraf pertama menjelaskan bahwa sensor berbiaya rendah dapat dipasang di banyak lingkungan. Jaringan yang lebih rapat memberi warga gambaran kualitas udara di sekitar rumahnya.','Paragraf berikutnya mengingatkan bahwa pembacaan sensor dipengaruhi suhu, kelembapan, dan partikel tertentu yang bukan polutan sasaran.','Penulis menjelaskan bahwa alat rujukan yang lebih teliti dapat dipakai untuk mengkalibrasi sensor murah secara berkala.','Sensor murah memudahkan perluasan pengamatan, tetapi kualitas angkanya bergantung pada pemeliharaan dan proses kalibrasi.','Pembaca tidak diminta memilih antara jaringan sensor dan alat rujukan. Keduanya menjalankan fungsi berbeda dalam pemantauan.','Perbandingan berkala membantu menemukan penyimpangan pembacaan sebelum data dibagikan kepada masyarakat.','Argumen itu menempatkan keterjangkauan sebagai manfaat dan kalibrasi sebagai syarat penggunaan yang bertanggung jawab.','Paragraf kedua dengan demikian memberi batas dan kondisi bagi manfaat yang diuraikan pada paragraf pertama.'),
  p2Passage('Sebuah pusat belajar menguji ruang tanpa telepon genggam selama dua pekan. Sebanyak 18 siswa mengikuti kuis singkat sebelum dan sesudah kegiatan.','Nilai rata-rata setelah kegiatan lebih tinggi. Pada waktu yang sama, guru mengganti bentuk latihan dengan soal yang lebih menyerupai kuis.','Siswa mengetahui bahwa hasil mereka sedang diamati dan beberapa orang mengaku berusaha lebih keras dari biasanya.','Tidak ada kelompok pembanding yang menjalani latihan serupa tanpa aturan penyimpanan telepon.','Perubahan skor dapat berkaitan dengan fokus yang lebih baik, latihan yang berbeda, atau perubahan usaha karena siswa mengetahui dirinya diamati.','Uji lanjutan dapat membagi kelompok secara sebanding dan mempertahankan bentuk latihan agar faktor yang diuji lebih terisolasi.','Sampel kecil dari satu pusat belajar juga membatasi penerapan hasil ke sekolah lain.','Kesimpulan yang bertanggung jawab mencatat kenaikan skor selama uji, tetapi tidak menetapkan larangan telepon sebagai penyebab tunggal.'),
  p2Passage('Dua kelompok warga memeriksa jadwal layanan perahu penyeberangan setelah muncul laporan tentang waktu tunggu yang berbeda. Kelompok pertama tinggal dekat dermaga dan mencatat perjalanan malam.','Kelompok kedua tinggal lebih jauh dan mencatat perjalanan siang, ketika arus dan jumlah penumpang berbeda. Di antara kedua pengamatan, operator mengganti mesin perahu.','Laporan pertama menyebut suara mesin lebih keras dan perjalanan terasa lambat. Laporan kedua menyebut mesin baru lebih tenang, tetapi tidak membandingkan waktu tempuh secara langsung.','Tim pengelola tidak ingin memilih satu kesaksian lalu mengabaikan yang lain. Mereka memeriksa jarak, waktu, cuaca, muatan, dan kondisi mesin pada setiap perjalanan.','Pengukuran kebisingan perlu dilakukan dengan alat pada jarak yang sama. Durasi perjalanan perlu dicatat dari titik berangkat hingga tiba, bukan berdasarkan perkiraan penumpang.','Wawancara tetap penting karena menjelaskan kenyamanan dan pengalaman warga, tetapi tidak menggantikan ukuran teknis yang diperlukan untuk membandingkan kedua situasi.','Uji yang berulang pada waktu dan rute sebanding dapat menjelaskan apakah perbedaan berasal dari mesin, kondisi perjalanan, atau lokasi pengamat.','Perbedaan laporan menjadi alasan untuk memperbaiki rancangan pengamatan, bukan bukti bahwa salah satu warga pasti keliru.'),
  p2Passage('Sebuah kelas mengikuti kuis yang sama pada dua pekan berturut-turut. Nilai rata-rata pertama 68 dan nilai rata-rata kedua 74. Guru menyebut seluruh kelas menguasai materi dengan lebih baik.','Daftar hadir menunjukkan tiga siswa dengan nilai rendah tidak mengikuti kuis kedua. Rata-rata kelompok yang mengerjakan kuis karena itu tidak membandingkan susunan peserta yang sama.','Beberapa siswa juga mengikuti bimbingan tambahan di luar jam pelajaran. Kegiatan tersebut dapat mendukung pemahaman, tetapi tidak dicatat dalam laporan awal.','Guru perlu membandingkan nilai siswa yang hadir pada kedua kuis, melihat perubahan tiap individu, dan memeriksa apakah tingkat kesulitan kuis sebanding.','Rata-rata kelas dapat naik ketika peserta berubah, bahkan jika kemampuan siswa yang sama tidak berubah. Ukuran ringkasan harus dibaca bersama komposisi datanya.','Catatan soal, kehadiran, waktu pengerjaan, dan bantuan tambahan dapat membantu menafsirkan perbedaan nilai.','Hasil kelompok yang sama dapat menunjukkan perkembangan; seluruh siswa baru dapat dinilai jika data semua peserta tersedia.','Sebelum membuat klaim tentang kemajuan seluruh kelas, guru perlu memeriksa perubahan komposisi peserta dan hasil individual.'),
  p2Passage('Sebuah stasiun cuaca memasang alat baru untuk mengukur hujan di kawasan perbukitan. Petugas membandingkan catatan alat tersebut dengan angka dari stasiun lama yang terletak di lembah.','Pada hari tertentu, alat baru mencatat hujan jauh lebih tinggi. Tim menduga punggung bukit menerima hujan orografis, tetapi posisi alat dan arah angin belum disejajarkan.','Kedua alat memiliki corong penampung dengan diameter berbeda. Daun dan percikan air juga dapat masuk ke corong jika pelindung tidak dipasang seragam.','Teknisi memeriksa kalibrasi dan membandingkan alat portabel di satu lokasi selama beberapa hari. Langkah ini menguji perbedaan alat sebelum menafsirkan perbedaan tempat.','Catatan angin, ketinggian, dan durasi hujan membantu membedakan efek lokasi dari efek prosedur pengukuran.','Warga yang tinggal di lereng memberi informasi tentang genangan, tetapi ingatan mereka tidak dapat menggantikan angka curah hujan yang terukur.','Data baru menjadi lebih kuat ketika prosedur konsisten dan pengukuran berlangsung pada waktu yang sama.','Sebelum kondisi alat diperiksa, selisih dua angka belum cukup untuk menyimpulkan adanya tren curah hujan antarlokasi.')
);

const p2LbiSurvey=p2Passage(
  'Sebuah survei daring tentang kebiasaan membaca dibagikan oleh komunitas penggemar buku melalui milis, forum, dan akun media sosial mereka. Responden mengisi formulir secara sukarela.',
  'Sebagian besar orang yang menjawab mengatakan membaca setiap hari. Penulis laporan kemudian menyebut angka tersebut sebagai gambaran kebiasaan mayoritas penduduk kota.',
  'Daftar anggota komunitas terdiri atas pembaca aktif dan orang yang tertarik pada buku. Mereka mungkin lebih sering membaca dibandingkan penduduk yang tidak mengikuti kegiatan komunitas.',
  'Survei tidak dikirim secara acak ke rumah tangga dan tidak mencatat siapa saja yang memilih untuk tidak menjawab. Karena itu, peluang setiap warga masuk ke sampel tidak sama.',
  'Jumlah respons dapat besar tetapi tetap mengalami bias jika cara perekrutan membuat kelompok tertentu lebih mungkin ikut. Banyaknya jawaban tidak otomatis menjadikan sampel mewakili populasi.',
  'Peneliti menyarankan sampel acak berdasarkan wilayah, usia, dan tingkat pendidikan. Pertanyaan juga perlu menjelaskan apa yang dimaksud dengan “membaca setiap hari”.',
  'Komunitas buku tetap dapat memberi informasi berharga tentang pembaca yang aktif, tetapi cakupan temuannya harus disebut dengan tepat.',
  'Kesimpulan tentang mayoritas kota memerlukan data yang mewakili penduduk kota, bukan hanya responden dari jaringan yang memang memiliki minat membaca.'
);
const p2LbiFinal=[...p2LongReads.lbi.slice(0,18),p2LbiSurvey,...p2LongReads.lbi.slice(18,29)];
const p2LbiClosers=[
  'Rancangan lanjutan akan menempatkan alat pada titik dan waktu sebanding, sehingga pengaruh bunyi kapal dapat diperiksa tanpa mengabaikan arus dan cuaca.',
  'Koperasi akan melaporkan proporsi pengiriman cepat bersama jumlah pesanan, supaya perubahan volume tidak disamakan dengan mutu layanan.',
  'Uji berikutnya mengacak posisi pot dan menyamakan paparan cahaya agar perbedaan hasil lebih layak dikaitkan dengan jadwal pemupukan.',
  'Aturan penugasan membuat status Dita cukup untuk menyimpulkan syarat pelatihan telah dipenuhi, bukan untuk menebak sertifikat tambahannya.',
  'Sebelum perluasan, hasil dari cabang lain dan kelompok pengguna berbeda diperlukan agar suara satu lokasi tidak dianggap mewakili seluruh kota.',
  'Dengan demikian, bukti akses baru perlu mengidentifikasi pengguna yang sebelumnya terhalang, bukan hanya menghitung pergeseran jam kunjungan.',
  'Proyeksi 96 bibit mengikuti pola selisih yang dinyatakan, sedangkan jumlah aktual tetap harus dicatat setelah minggu kelima.',
  'Tidak adanya alarm, dalam asumsi sistem normal, berarti ambang pemicu belum terlampaui pada sesi pengujian itu.',
  'Perbandingan total menghasilkan lebih banyak catatan kelompok B, walaupun rata-rata per siswa kelompok A lebih tinggi.',
  'Pengukuran kelembapan bersama suhu akan membedakan dugaan pertukaran udara dari penjelasan lain atas ketahanan tempe.',
  'Ukuran akses dan ukuran keluaran perlu dilaporkan terpisah agar manfaat jadwal sore tidak dihapus hanya karena kapasitas harian tetap.',
  'Pengambilan serentak lintas musim dapat menunjukkan apakah perbedaan berasal dari letak sumur atau kondisi waktu sampel.',
  'Klaim umum membutuhkan pembanding dan pengulangan; pengalaman satu kelas hanya mendukung kesimpulan terbatas tentang kegiatan itu.',
  'Kisah pasien mengundang perhatian, sementara peta dan data diperlukan untuk menentukan apakah pengalaman serupa tersebar luas.',
  'Hubungan statistik menjadi dasar hipotesis, bukan bukti bahwa penggunaan kompor listrik sendirian mengubah konsumsi kayu.',
  'B pada tabel unggul dalam satuan yang dicatat, tetapi keputusan investasi memerlukan ukuran biaya dan hasil yang belum tersedia.',
  'Kenaikan pendaftar belum memisahkan dampak perubahan jam dari promosi radio dan penghapusan biaya pendaftaran.',
  'Deskripsi yang tepat mempertahankan ketidakpastian dan perbedaan fungsi dokumen, meski kata kunci pencarian menjadi lebih terperinci.',
  'Klaim lingkungan harus menguji masa pakai dan proses akhir, bukan hanya menyebut bahan yang dapat didaur ulang.',
  'Kecepatan aplikasi hanya menjawab sebagian persoalan jika warga tanpa perangkat atau jaringan kehilangan akses ke layanan.',
  'Varietas terbaik bergantung pada sasaran petani, dan uji satu musim belum menentukan kestabilan hasilnya.',
  'Pengukuran lintas musim dapat memperkuat atau mengubah indikasi awal tanpa menganggap angka empat minggu sebagai bukti final.',
  'Uji yang lebih lama perlu menghitung sampah yang berpindah lokasi serta biaya yang ditanggung pedagang dan pembeli.',
  'Peta menyatukan cakupan satelit dengan detail lapangan, tetapi tetap harus menyebut tingkat keyakinan tiap area.',
  'Kesimpulan eksperimen tetap dibatasi pada 24 siswa, teks yang diuji, dan tes pemahaman langsung.',
  'Catatan taman baca dan survei perilaku diperlukan sebelum kenaikan peminjaman pada kendaraan ditafsirkan sebagai kebiasaan baru.',
  'Tambahan armada baru beralasan jika hitungan berulang membuktikan kebutuhan pada kelompok dan waktu yang menjadi sasaran.',
  'Kalibrasi berkala mempertahankan manfaat jaringan sensor luas sekaligus mengurangi risiko salah membaca angka polusi.',
  'Perbandingan individual dan bentuk kuis yang setara diperlukan untuk menilai apakah perubahan nilai mencerminkan peningkatan pemahaman.',
  'Pemeriksaan alat pada satu lokasi yang sama perlu mendahului klaim bahwa lereng menerima curah hujan yang berbeda.'
];
SNBT_TRYOUT_DATA_PAKET2.lbi.questions.forEach((q,i)=>{q.stimulus=p2LbiFinal[i]+'\n\n'+p2LbiClosers[i];});

const p2LongLbe=[
  p2Passage('Farmers along the North Fen have long opened shallow channels to drain spring rain. Recently, heavier storms have carried more soil into the estuary, prompting a regional team to test whether selected channels could be narrowed.','The proposal was limited to several plots. Fields below the road might remain flooded if water were retained without careful timing, so elevation and soil conditions were mapped first.','Farmers supplied notebooks describing when water reached their land and how quickly it receded. The records covered more seasons than the team survey, though units and detail varied.','Gauges were installed at trial plots and comparison plots. Drainage remained unchanged at the comparison sites, while selected openings were narrowed at the trial sites.','Rainfall differed between locations. Researchers recorded storm intensity and the interval between storms rather than assuming that every plot received the same water input.','After one winter, trial plots retained water longer. Some low areas also supported more marsh plants, while farmers near the road reported delays in moving machinery.','The report kept gauge readings separate from farmers’ accounts of access and crop timing. Measurements and interviews answered different questions.','The team proposed another season of monitoring before expansion and agreed to publish both successful and unsuccessful locations.','Because gauges describe storage while residents describe work conditions, the report retained both forms of evidence instead of treating either as complete.'),
  p2Passage('A mountain district considered installing small reservoirs to reduce dry-season shortages. Engineers estimated that a chain of reservoirs could retain runoff, but several villages depended on the same streams for irrigation.','The first design selected sites by slope and soil permeability. It did not yet include a schedule for releasing water downstream.','Farmers noted that an early release might matter more than total stored volume because seedlings need water at a particular stage.','A comparison of two trial valleys found greater water retention at one site, but the second site had received less rain.','The team recorded precipitation, storage depth, and delivery interruptions. It also logged the number of days each field could not be irrigated.','A few households reported easier access to water, while others said the proposed reservoir could shift shortages to lower farms.','The district council asked whether it should fund construction across the whole region. The engineering team recommended another season of monitoring.','Local representatives requested a review process for sites where water retention could interfere with planting.','The trial supports a site-specific benefit so far, but longer observation and attention to downstream effects are needed before broad adoption.'),
  p2Passage('A coastal authority tested a dune-restoration plan at two beaches. At the trial beach, visitors were directed along marked paths and native grass was planted; at the comparison beach, access rules did not change.','Staff mapped plant cover before work began and returned at the end of each month. A storm altered the shoreline midway through the trial.','The comparison site kept its existing access arrangements, allowing the team to observe changes without the new path restrictions.','Rainfall, wind direction, and storm intensity were recorded because each could affect how much sand remained around the plants.','After the season, cover increased at the trial beach. The authority did not claim that path signs alone produced the increase.','Several residents supported immediate expansion, but others asked for more evidence about beach access and effects on small vendors.','The report separated measured cover from opinions collected at public meetings. Both were relevant to the decision but represented different evidence.','The office agreed to publish locations where planting failed as well as places where it succeeded.','The evidence supports the stated comparison and monitoring steps; it does not show unanimous support or a single proven cause.'),
  p2Passage('At a public observatory, volunteers were invited to classify faint images of distant galaxies. The project aimed to help astronomers sort a large collection, not to replace specialist interpretation.','Before joining the task, each volunteer read a guide explaining spiral, smooth, and irregular shapes. The guide also warned that some images would be hard to classify.','A practice set included images already reviewed by astronomers. Some were deliberately difficult because distance, dust, or a viewing angle obscured their structure.','Volunteers compared their labels with the reference set and received explanations when their choices differed. The exercise tested how well the guide prepared them for ambiguity.','The organisers did not remove every difficult image. Uncertainty itself was part of the task and could reveal which visual cues were unreliable.','A separate review group checked a sample of volunteer responses before the classifications entered the research catalogue.','The team recorded how often users selected “uncertain” rather than forcing a confident label.','Results showed that the guide helped with common forms but less consistently with images whose features were obscured.','Including difficult examples therefore tested whether training prepared volunteers to recognise ambiguity, not merely whether they could identify clear cases.'),
  p2Passage('A hospital archive asked volunteers to label old X-ray images for a study of changing diagnostic practices. Several images lacked dates or clear patient notes.','The project used a training set that had been reviewed by radiologists. Volunteers practised identifying broad image features without making clinical diagnoses.','When labels differed, the archive did not treat the disagreement as proof that a new condition had been found.','Reviewers checked image quality, missing context, and whether the task instructions distinguished observation from diagnosis.','Some disagreements disappeared after a second look; others remained because the image was blurred or the available note was incomplete.','The research team logged those unresolved cases instead of forcing them into a category.','Volunteers could flag an image for expert review, and their original labels remained visible in the audit record.','The project later compared flagged images with the radiologists’ comments to identify where additional guidance was needed.','A difference between volunteer and specialist labels is a reason to investigate ambiguity or error, not by itself a scientific discovery.'),
  p2Passage('A wetlands project asked residents to sort camera-trap images of mammals into broad categories. The images were collected at night and often showed only part of an animal.','Each image was shown to several volunteers. The project team expected that some viewers would disagree, especially when a tail or silhouette was the only visible feature.','Before the main task, volunteers practised with photographs for which trained ecologists had already agreed on a label.','The instructions described when to choose “unclear” and asked users not to guess based on the location alone.','Repeated labels were compared. If most volunteers selected one category but a smaller group chose another, the record was marked for review.','The team kept uncertainty notes alongside the image rather than replacing them with a single polished label.','An ecologist later checked a sample of disputed records and found that some were caused by motion blur.','Those cases helped the team revise the guide and set a minimum image-quality standard.','The programme treats uncertainty as information to document and uses repeated labels to identify cases that deserve review; it does not turn every volunteer choice into a finding.'),
  p2Passage('A coastal library lends audio recorders to residents who document bird calls. Organisers asked volunteers to record time, place, and weather, while avoiding nests and never playing sounds to attract birds.','The first catalogue mixed confirmed species names with suggestions from residents. Reviewers later recommended that these categories be shown separately.','A biologist found that many recordings came from homes near the coastal road. Inland areas and winter months had fewer files.','The library opened a recorder desk at a village hall to invite people who rarely visited the coast. New participants used several phone and recorder models.','The wider set improved geographic coverage, but equipment differences meant some recordings could not be compared without metadata.','A volunteer suggested publishing exact coordinates so listeners could revisit each location. Conservation workers warned that the map might reveal rare nesting sites.','The group chose broad zones for public maps and restricted exact coordinates to trained reviewers.','After a year, the archive contained more files but still lacked consistent seasonal coverage. Organisers published that gap and invited schools to join a winter survey.','The project’s value depends on broad participation being paired with safe collection rules, visible uncertainty, and protection for sensitive locations.'),
  p2Passage('A forest agency counted animals using camera traps placed along a mountain trail. The number of photographs rose sharply after a new set of cameras was installed.','Some cameras had been placed near a salt lick, where animals were likely to pause. Earlier cameras had been farther from feeding areas.','The agency compared the photographs with field notes but did not yet have a consistent measure of how many hours each camera operated.','A camera that runs longer may produce more images even if the number of animals using the forest has not changed.','The team also knew that one animal could trigger several photographs in a single visit. File count was therefore not the same as animal count.','Researchers planned to standardise placement, operating time, and the method for identifying individual animals.','They would also repeat the survey in different seasons because animal movement changes with food and weather.','The report described the larger image archive as increased recording activity, not a confirmed rise in the population.','Uneven seasonal coverage and repeated images prevent the number of files alone from proving that the animal population increased.'),
  p2Passage('A university herbarium invited residents to upload photographs of plants found in home gardens and vacant lots. Each record could include a suggested name and a short note about the location.','The catalogue preserved the suggestion even when no botanist had confirmed it. Search filters showed whether a name was provisional or verified.','This design let residents contribute observations without making their submissions appear more certain than the evidence allowed.','Reviewers could compare leaf shape, flower structure, and season with reference specimens. Some photographs lacked enough detail for reliable identification.','Deleting every uncertain record would have removed useful leads and discouraged future participation.','Presenting all suggestions as confirmed would have misled users and could have distorted the distribution map.','The team therefore stored both the original suggestion and the later reviewer decision.','If the reviewer changed a label, the catalogue retained the record of how the classification had been updated.','Keeping suggestions searchable while labelling them unverified preserves observations as leads without overstating their reliability.'),
  p2Passage('A repair cooperative argues that fixing household appliances can reduce electronic waste. Its workshop teaches residents to replace simple components rather than discard an entire device.','The cooperative notes that repair is not equally affordable for every household. Some replacement parts cost nearly as much as a new appliance.','A second problem is design: several devices are sealed or use parts that are not sold separately.','The cooperative supports right-to-repair rules but warns that a recommendation to repair everything would overlook cost and safety.','It offers free diagnostics for low-income residents and directs unsafe repairs to qualified technicians.','The group also publishes a list of common failures and the tools needed for each model.','A city report praised the reduction in discarded devices during the pilot, while noting that the workshop reached only two neighbourhoods.','The organisers want a wider programme that includes affordable parts and access to trained repairers.','The passage’s qualification identifies barriers that condition the repair recommendation; it does not cancel the potential waste reduction.'),
  p2Passage('A city planted shade trees along three streets to reduce heat near bus stops. Surface temperatures were measured at the same hour before planting and during the following summer.','Two streets showed lower afternoon temperatures. The third changed very little because road construction had removed much of the new shade.','The report calls the planting project “this measure” when describing the temperature differences.','Construction records show that the third street had been resurfaced shortly before the second set of readings.','Researchers measured shaded and unshaded pavement separately to avoid treating all locations as if they received the same cover.','Residents reported that waiting at two stops felt more comfortable, although the survey did not measure health outcomes.','The city plans to continue measurements as the trees mature and their canopy becomes wider.','The report distinguishes the measured temperature change from people’s experience of comfort.','In the sentence, “this measure” refers to planting trees along the streets, the action introduced immediately before the phrase.'),
  p2Passage('A transport survey about commuting was posted in a cycling club’s online group. Most respondents said they rode a bicycle to work several times a week.','The club shared the survey with its own members and encouraged them to forward it to friends. No random list of city workers was used.','The report’s author wanted to describe how cyclists experience the commute, and the responses are relevant to that purpose.','A city official later cited the same percentages as evidence that most workers in the city cycle.','Workers who rarely cycle or do not belong to the club had little reason to see the invitation.','The survey did not record how many people received the link or declined to answer.','A representative city estimate would require a sampling plan that reaches workers with different travel habits.','The club’s results can still inform bicycle-lane design if the report names the group that responded.','Because the sample came from a self-selected cycling community, it cannot automatically represent all workers in the city.'),
  p2Passage('A clinic introduced appointments after working hours for patients who had difficulty leaving their jobs during the day. The change was tested for three months.','Among patients who had previously reported that barrier, missed appointments fell. The clinic recorded the result separately from total visits.','Some patients used the evening slots because they preferred them, while others continued to choose morning appointments.','The number of missed visits did not change much among patients who had not reported a work-related conflict.','The team did not claim that evening hours would suit every patient or solve every reason for missed care.','A follow-up interview asked whether transport, childcare, or treatment cost remained a barrier.','The clinic kept daytime appointments because some patients needed access earlier in the day.','The pilot therefore speaks most directly to the subgroup whose obstacle was work during normal hours.','The strongest inference is that evening appointments may have improved access for at least the patients who faced a daytime work barrier.'),
  p2Passage('A council described its new recycling target as “ambitious but measurable.” The target sets a specific reduction in landfill waste over five years.','The author of an editorial welcomed the goal but noted that residents need convenient collection points and clear sorting instructions.','The editorial asked the council to publish progress every quarter, including places where collection rates did not improve.','The writer argued that public reporting would let residents see whether the policy was working and where additional support was needed.','The article did not declare the target already successful, since the programme had only just begun.','Nor did it reject the goal; it called the target useful if the council tracked results transparently.','A local business group asked the council to include costs for small shops in the progress report.','The writer agreed that practical effects should be monitored alongside tonnage diverted from landfill.','The stance is cautiously supportive: the author accepts the target’s ambition while expecting regular accountability.'),
  p2Passage('Two districts received the same flood warning before heavy rain. One district had text alerts and volunteers who knocked on doors; the other relied on text alerts alone.','After the storm, more residents in the first district reported receiving the warning. The emergency office considered expanding the volunteer network.','The districts differ in population density, mobile coverage, and the number of older residents.','The comparison did not randomly assign communication methods, so those differences could also affect who received or remembered the message.','Volunteers reached some residents without a charged phone, while text alerts provided quick updates to many households at once.','The office plans to record delivery confirmations, resident reports, and evacuation times during future drills.','Officials will also compare several neighbourhoods rather than relying on a single pair.','The early result is consistent with the value of multiple channels, but it does not isolate the effect of volunteers by itself.','A combined approach may improve reach, although other neighbourhood differences should be checked before drawing a causal conclusion.'),
  p2Passage('A regional archive digitised fragile maps so researchers could consult them without repeatedly handling the paper originals. The digital images were made available through a public catalogue.','The scans preserve labels and broad patterns, but some fine colours and paper textures appear differently on a screen.','A conservator said that these details can matter when a researcher studies printing methods or later alterations.','The archive therefore allows users to request supervised access to the original maps for questions that require physical inspection.','Digital copies still reduce wear and let researchers compare documents from distant locations.','The catalogue explains the scan resolution and notes which features may not be represented accurately.','Staff also maintain backups so that a damaged server does not erase the digital collection.','The project describes digitisation as expanded access, not as a perfect substitute for the original object.','The best conclusion recognises the benefit of digital access and the need to disclose details that still require inspection of originals.'),
  p2Passage('A community garden records harvest totals, volunteer hours, and the tools shared among participants. The report says neighbours meet there while tending separate plots.','Harvest totals vary by season because rainfall and planting dates differ. The garden publishes these values rather than presenting one annual number as typical.','Participants lend tools to one another, reducing the number of items each household must buy.','The garden has not measured whether household food insecurity has ended. Some families still purchase most of their food elsewhere.','A local school uses the garden for lessons, but that activity is not included in the harvest total.','The report describes social contact as an observed feature, not as a measured change in neighbourhood trust.','Organisers plan to ask residents about food access and social connection in a future evaluation.','They warn that a small project can contribute to local support without solving every structural problem.','The information supports seasonal harvest variation, shared tools, and a meeting place; it does not support a claim that food insecurity was eliminated.'),
  p2Passage('A café is considering replacing disposable cups with reusable ones. The owner expects fewer single-use purchases if customers return the cups after drinking.','The environmental adviser asks how many times each cup will be used before it breaks or disappears. A reusable cup that is rarely reused may not deliver the expected benefit.','Washing also requires water, heat, and detergent. Those impacts depend on the washing method and the number of cups cleaned together.','The café plans to test a deposit system and count returns for several months. It will compare the result with the volume of disposable cups previously used.','Customers may choose takeaway service, so the trial will record whether the return process is practical outside the café.','The supplier offers two materials, each with different production and recycling characteristics in the city.','The adviser says the claim should compare the same service and include repeated use and washing, not just the purchase of fewer disposables.','The café will publish the assumptions behind its estimate so customers can see what is included.','The most important assumption is that cups will be reused often enough and that washing does not offset the environmental savings.'),
  p2Passage('A field report on a coastal bird population notes that fewer nests were counted this spring than last spring. The monitoring period, however, covers only two years.','The author writes that the pattern is “consistent with a decline” but says natural variation cannot yet be ruled out.','Survey teams changed routes after a footbridge closed, and two nesting areas could not be reached on the same dates as before.','Weather may also shift the timing of nesting, making an early count appear lower than a later count.','The report recommends repeating the survey at fixed intervals and including the missed locations where possible.','It records both the number of nests and the amount of effort used to find them.','Conservation staff can use the result as an early warning while avoiding a claim that the long-term trend is already certain.','The qualification is included so managers do not mistake a limited observation for a confirmed cause or lasting pattern.','The wording separates the observed evidence from a long-term conclusion because the monitoring series is too short.'),
  p2Passage('A coastal town restored two dune sections and placed signs asking visitors to remain on marked paths. Researchers measured plant cover in fixed plots before and after the work.','Plant cover increased in most monitored plots during the year. Visitor numbers also fell after a nearby car park closed.','Storm intensity differed from the previous year, and one restored section received more sand than the other.','The team compared photographs and plant counts but did not have a separate site where neither restoration nor signs were used.','The report therefore describes the combined project and does not assign the entire increase to either signs or planting alone.','Local residents said that marked paths reduced trampling near the beach entrance, but the interviews did not cover every visitor group.','The council plans to reopen the car park and continue measurements to see whether the pattern persists under different visitor numbers.','The report lists the interventions and changing conditions so future readers can judge the strength of the causal claim.','The combined measures coincided with greater plant cover, while the contribution of each measure and of changing conditions remains uncertain.'),
  p2Passage('A volunteer programme invites residents to classify photographs of stars and galaxies for an astronomy archive. Each image is shown to several people because faint shapes can be difficult to interpret.','Before volunteers begin, astronomers provide a short guide and a practice set that includes examples with agreed classifications.','The guide explains spiral arms, smooth light, and irregular shapes, but it also tells users to mark an image unclear when details cannot be seen.','Some photographs are difficult because dust crosses the image or the galaxy is far away. Volunteers are not expected to guess beyond what the picture shows.','The programme compares labels and flags cases where responses differ. A specialist then reviews a sample of those records.','The archive keeps the original volunteer choices as well as the expert decision, allowing the team to study where instructions were confusing.','A later training session uses those cases to explain the difference between a visible feature and an assumption about the object.','The observatory says volunteer work expands sorting capacity but does not turn every label into a scientific conclusion.','The practice set includes difficult examples to test whether volunteers can use the guide when images are ambiguous.'),
  p2Passage('A city garden survey was completed by residents who visited a weekend seed exchange. The organiser asked whether participants had shared seeds with neighbours during the previous year.','Most respondents answered yes, and the organiser announced that seed sharing had become common across the city.','The event attracts people already interested in gardening, so those who attend may share seeds more often than residents who do not garden.','No survey was distributed to apartment blocks or neighbourhoods without a seed exchange.','The result can describe the participants, but it does not estimate the behaviour of every household in the city.','Researchers suggested selecting addresses from different neighbourhoods and offering multiple ways to respond.','They also proposed asking about frequency and quantity, because a single exchange and regular sharing are different behaviours.','The seed exchange remains a valuable source of community knowledge if the report describes who answered.','The conclusion should not be generalized because the self-selected group is likely to differ from the wider city population.'),
  p2Passage('A scientist compares two generations of a shoreline sensor. The latest unit reports a faster rise in water level during a storm than the older one.','The instruments were installed several kilometres apart, and the newer sensor sat closer to a river mouth.','The team has not yet placed both instruments side by side to check whether their readings align under the same conditions.','A difference in location could reflect a real local surge, while a difference in calibration could reflect instrument error.','The report labels the result provisional and asks for repeated measurements at matched sites.','Engineers also plan to inspect how each device filters wave movement before recording a water level.','The early pattern is useful for identifying what to test, but it cannot yet establish that the newer instrument detected a regional trend.','The report includes the caveat so managers do not treat a short, uneven comparison as conclusive.','The qualification limits certainty because the monitoring period and locations do not yet rule out natural or measurement variation.'),
  p2Passage('A town repaired a low sea wall and replanted salt-tolerant grass along the estuary. In the next survey, the area of bare soil had decreased.','During the same period, the number of visitors using the estuary path also fell after construction blocked one entrance.','A storm deposited new sediment near the wall, changing the shape of several plots.','The ecologists marked fixed locations and compared photographs, but some plots had to be moved when access was unsafe.','Local volunteers helped record grass cover and noted where water flowed over the wall.','The report describes a positive change without claiming that the wall alone produced it.','It recommends monitoring after the entrance reopens and through another storm season.','The restoration team will compare plant cover, sediment, and visitor pressure separately.','The most accurate synthesis is that the combined restoration coincided with less bare soil, while separate causes and longer-term effects remain unresolved.')
];
SNBT_TRYOUT_DATA_PAKET2.lbe.questions.forEach((q,i)=>{q.stimulus=p2LongLbe[i];});
SNBT_TRYOUT_DATA_PAKET2.lbe.questions[1].q='Which conclusion is best supported by the mountain-district pilot?';
SNBT_TRYOUT_DATA_PAKET2.lbe.questions[1].choices=['The trial showed longer water retention at one site, while downstream effects and local costs still require monitoring.','Building reservoirs will benefit every farm in the district.','The pilot failed because one village raised a concern.','The second valley retained more water despite receiving less rain.','The team has enough evidence to end consultation.'];
SNBT_TRYOUT_DATA_PAKET2.lbe.questions[1].answer=0;
SNBT_TRYOUT_DATA_PAKET2.lbe.questions[1].explain='One valley showed greater retention, but rainfall differed and downstream farmers raised a concern. The team recommended another season rather than immediate construction everywhere.';
SNBT_TRYOUT_DATA_PAKET2.lbe.questions[2].q='Which statements are supported? (1) The trial site received path signs and native grass. (2) Storm intensity was recorded. (3) The report attributed the increase to signs alone. (4) The office agreed to publish unsuccessful locations.';
SNBT_TRYOUT_DATA_PAKET2.lbe.questions[2].explain='Statements 1, 2, and 4 match the passage. The report explicitly avoids attributing the increase to path signs alone, so statement 3 is false.';

p2LbiFinal[19]=p2Passage(
  'Sebuah perusahaan menguji dua rancangan botol untuk mengurangi kemasan sekali pakai. Tim menamai bahan yang lebih ringan sebagai X dan bahan yang diterima fasilitas daur ulang kota sebagai Y.',
  'Pengujian awal menunjukkan botol X membutuhkan massa bahan lebih kecil untuk menampung volume yang sama. Hasil ini belum mengukur seluruh dampak produksi.',
  'Bahan Y dapat diproses di fasilitas setempat yang menerima jenis resin tersebut. Tidak semua wilayah memiliki mesin dan prosedur pemilahan yang sama.',
  'Tim menolak menyimpulkan bahwa X selalu memiliki jejak lingkungan lebih kecil. Penggunaan ulang, jarak pengiriman, dan pengelolaan akhir juga mengubah dampak.',
  'Botol yang ringan dapat mengurangi beban angkut, tetapi jika cepat rusak dan segera diganti, keuntungan itu bisa menyusut.',
  'Sebaliknya, kemampuan didaur ulang hanya bermakna jika konsumen memisahkan bahan dan fasilitas benar-benar mengolahnya, bukan sekadar menerima barang.',
  'Laporan membandingkan fungsi botol dan menetapkan batas analisis dari produksi hingga akhir masa pakai. Penulis menyebut keterbatasan data secara terbuka.',
  'Pilihan akhir bergantung pada sistem pengumpulan lokal, kebiasaan penggunaan, dan kebutuhan produk, bukan pada satu sifat bahan saja.',
  'Simpulan laporan menyatakan bahwa penilaian kemasan harus mempertimbangkan fungsi sekaligus sistem pengelolaan setelah digunakan.'
);
SNBT_TRYOUT_DATA_PAKET2.lbi.questions[19].q='Pertimbangkan pernyataan berikut: (1) Bahan X lebih ringan. (2) Bahan Y lebih mudah didaur ulang di fasilitas setempat. (3) Bahan X selalu menghasilkan jejak lingkungan lebih kecil. (4) Pilihan kemasan bergantung pada fungsi dan sistem pengelolaan setelah digunakan. Pernyataan mana yang didukung bacaan?';

const p2PbmContexts=[
  ['Sebuah panitia menyusun laporan kegiatan pemeriksaan kesehatan keliling untuk diserahkan kepada sekolah mitra. Draf awal memakai kalimat panjang pada bagian jumlah peserta.','Penyunting diminta menjaga agar informasi tentang siapa yang hadir dan tindakan yang diminta tidak berubah. Ia menandai bentuk jamak ganda dan penanda waktu yang bertumpuk.','Laporan perlu dibaca cepat oleh kepala sekolah yang ingin mengetahui urutan pendaftaran sebelum kegiatan dimulai.','Karena itu, penyunting mencari satu kalimat yang menyatakan subjek, tindakan, dan waktu tanpa mengulang makna.','Versi akhir akan dipakai sebagai contoh penulisan laporan kegiatan bagi kelas lain.','Kalimat sasaran harus tetap baku, jelas, dan langsung menyebut langkah sebelum peserta memasuki ruang.','Penyunting memilih bentuk yang menghilangkan kata berulang tanpa menghapus informasi penting.'],
  ['Pengelola gedung sekolah menulis laporan pemanfaatan air hujan untuk mengurangi penggunaan air bersih. Urutan gagasan harus bergerak dari pemasangan alat menuju manfaatnya.','Atap gedung dilengkapi penampung, lalu air disimpan dalam tangki yang terhubung ke taman.','Selama musim kering, petugas memakai air itu untuk menyiram tanaman dan membersihkan halaman.','Bagian yang hilang perlu menjelaskan hubungan antara air yang ditampung dan penggunaan berikutnya.','Kalimat setelah bagian rumpang menyebut pengurangan pemakaian air bersih, sehingga penghubung sebaiknya menerangkan fungsi penampung.','Penulis tidak ingin menyisipkan informasi tentang biaya atau bentuk atap karena keduanya belum dibahas.','Pembaca harus dapat mengikuti alur dari alat, pemanfaatan, hingga dampak penghematan.'],
  ['Tim kualitas udara mengukur kondisi di beberapa titik sekitar sekolah selama satu pekan. Catatan harus disusun mengikuti urutan kerja lapangan.','Petugas lebih dahulu menentukan lokasi dan waktu pengukuran agar alat selalu digunakan pada titik yang sama.','Setelah pembacaan dicatat, angka dimasukkan ke tabel bersama cuaca dan waktu pengambilan.','Sebelum membandingkan antarlokasi, tim memeriksa catatan ganda dan data yang hilang.','Pemeriksaan itu dilakukan setelah seluruh data tersedia, bukan sebelum petugas melakukan pengukuran.','Baru setelah tabel bersih, pola antartitik dapat dianalisis dengan dasar yang seragam.','Penomoran pada kutipan laporan harus mengikuti urutan kegiatan tersebut, bukan urutan kemunculan kalimat dalam draf.'],
  ['Sebuah laporan drainase menjelaskan bahwa banyak sumur resapan telah dibuat di kawasan permukiman. Meski demikian, genangan masih terlihat setelah hujan lebat.','Pemeriksaan menemukan saluran di hilir tersumbat sampah dan sedimentasi. Air dari sumur resapan tetap mengalir menuju jaringan yang sama.','Penulis ingin menghubungkan keberadaan sumur dengan masalah pada saluran tanpa menyatakan bahwa sumur tidak berguna.','Hubungan antarkalimat menunjukkan pertentangan antara upaya yang tersedia dan genangan yang masih terjadi.','Kata penghubung perlu memberi isyarat bahwa fakta kedua tidak sejalan dengan dugaan pembaca dari fakta pertama.','Kalimat sesudahnya membahas pengerukan saluran, sehingga transisi yang dipilih harus mempertahankan alur sebab yang cermat.','Penyunting diminta memilih konjungsi yang menandai pertentangan secara langsung dan baku.'],
  ['Dalam notula rapat, Rina mengirim berkas kepada Maya setelah ia memperbaikinya. Editor menemukan bahwa kata ganti dalam kalimat itu memiliki dua kemungkinan rujukan.','Maya adalah penerima dokumen, sedangkan Rina yang bertugas menyiapkan berkas sebelum dikirim.','Jika pembaca mengira Maya yang memperbaiki, urutan kerja dan tanggung jawab menjadi keliru.','Laporan administrasi memerlukan pelaku tindakan yang jelas, terutama ketika dokumen berpindah tangan.','Penyunting tidak mengubah kejadian: Rina merevisi berkas, lalu mengirimkan versi terbaru kepada Maya.','Perbaikan dapat mengulang nama pelaku agar kata ganti tidak menimbulkan tafsir ganda.','Kalimat hasil suntingan perlu mempertahankan urutan waktu sekaligus menjelaskan siapa yang melakukan revisi.'],
  ['Sebuah sekolah memasang dispenser isi ulang setelah siswa membawa botol minum sendiri. Laporan evaluasi membahas dampak kebijakan tersebut pada sampah dan kebersihan.','Siswa mengisi botol sesuai kebutuhan sehingga pembelian air kemasan berkurang.','Petugas kebersihan tetap harus memeriksa dispenser dan mengganti filter sesuai jadwal.','Jika fasilitas tidak terawat, siswa dapat kembali membeli air kemasan meskipun kebijakan membawa botol masih berlaku.','Paragraf perlu memiliki satu gagasan utama yang mencakup manfaat sekaligus syarat pelaksanaannya.','Contoh tentang siswa dan filter berfungsi sebagai penjelas, bukan sebagai topik terpisah.','Penyunting diminta memilih kalimat yang paling mewakili keseluruhan paragraf, bukan hanya satu rinciannya.'],
  ['Pusat data sebuah koperasi menyimpan salinan dokumen penting di dua lokasi berbeda. Rencana ini dibuat agar satu gangguan tidak menghilangkan seluruh arsip.','Petugas menguji pemulihan data secara berkala untuk memastikan salinan dapat dibuka saat dibutuhkan.','Pengujian mencakup berkas transaksi, daftar anggota, dan laporan persediaan.','Satu kalimat dalam paragraf membahas fasilitas kantin di gedung, tetapi tidak menjelaskan penyimpanan atau pemulihan data.','Kalimat lain menguraikan alasan pemisahan lokasi dan tujuan pengujian.','Editor diminta membuang satu kalimat yang memutus hubungan gagasan paragraf.','Paragraf akhir akan digunakan dalam pedoman keamanan digital bagi pengurus koperasi.'],
  ['Panitia pertandingan menulis pengumuman setelah hujan deras membuat lapangan licin. Keputusan penundaan diambil untuk mencegah pemain cedera.','Kalimat draf menyatakan pertandingan ditunda karena hujan, lalu menambahkan kondisi lapangan sebagai alasan tambahan.','Susunan sebab harus menunjukkan bahwa hujan menyebabkan penundaan dan lapangan yang basah menjadi pertimbangan keselamatan.','Penulis tidak bermaksud mengatakan bahwa penundaan membuat lapangan tetap basah.','Penyunting memeriksa hubungan logis antara konjungsi sebab, akibat, dan kondisi lapangan.','Kalimat final harus menghindari penggunaan pasangan kata yang tidak perlu dan tidak membalik sebab-akibat.','Pengumuman akan dibaca pemain, wasit, serta orang tua yang membutuhkan informasi jelas.'],
  ['Sebuah dinas menjelaskan manfaat sistem reservasi daring untuk mengurangi antrean di loket. Pengguna dapat memilih waktu layanan dan mengunggah dokumen sebelum datang.','Paragraf berikutnya akan membahas warga lanjut usia yang kesulitan mengisi formulir digital tanpa bantuan.','Penulis ingin mengakui manfaat sistem sebelum menjelaskan kelompok yang belum terlayani dengan baik.','Transisi tidak seharusnya menyiratkan bahwa layanan daring gagal untuk semua orang.','Kalimat pembuka bagian kedua perlu menandai batas atau tantangan dari manfaat yang baru dijelaskan.','Naskah akan dilanjutkan dengan contoh meja bantuan dan layanan pendampingan di kantor kecamatan.','Penyunting mencari transisi yang membuat hubungan antargagasan terasa wajar dan tidak berlebihan.'],
  ['Pengelola ruang baca mengevaluasi layanan yang diberikan kepada pengunjung. Dalam draf, beberapa frasa menyampaikan tujuan yang sama secara berulang.','Laporan harus menjelaskan bahwa evaluasi dilakukan untuk meningkatkan mutu layanan.','Kata “dalam rangka” dan “untuk” muncul bersama, padahal keduanya sama-sama menandai tujuan.','Frasa “layanan yang diberikan kepada para pengguna” juga dapat dipadatkan tanpa menghilangkan makna.','Penyunting memilih struktur dengan subjek yang jelas dan kata kerja langsung.','Versi ringkas akan dimasukkan dalam ringkasan eksekutif yang ruangnya terbatas.','Kehematan tidak berarti menghapus tujuan evaluasi atau pihak yang menerima layanan.'],
  ['Sebuah program sekolah menargetkan tiga kemampuan: membaca kritis, menulis laporan, dan berdiskusi secara terarah. Draf tujuan program memakai bentuk gramatikal yang berbeda untuk unsur ketiga.','Dua unsur pertama dinyatakan sebagai kegiatan, sedangkan unsur terakhir berbentuk klausa “agar siswa mampu”.','Daftar tujuan akan dimasukkan dalam proposal kepada komite sekolah.','Paralelisme membantu pembaca melihat bahwa ketiga unsur berada dalam tingkat yang sama.','Editor mempertahankan isi tujuan namun menyamakan bentuk kata yang dipakai.','Ia juga memastikan bahwa daftar tidak berubah menjadi klaim tentang hasil yang sudah tercapai.','Kalimat akhir harus terbaca sebagai tiga sasaran program yang sejajar.'],
  ['Kelurahan menerbitkan laporan pembangunan jalan untuk memastikan warga dapat memeriksa proses penggunaan dana. Narasi disusun mengikuti tahap kegiatan.','Sebelum pekerjaan dimulai, kelurahan mengumumkan rencana dan perkiraan biaya.','Selama proyek berjalan, petugas mencatat perubahan jadwal serta biaya tambahan.','Setelah pekerjaan selesai, warga dapat melihat laporan penggunaan dana pada papan informasi.','Catatan akhir kemudian dibandingkan dengan rencana awal.','Editor menyadari bahwa urutan kalimat draf belum mengikuti waktu kejadian.','Pembaca perlu melihat rencana, pelaksanaan, keterbukaan informasi, lalu pemeriksaan akhir.'],
  ['Pemerintah membangun dua jembatan kecil pada jalur desa yang sering terputus saat hujan. Sebelum pembangunan, siswa harus memutar jauh untuk mencapai sekolah.','Jembatan baru menghubungkan dua sisi jalur dan mengurangi waktu perjalanan.','Dalam draf, kalimat berikutnya memakai frasa “fasilitas itu” setelah menyebut kedua jembatan.','Pembaca perlu mengetahui bahwa frasa tersebut menunjuk pada jembatan yang baru disebut, bukan pada jalur desa atau sekolah.','Rujukan berulang membantu teks menghindari pengulangan nama benda secara terus-menerus.','Namun, frasa pengganti harus memiliki anteseden yang jelas dan dekat.','Editor diminta menjelaskan fungsi kohesi dari ungkapan tersebut dalam paragraf.'],
  ['Sebuah undangan rapat menyebut waktu dan tempat kegiatan. Penyunting menemukan kesalahan pemisahan kata depan dan tanda koma yang tidak diperlukan.','Kata depan “di” harus ditulis terpisah dari nama tempat, sedangkan imbuhan “di-” pada kata kerja ditulis serangkai.','Kalimat draf menulis “di laksanakan” seolah-olah “di” adalah kata depan.','Keterangan waktu di akhir kalimat tidak perlu dipisahkan dari predikat dengan koma jika tidak ada alasan sintaksis.','Undangan akan dikirim kepada orang tua murid sehingga bentuk baku perlu dijaga.','Editor tidak mengubah hari atau lokasi kegiatan, hanya ejaan dan tanda baca.','Versi akhir harus mempertahankan makna bahwa kegiatan berlangsung pada hari Senin di ruang rapat utama.'],
  ['Survei pengunjung taman menunjukkan pilihan jalur berubah menurut waktu. Pada siang hari, responden lebih sering menggunakan jalur teduh.','Pada pagi hari, jalur terpendek tetap menjadi pilihan utama meskipun teduhnya lebih sedikit.','Pengelola semula hendak menutup salah satu jalur, tetapi data memperlihatkan bahwa kebutuhan pengguna tidak seragam sepanjang hari.','Kedua jalur melayani tujuan berbeda dan pilihan juga dipengaruhi cuaca.','Paragraf penutup sebaiknya merangkum pola yang ditemukan tanpa menyebut satu jalur paling baik untuk semua orang.','Editor harus menghindari simpulan yang melampaui survei atau menghapus perbedaan waktu.','Kalimat akhir akan menjadi dasar diskusi tentang penambahan tempat teduh dan papan arah.'],
  ['Sebuah tim merekam suara burung di hutan kota untuk membandingkan aktivitas pada waktu berbeda. Laporan berikutnya menjelaskan prosedur pengukuran.','Tim menjaga jarak alat dari jalan agar kebisingan kendaraan tidak mendominasi rekaman.','Pengukuran dilakukan pada jarak yang sama dari titik pengamatan dan diulang pada beberapa hari.','Petugas juga membandingkan suara latar karena angin dan hujan dapat mengubah kualitas rekaman.','Paragraf yang akan dibuka membahas cara memperoleh hasil yang dapat dibandingkan.','Kalimat pembuka sebaiknya mengenalkan kebutuhan prosedur terukur sebelum rincian jarak dan pengulangan.','Editor diminta memilih pernyataan umum yang menaungi rincian metode tersebut.'],
  ['Teknisi memeriksa 50 lampu koridor pada hari Selasa. Catatan menunjukkan 43 lampu berfungsi saat pemeriksaan dilakukan.','Laporan juga memuat kalimat bahwa penerangan gedung sangat memuaskan dan layak dicontoh semua sekolah.','Pernyataan pertama dapat diverifikasi dengan catatan pemeriksaan dan waktu yang jelas.','Pernyataan kedua menyampaikan penilaian tanpa ukuran mutu atau pembanding.','Kepala fasilitas meminta laporan memisahkan hasil observasi dari pendapat penyusun.','Penilaian dapat dimasukkan jika indikator dan dasar perbandingan dijelaskan.','Pembaca perlu dapat mengenali bagian mana yang merupakan data dan bagian mana yang berupa opini.'],
  ['Dalam naskah tentang peta evakuasi, penulis menjelaskan bahwa beberapa siswa bekerja bersama untuk menandai jalur aman.','Draf memakai kata “bekerja sama”, “secara kolaboratif”, dan “bersama-sama” dalam satu klausa.','Ketiganya menyampaikan gagasan kerja bersama sehingga penumpukan kata tidak menambah informasi.','Penyunting ingin mempertahankan makna bahwa siswa menyusun satu peta secara kolektif.','Istilah “kolaboratif” dapat dipakai, tetapi tidak perlu didampingi semua ungkapan searti.','Kalimat akan muncul pada ringkasan laporan yang harus jelas bagi pembaca umum.','Perbaikan terbaik menghapus pengulangan dan mempertahankan tindakan utama.'],
  ['Seorang editor menilai naskah laporan penelitian siswa sebelum diterbitkan. Ia memeriksa kejelasan subjek, hubungan antarkalimat, serta ketepatan tanda baca.','Naskah tidak dinilai dari panjang kalimat semata; kalimat panjang dapat efektif jika hubungan gagasannya jelas.','Kata penghubung dipilih sesuai hubungan sebab, pertentangan, penambahan, atau urutan.','Pengulangan kadang diperlukan untuk penekanan, tetapi harus memiliki tujuan retoris yang dapat dikenali.','Editor menggunakan daftar periksa, lalu membaca ulang naskah untuk memastikan perubahan tidak menggeser makna.','Siswa diminta membedakan aturan yang benar dari anggapan umum yang tidak selalu berlaku.','Prinsip penyuntingan harus diterapkan berdasarkan konteks kalimat, bukan dengan aturan kaku bahwa satu bentuk selalu salah.'],
  ['Sebuah pusat diskusi meminta peserta mengisi formulir sebelum masuk ruangan. Draf pengumuman mengulang penanda jamak, tujuan, dan urutan waktu.','Pengelola ingin mempertahankan dua informasi: peserta harus mengisi formulir dan pengisian dilakukan sebelum memasuki ruang.','Ungkapan “para peserta-peserta” menggandakan penanda jamak, sedangkan “diminta untuk mengisi” dapat dipadatkan.','Kata “sebelum” sudah menyatakan urutan, sehingga penambahan “terlebih dahulu kemudian” tidak diperlukan.','Pengumuman ditempel di pintu sehingga kalimat perlu mudah dipahami sekilas.','Editor memeriksa agar kehematan tidak mengubah siapa yang harus bertindak atau kapan tindakan dilakukan.','Kalimat akhir menggunakan kata seperlunya dan mempertahankan hubungan waktu yang jelas.']
];
SNBT_TRYOUT_DATA_PAKET2.pbm.questions.forEach((q,i)=>{const context=p2PbmContexts[i];q.stimulus=p2Passage(...context.slice(0,4),q.stimulus,...context.slice(4));});

const p2PuAddenda=[
  ['Petugas juga menghitung pengendara pada jalan paralel yang tidak memiliki jalur baru. Hitungan itu perlu dilakukan pada hari dan jam yang sebanding.','Catatan cuaca, tarif parkir, serta perubahan halte dapat membantu memisahkan pengaruh kebijakan lain dari perubahan koridor sepeda.'],
  ['Pada bulan pertama, 40% permintaan selesai cepat; pada bulan kedua, proporsinya menjadi 45%. Jumlah cepat meningkat 39, bukan sekadar bertambah lima.','Pengelola perlu memilih apakah mutu diukur dari jumlah layanan, proporsi, atau pengalaman pengguna, lalu menyebut ukuran tersebut secara eksplisit.'],
  ['Berat akhir juga dapat dipengaruhi kadar air, ukuran pot, jarak dari lampu, dan kondisi awal bibit. Ketidakseimbangan kecil bisa menggeser rata-rata.','Uji lanjutan sebaiknya mengacak posisi dan menyeragamkan penyiraman agar frekuensi pupuk menjadi perbedaan utama antarkelompok.'],
  ['Aturan tersebut tidak menyebut sertifikat pertolongan pertama sebagai prasyarat ruang arsip. Kualifikasi tambahan itu tidak dapat dipastikan dari data penugasan.','Dalam penalaran syarat, fakta bahwa Dita mendapat tugas memberi implikasi balik terhadap syarat wajib yang telah ditetapkan.'],
  ['Responden yang tidak mengunjungi cabang itu tidak tercakup, termasuk warga yang mungkin kesulitan memakai layar. Sampel satu lokasi membatasi cakupan generalisasi.','Survei lanjutan perlu mencakup cabang dengan sistem berbeda dan pengguna yang membutuhkan bantuan, bukan hanya menambah responden serupa.'],
  ['Jumlah kunjungan yang berpindah ke malam belum tentu berarti orang baru memperoleh akses. Pengelola perlu membandingkan identitas atau pola kunjungan dengan tetap menjaga privasi.','Alasan ketidakhadiran sebelumnya dan perubahan kemampuan datang malam lebih langsung menjawab tujuan kebijakan daripada total transaksi harian.'],
  ['Deret selisihnya 9, 11, dan 13. Jika aturan penambahan dua diteruskan, selisih berikutnya 15 ditambahkan pada 81.','Perkiraan aritmetis tersebut tidak menyatakan bahwa bibit selalu tumbuh sesuai pola; ia hanya mengikuti aturan soal yang telah diberikan.'],
  ['Aturan sistem menyatakan bahwa suhu melewati ambang merupakan syarat pemicu alarm. Dengan asumsi perangkat normal, tidak ada pemicu berarti ambang belum dilewati.','Kesimpulan ini tidak menetapkan suhu tepatnya, hanya membatasi suhu agar tidak melampaui nilai pemicu selama sesi itu.'],
  ['A memiliki 12×7=84 catatan individu, sedangkan B memiliki 20×5=100. Rata-rata tinggi tidak menghapus perbedaan jumlah anggota.','Jika yang ingin dihitung adalah spesies unik, catatan berulang harus dipadankan; pengalian hanya memberi total observasi individu.'],
  ['Puskesmas dapat membandingkan kelompok penerima pesan dengan kelompok yang belum menerima, sambil mempertahankan jadwal dan jenis layanan yang sebanding.','Catatan sebelum-sesudah pada satu wilayah perlu disandingkan dengan wilayah pembanding agar pembukaan Sabtu dan pemeriksaan gratis tidak tercampur.'],
  ['Jumlah telur gagal menetas saja belum cukup untuk membandingkan titik karena kondisi ancaman berbeda. Lama gangguan dan hasil perlindungan perlu diukur.','Sebelum dana dibagi, tim memerlukan indikator hasil yang sama serta perkiraan biaya dan kemungkinan dampak tindakan di tiap titik.'],
  ['Tingkat penempatan dihitung sebagai penempatan dibagi jumlah peserta. Kecamatan ketiga memiliki rasio 21/50, yang perlu dibandingkan dengan 24/60 dan 30/75.','Perbandingan persentase mengukur peluang relatif peserta ditempatkan, sedangkan jumlah absolut menjawab berapa orang memperoleh pekerjaan.'],
  ['Lolos wilayah hanya memenuhi satu syarat. Tugas yang belum diverifikasi membuat kelayakan final belum dapat dipastikan.','Aturan menyatakan pemenang final mendapat beasiswa, tetapi tidak menyatakan bahwa semua peserta yang lolos wilayah otomatis menjadi pemenang.'],
  ['Panjang rute, keadaan jalan, biaya bahan bakar, dan kemungkinan penutupan hujan adalah ukuran berbeda. Data awal hanya cukup mendukung sebagian klaim.','Koperasi dapat membandingkan waktu tempuh dan biaya dalam kondisi cuaca yang sama sebelum menyebut satu pilihan paling efisien.'],
  ['Aturan menjamin jumlah minimum untuk kelompok terpencil, tetapi jumlah peminatnya hanya sepuluh. Kursi jaminan tidak otomatis menyatakan semua kursi itu terisi.','Perhitungan alokasi perlu membedakan batas yang dijamin dari jumlah peserta yang memenuhi syarat dan benar-benar hadir.'],
  ['Penurunan kedua terjadi setelah penggunaan tas pakai ulang diperkenalkan, tetapi catatan belum menunjukkan siapa yang menggunakannya secara konsisten.','Survei rumah tangga berulang atau data pembelian tas dapat membantu menghubungkan perubahan kebiasaan dengan jumlah kantong yang dipakai.'],
  ['Festival malam pada bulan pertama berpotensi menaikkan pemakaian listrik meski sebagian lampu kemudian diganti. Perbandingan satu bulan ke bulan lain belum setara.','Pengelola dapat membandingkan malam dengan kegiatan dan lama penerangan yang serupa untuk menguji penghematan lampu.'],
  ['Aturan angka pertama dan kedua menghasilkan 11 dan 5 pada posisi berikut. Posisi ketiga berganti +3 lalu −2 sehingga langkah berikutnya +3.','Urutan tiap posisi diperiksa terpisah; perubahan pada satu posisi tidak mengubah aturan yang berlaku bagi posisi lainnya.'],
  ['Pengukuran perlu dilakukan pada jarak dan waktu yang sama, serta setelah kondisi mesin stabil. Tingkat kebisingan malam tidak dapat langsung dibandingkan dengan siang.','Kesaksian warga membantu merumuskan pertanyaan, sedangkan alat ukur dan pengamatan terkontrol membantu menilai perbedaan kondisi.'],
  ['Rata-rata dapat naik karena peserta dengan nilai rendah tidak hadir. Nilai siswa yang sama pada dua kuis lebih langsung menunjukkan perubahan individual.','Guru juga perlu memeriksa kesetaraan tingkat kesulitan soal dan kehadiran agar perubahan komposisi tidak disalahartikan sebagai penguasaan seluruh kelas.'],
  ['Penerima beasiswa pasti memenuhi nilai minimum dan menyelesaikan wawancara, sebab kedua syarat diperlukan untuk memperoleh beasiswa.','Sebaliknya, memenuhi kedua syarat tidak cukup untuk menyimpulkan beasiswa pasti diberikan karena jumlah penerima dibatasi.'],
  ['Pada bulan pertama, 70% sampah total dikomposkan. Pada bulan kedua, volume kompos menjadi 1,1 kali sebelumnya, sedangkan total menjadi 1,2 kali.','Proporsi baru sama dengan proporsi lama dikalikan 1,1/1,2, sehingga bagian sampah yang dikomposkan justru menurun.'],
  ['Taman kota mudah dijangkau petugas, tetapi tujuan alat adalah menangkap paparan kelompok rentan. Lokasi praktis belum tentu mewakili paparan tertinggi.','Data kepadatan lalu lintas, arah angin, lokasi sekolah, dan aktivitas warga rentan akan membantu menentukan titik ukur yang relevan.'],
  ['Kanal A bertambah 200 dari dasar 800, sedangkan B bertambah 120 dari dasar 300. Persentase relatif memberi sudut pandang yang berbeda dari angka absolut.','A bertambah 25%, B bertambah 40%; klaim “tumbuh lebih baik” perlu menyebut apakah yang dibandingkan jumlah atau laju relatif.'],
  ['Tutupan M meningkat setelah penutupan, tetapi kedalaman dan intensitas badai berbeda sehingga perubahan tidak dapat dipastikan akibat penutupan saja.','Pengamatan berulang pada lokasi yang lebih sebanding dan catatan badai dapat membantu menilai kontribusi tiap faktor.'],
  ['Total air turun 10%, namun jika jumlah produk juga turun, konsumsi per unit belum tentu berubah. Rasio membutuhkan penyebut produksi.','Pabrik perlu membandingkan liter air per unit produk pada periode yang metode dan cakupan pencatatannya sama.'],
  ['Agar intervensi tepat, tim perlu mengetahui apakah keterlambatan terutama muncul di koridor macet, saat naik penumpang, ketika jeda kru, atau karena kerusakan.','Catatan waktu keberangkatan dan kedatangan serta penyebab tiap keterlambatan lebih berguna daripada penilaian umum bahwa bus sering terlambat.'],
  ['A memakai 18/30=60% air untuk indikator waktu singkat, sedangkan B 32/80=40%. Jumlah pasien berbeda sehingga angka mentah tidak cukup.','Perbandingan proporsi menjawab bagian pasien yang selesai cepat pada masing-masing kelompok kedatangan, bukan total yang selesai.'],
  ['Jumlah orang yang harus diangkut adalah 131. Dua perjalanan hanya menyediakan 88 kursi, sedangkan tiga menyediakan 132 kursi.','Kapasitas perlu dihitung untuk semua siswa dan pendamping; perjalanan minimum adalah bilangan bulat yang mencukupi kebutuhan.'],
  ['Durasi dari 09.20 sampai 12.05 adalah 2 jam 45 menit. Jam pertama tercakup tarif awal dan sisa 1 jam 45 menit dibulatkan menjadi dua jam tambahan.','Aturan menyebut setiap bagian jam setelah jam pertama dihitung sebagai satu jam, sehingga biaya tidak dihitung secara proporsional per menit.']
];
SNBT_TRYOUT_DATA_PAKET2.pu.questions.forEach((q,i)=>{q.stimulus=p2Passage(q.stimulus,...p2PuAddenda[i]);});

const p2PpuAddenda=[
  ['Penulis membedakan perjalanan yang benar-benar terjadi dari kebutuhan perjalanan yang tidak terlayani. Angka penumpang saja hanya menangkap pengguna yang berhasil memakai layanan.','Istilah itu penting ketika pemerintah mengevaluasi rute yang jarang dipakai tetapi memiliki calon penumpang yang tidak dapat menjangkaunya.'],
  ['Salinan digital memudahkan akses, sedangkan penyimpanan fisik melindungi artefak dari perubahan yang tidak selalu tampak pada layar.','Kedua cara memiliki fungsi yang berbeda; keberhasilan digitalisasi tidak berarti konservasi benda asli dapat dihentikan.'],
  ['Papan yang sulit terlihat malam hari mungkin tidak menyelesaikan masalah, dan rute terpendek belum tentu aman.','Simulasi malam dan pemahaman warga tentang tanda dapat menguji apakah informasi evakuasi benar-benar dapat digunakan.'],
  ['Artikel tidak menolak otomatisasi. Penulis mengakui efisiensi pemeriksaan berkas, tetapi meminta prosedur untuk menemukan dan memperbaiki bias.','Mekanisme sanggah memberi pelamar jalan untuk meninjau keputusan yang mungkin dipengaruhi data historis yang tidak adil.'],
  ['Kesempatan menyampaikan pengalaman perlu tersedia bagi kelompok yang menghadapi hambatan berbeda, bukan hanya pihak yang mudah hadir.','Dalam konteks rapat, inklusif merujuk pada keterlibatan yang dapat diakses dan didengar sebelum keputusan dibuat.'],
  ['Perbandingan dua akhir pekan belum memisahkan pengaruh acara dari hari libur dan cuaca cerah.','Data beberapa akhir pekan sebanding serta pencatatan omzet kelompok pedagang akan memperkuat evaluasi.'],
  ['Jalur yang memenuhi ukuran kemiringan masih tidak dapat digunakan ketika aksesnya tertutup kendaraan.','Aksesibilitas mencakup penggunaan nyata dari awal sampai akhir, termasuk pintu masuk, ruang gerak, dan kondisi operasional.'],
  ['Buku yang terbit kemudian tetap dapat menjadi sumber penting, tetapi penulisnya menafsirkan dokumen atau kesaksian yang lebih dekat dengan peristiwa.','Klasifikasi sumber bergantung pada hubungan bahan dengan kejadian yang diteliti, bukan hanya pada apakah bahan itu berbentuk buku.'],
  ['Penulis melihat manfaat berupa berkurangnya perjalanan, tetapi tidak menganggap fleksibilitas cukup jika pekerja selalu harus merespons pesan.','Batas jam keterhubungan menjadi syarat agar keuntungan kerja jarak jauh tidak berubah menjadi ketersediaan tanpa henti.'],
  ['Akses daring dan metadata membantu penelusuran, tetapi tidak memastikan isi dokumen asli atau menggantikan pencadangan.','Praktik arsip yang baik menjaga konteks, keaslian, dan keberlanjutan berkas dengan langkah yang terpisah.'],
  ['Subsidi dapat memberi perlindungan dan sekaligus menghasilkan konsekuensi yang perlu diawasi.','Ungkapan itu menolak penilaian satu sisi; dampaknya bergantung pada rancangan sasaran dan pengendalian.'],
  ['Tingkat partisipasi dan membawa bibit pulang menunjukkan keterlibatan, tetapi belum mengukur perubahan sikap dibandingkan sebelum kegiatan.','Kelompok pembanding atau survei sebelum-sesudah dapat membantu menilai perubahan kepedulian secara lebih kuat.'],
  ['Kunjungan keluarga meningkat setelah taman dibuka, tetapi bus baru dan pusat kuliner juga mengubah kemudahan serta alasan berkunjung.','Laporan sebaiknya menyebut perubahan yang terjadi bersama-sama tanpa menganggap satu faktor sebagai penyebab tunggal.'],
  ['Kota yang memiliki jaringan kuat mungkin tidak menggambarkan wilayah yang sinyalnya tidak stabil atau warganya memiliki perangkat terbatas.','Rapat daring baru dapat diklaim lebih mudah diikuti jika hambatan akses digital di berbagai kelompok turut diuji.'],
  ['Pasar menyediakan transaksi, hubungan langganan, dan pertukaran informasi, tetapi perubahan sewa dapat menggeser pedagang kecil.','Ringkasan perlu menjaga kedua sisi tersebut: fungsi sosial-ekonomi pasar dan tekanan perubahan tata ruang.'],
  ['Jarak memberi satu ukuran keterjangkauan, tetapi biaya perjalanan, jam layanan, dan hambatan fisik juga menentukan apakah layanan dapat digunakan.','Pengukuran hanya berdasarkan jarak tidak sepenuhnya cocok dengan definisi aksesibilitas yang sudah ditetapkan laporan.'],
  ['Lokakarya dan perubahan pengangkutan berlangsung pada minggu yang sama, sehingga kontribusi masing-masing belum dapat dipisahkan.','Pengamatan berulang dan catatan perubahan layanan membantu menguji apakah pemilahan bertahan setelah kebijakan lain diperhitungkan.'],
  ['Berkas yang dapat diunduh belum tentu dapat dipakai kembali jika formatnya tertutup atau lisensinya tidak memberi kejelasan.','Prinsip keterbukaan mencakup akses dan syarat penggunaan, bukan hanya tombol unduh.'],
  ['Katalog dapat mencatat pencipta dan tahun, tetapi tidak otomatis memuat seluruh isi buku atau tetap akurat tanpa pembaruan.','Perubahan koleksi dan metadata perlu dikelola agar pengguna tidak mengira katalog adalah salinan penuh setiap bahan.'],
  ['Angka kios berasal dari pendataan langsung, sedangkan daya tarik pasar adalah penilaian tiga narasumber.','Laporan yang transparan menyebut sumber dan cakupan keduanya agar opini terbatas tidak disajikan sebagai fakta seluruh pengunjung.']
];
SNBT_TRYOUT_DATA_PAKET2.ppu.questions.forEach((q,i)=>{q.stimulus=p2Passage(q.stimulus,...p2PpuAddenda[i]);});

const p2PmAddenda=[
  ['Petugas harus memperkirakan seluruh durasi setelah batas awal, bukan hanya bagian jam yang telah selesai. Setiap pecahan jam setelah tiga jam dibulatkan ke satu jam penuh.','Tarif Rp18.000 menutup tiga jam pertama; tarif tambahan hanya berlaku untuk jam setelah batas tersebut.'],
  ['Denah menggunakan satuan sentimeter, sedangkan pekerjaan lapangan dihitung dalam meter persegi. Panjang dan lebar harus dikonversi sebelum luas dihitung.','Bagian untuk rumput dan jalur membagi luas taman, sehingga persentase rumput diterapkan pada luas sebenarnya, bukan pada ukuran denah.'],
  ['Perbandingan larutan A menyatakan pewarna dibanding air, bukan pewarna dibanding seluruh larutan. Karena itu, total bagian A adalah tujuh.','Campuran akhir dihitung dari volume pewarna aktual di kedua wadah dibagi seluruh volume gabungan.'],
  ['Persentase penurunan kedua diterapkan pada harga yang sudah naik, bukan pada harga awal. Kenaikan dan penurunan tidak saling membatalkan secara nominal.','Perhitungan bertahap membantu memeriksa apakah hasil akhir berada di atas atau di bawah nilai mula-mula.'],
  ['Kecepatan rata-rata seluruh perjalanan diperoleh dari jarak total dibagi waktu total. Merata-ratakan angka 40 dan 60 tanpa memperhatikan durasi akan keliru.','Kedua ruas sama panjang, tetapi kendaraan menghabiskan waktu berbeda untuk menempuh masing-masing ruas.'],
  ['Isi awal dihitung dari persentase kapasitas penuh. Selama proses, volume masuk dan keluar berlangsung bersamaan sehingga yang ditambahkan adalah laju bersih.','Kapasitas tangki tidak terlampaui pada hasil akhir; persentase dihitung terhadap kapasitas 1.200 liter.'],
  ['Biaya tetap tetap harus dibayar walaupun belum ada buku terjual. Setiap buku menghasilkan selisih pendapatan dan biaya variabel yang menutup bagian biaya tetap.','Jumlah buku harus bilangan bulat dan memenuhi pendapatan sekurang-kurangnya sama dengan total biaya.'],
  ['Beda antarnilai adalah 6, 6, dan 6 bibit, sehingga pola yang dimaksud mempertahankan penambahan tetap.','Perkiraan menggunakan suku pertama dan beda tetap untuk melanjutkan sampai petak yang ditanyakan.'],
  ['Peserta yang mengikuti kedua klub tidak boleh dihitung sebagai dua orang berbeda untuk pertanyaan tentang tepat satu klub.','Kurangi anggota irisan dari masing-masing jumlah klub sebelum menjumlahkan anggota yang hanya mengikuti salah satu.'],
  ['Ketiga wilayah memiliki jumlah rumah berbeda. Membandingkan total pemakaian saja akan menguntungkan wilayah dengan jumlah rumah lebih besar.','Satuan per rumah membuat perbandingan lebih setara, meskipun pola penggunaan antarwilayah tetap dapat berbeda.'],
  ['Kotak tidak memiliki tutup, sehingga permukaan atas tidak termasuk pelapis. Bahan dipasang pada alas dan keempat sisi tegak bagian dalam.','Luas tiap sisi dihitung terpisah agar dinding panjang dan dinding lebar tidak tertukar.'],
  ['Kedua mesin bekerja serentak, maka laju lembar per menit dijumlahkan. Waktu total diperoleh dengan membagi target 1.110 lembar dengan laju gabungan.','Hasil bukan tepat sembilan menit; pembulatan ke detik terdekat diperlukan agar pilihan jawaban tetap akurat.'],
  ['Cadangan sepuluh persen diterapkan pada jumlah porsi yang diperkirakan, bukan langsung pada massa beras tanpa menghitung takaran per porsi.','Resep menyediakan 450 gram untuk 12 porsi; skala resep harus dinaikkan sesuai peserta dan cadangan.'],
  ['Kedua kurir bergerak menjauh satu sama lain sehingga jarak di antara mereka bertambah dengan jumlah kecepatan.','Waktu yang diperoleh dalam jam perlu dikonversi ke menit sebelum dibandingkan dengan pilihan jawaban.'],
  ['Perbandingan biaya harus memasukkan biaya aktivasi pada paket B sebelum dibagi jumlah gigabita.','Harga awal per unit belum cukup jika salah satu paket memiliki biaya satu kali yang wajib dibayar pengguna.'],
  ['Setelah pengiriman, sisa persediaan adalah 70% dari nilai awal. Penerimaan pada hari berikutnya ditambahkan setelah pengiriman itu.','Persamaan perlu dibalik untuk mendapatkan stok mula-mula, bukan mengurangi 30% dari stok akhir.'],
  ['Kondisi yang diketahui adalah hari hujan, jadi penyebut peluang bersyarat adalah 80 hari hujan.','Jumlah bus terlambat pada hari tanpa hujan tidak dimasukkan ke penyebut pertanyaan ini.'],
  ['Setengah lingkaran memiliki jari-jari 6 meter, yaitu setengah dari diameter 12 meter. Luasnya ditambahkan pada luas persegi panjang karena kedua bagian tidak bertumpang tindih.','Penggunaan π=3,14 ditetapkan agar hasil perhitungan sama dengan nilai pilihan.'],
  ['Setiap perjalanan membawa semua lima pendamping sekaligus. Sisa kursi pada kendaraan yang sama dapat diisi siswa.','Pembagian 126 siswa ke dalam kapasitas yang tersisa setelah pendamping dibawa menentukan jumlah perjalanan minimum.'],
  ['Tarif awal mencakup jam pertama, lalu sisa durasi 1 jam 45 menit dibulatkan menjadi dua bagian jam.','Menghitung tarif per menit akan bertentangan dengan aturan pembulatan yang ditetapkan pengelola parkir.']
];
SNBT_TRYOUT_DATA_PAKET2.pm.questions.forEach((q,i)=>{q.stimulus=p2Passage(q.stimulus,...p2PmAddenda[i]);});
SNBT_TRYOUT_DATA_PAKET2.pbm.questions[18].q='Kombinasi pernyataan yang seluruhnya benar adalah …';
SNBT_TRYOUT_DATA_PAKET2.pbm.questions[18].answer=3;
SNBT_TRYOUT_DATA_PAKET2.pbm.questions[18].explain='Pernyataan (1), (3), dan (4) benar. Kalimat panjang tidak otomatis tidak efektif, sehingga pernyataan (2) salah.';

const p2PuMore=[
  ['Pengamatan pembanding idealnya memakai penghitung dan definisi perjalanan yang sama, sebab perubahan alat dapat menciptakan kenaikan semu.','Jika dua koridor berubah bersamaan, selisih perubahan lebih informatif daripada membandingkan angka akhir saja.'],
  ['Jumlah cepat naik dari 96 menjadi 135, sementara jumlah total juga naik dari 240 menjadi 300. Itu memberi rasio yang berbeda dari klaim berdasarkan jumlah mentah.','Kerumitan kasus dan kepuasan pada pesanan yang terlambat tetap dapat mengubah penilaian mutu keseluruhan.'],
  ['Pengacakan mengurangi kecenderungan pot tertentu selalu mendapat cahaya lebih banyak. Pengulangan beberapa kali juga mengurangi pengaruh satu batch bibit.','Satu eksperimen dapat mengarahkan penelitian, tetapi hasilnya belum otomatis berlaku untuk varietas atau rumah kaca lain.'],
  ['Syarat perlu tidak selalu cukup: pelatihan memungkinkan penugasan, tetapi penugasan juga bergantung pada jadwal dan kebutuhan.','Kesimpulan logis mengikuti aturan yang tertulis, bukan kualifikasi tambahan yang hanya dimiliki sebagian peserta.'],
  ['Pelanggan yang bersedia menjawab di lokasi pemasangan mungkin memiliki pengalaman berbeda dari mereka yang tidak datang.','Karena itu, representativitas ditentukan oleh cakupan populasi dan cara memilih responden, bukan hanya banyaknya jawaban.'],
  ['Pengelola dapat menanyakan apakah responden pernah berkunjung sebelum kebijakan dan hambatan apa yang berubah.','Data tersebut membedakan pengguna baru dari pengguna lama yang hanya mengganti jam kedatangan.'],
  ['Jika pola selisih tidak bertahan, proyeksi tidak boleh diperlakukan sebagai hasil pengamatan.','Pemantauan mingguan dapat membandingkan ramalan dengan jumlah bibit yang benar-benar muncul.'],
  ['Pengujian berkala tetap diperlukan pada situasi nyata, tetapi asumsi soal menetapkan sistem normal untuk penarikan simpulan ini.','Tidak ada peringatan bukan bukti bahwa suhu aman untuk segala tujuan; hanya bukti bahwa ambang pemicu tidak terlampaui.'],
  ['Perbandingan antarindividu menjawab total pengamatan, sedangkan penggabungan catatan unik menjawab keragaman spesies.','Laporan perlu menyatakan unit analisis agar kata “lebih banyak” tidak mencampur dua ukuran.'],
  ['Pesan dapat meningkatkan kehadiran, tetapi layanan Sabtu atau pemeriksaan gratis juga dapat menarik pasien.','Pencatatan siapa menerima intervensi dan kapan pasien datang memperkuat estimasi kontribusi pesan.'],
  ['Titik dengan ancaman terlihat belum tentu memberi manfaat terbesar jika penyebabnya tidak dapat dikurangi oleh intervensi yang dibiayai.','Keputusan sebaiknya menghubungkan besarnya masalah, efektivitas tindakan, dan biaya yang tersedia.'],
  ['Proporsi perlu ditampilkan dengan pembilang dan penyebut agar pembaca memahami ketidakpastian dan ukuran kelompok.','Karakteristik peserta, seperti pengalaman atau akses pelatihan, dapat menjadi faktor lain yang perlu dikendalikan.'],
  ['Syarat beasiswa bertingkat: lolos wilayah dan tugas lengkap mengantar peserta ke final, sementara beasiswa hanya untuk pemenang.','Status belum terverifikasi membuat pemenuhan tugas belum dapat disimpulkan.'],
  ['Kendaraan kecil mungkin dapat melewati jembatan B, tetapi cuaca dan biaya operasional belum diketahui.','Pernyataan “selalu” dan “pasti” melampaui informasi yang tersedia dalam uraian rute.'],
  ['Jika sebagian jatah tidak terpakai, aturan harus menjelaskan apakah kursi dikembalikan ke kuota umum atau tetap kosong.','Kesimpulan dibatasi oleh aturan minimum dan jumlah pendaftar yang disebut, bukan oleh asumsi mekanisme distribusi.'],
  ['Penurunan pada tahap kedua perlu dibandingkan dengan kelompok atau periode yang tidak menerima tas pakai ulang.','Kebiasaan lebih kuat ditunjukkan oleh penggunaan berulang yang tercatat, bukan hanya tersedianya tas di toko.'],
  ['Festival membuat bulan pembanding tidak sebanding. Jam operasi lampu dan luas area yang diterangi juga perlu dicatat.','Penghematan lebih meyakinkan jika diuji pada pola kegiatan yang mirip atau memakai pengukuran submeter.'],
  ['Aturan ketiga menghasilkan nilai 4, 7, 5, 8, lalu 6; dua posisi lain bergerak secara tetap.','Memisahkan aturan tiap posisi mencegah satu pola dipaksakan pada seluruh kode.'],
  ['Pabrik dan pengamat sebaiknya menggunakan alat terkalibrasi, waktu pengukuran setara, serta jarak yang sama dari sumber.','Keterangan tentang perubahan mesin perlu dicatat karena terjadi di antara dua laporan.'],
  ['Bila soal kuis kedua lebih mudah, kenaikan rata-rata tidak menunjukkan peningkatan kemampuan secara langsung.','Nilai individu yang absen pada kuis kedua juga belum dapat dibandingkan, sehingga klaim untuk seluruh siswa perlu ditahan.'],
  ['Aturan penerima memberi informasi yang cukup untuk menyimpulkan dua kriteria yang harus dipenuhi oleh Bima.','Tidak ada dasar untuk menyatakan jumlah penerima, peringkat, atau skor tepatnya.'],
  ['Contoh angka memperlihatkan 70% menjadi sekitar 64,17%: 0,70×1,10÷1,20.','Volume kompos bertambah, tetapi total sampah bertambah lebih cepat; jumlah dan proporsi dapat bergerak berbeda.'],
  ['Lokasi sensor perlu menggambarkan paparan yang ingin diketahui, bukan semata-mata kemudahan servis.','Penempatan di taman dapat berguna untuk latar umum, tetapi tidak menggantikan pengukuran dekat sumber paparan warga rentan.'],
  ['Klaim “lebih baik” harus menyebut ukuran. Tambahan jumlah menunjukkan A, sedangkan pertumbuhan relatif menunjukkan B.','Persentase memudahkan perbandingan ketika nilai awal berbeda, tetapi jumlah absolut tetap penting untuk kapasitas layanan.'],
  ['Lokasi yang berbeda kedalaman dan badai tidak membentuk pembanding sempurna. Faktor lingkungan dapat mengubah pertumbuhan karang.','Pernyataan (1) menjelaskan urutan, sedangkan (3) dan (4) menandai keterbatasan sebab-akibat.'],
  ['Jumlah produk dapat tetap sama, naik, atau turun; tanpa angka itu, konsumsi per unit tidak dapat dihitung.','Pernyataan perusahaan belum terverifikasi hanya dari total air yang lebih rendah.'],
  ['Penyebab perlu dicatat pada tingkat perjalanan, bukan hanya lewat survei ingatan penumpang.','Analisis per rute dan jam dapat menunjukkan intervensi yang paling sesuai, seperti jadwal, naik-turun, atau perawatan.'],
  ['Proporsi pasien pagi yang selesai cepat lebih tinggi, tetapi waktu kedatangan bukan eksperimen terkontrol.','Jenis layanan, tingkat kegawatan, dan jumlah petugas pada jam berbeda dapat memengaruhi hasil.'],
  ['Pendamping menempati lima kursi pada tiap perjalanan. Kapasitas tersisa untuk siswa menjadi 39 kursi per perjalanan.','Pembagian 126 siswa oleh 39 kursi per perjalanan menghasilkan sedikit lebih dari tiga, sehingga perlu dibulatkan ke atas.'],
  ['Biaya tambahan berlaku untuk setiap bagian jam setelah jam pertama, bukan hanya jam tambahan yang utuh.','Aturan parkir secara eksplisit menghindari tarif proporsional; hitung jumlah bagian jam yang dikenai biaya.']
];
SNBT_TRYOUT_DATA_PAKET2.pu.questions.forEach((q,i)=>{q.stimulus=p2Passage(q.stimulus,...p2PuMore[i]);});

const p2PpuMore=[
  ['Perencana dapat memperkirakan kebutuhan dengan survei warga yang belum menggunakan layanan dan mencatat alasan mereka tidak bepergian.','Konsep ini berbeda dari permintaan aktual yang terlihat pada tiket atau jumlah penumpang.'],
  ['Pemindaian dapat membantu mendeteksi kerusakan tanpa membuka kotak penyimpanan terlalu sering.','Meski begitu, perubahan material dan lingkungan tetap perlu diperiksa langsung oleh konservator.'],
  ['Simulasi malam menguji keterlihatan tanda dalam kondisi yang sebelumnya jarang dialami warga.','Latihan teratur juga dapat menunjukkan apakah rute aman dapat digunakan kelompok dengan mobilitas berbeda.'],
  ['Audit perlu memeriksa data pelatihan dan hasil sistem pada kelompok pelamar yang berbeda.','Kecepatan pemrosesan berkas tidak cukup untuk menilai keadilan keputusan akhir.'],
  ['Kehadiran formal tidak menjamin semua suara terdengar, terutama bila lokasi, bahasa, atau akses fisik menjadi hambatan.','Penyelenggara perlu menyediakan cara partisipasi yang sesuai dengan kondisi warga terdampak.'],
  ['Hari libur dapat menaikkan jumlah pengunjung dan cuaca cerah dapat membuat acara lebih ramai.','Membandingkan beberapa tanggal serupa membantu menilai apakah perubahan omzet konsisten.'],
  ['Pintu masuk yang tertutup dapat membuat jalur yang sesuai standar menjadi tidak dapat dipakai.','Penilaian lapangan perlu menelusuri perjalanan pengguna dari jalan hingga tujuan akhir.'],
  ['Dokumen sezaman pun dapat memiliki sudut pandang tertentu, sehingga konteks pembuatnya tetap perlu diperiksa.','Sumber sekunder dapat membandingkan beberapa bukti, tetapi tidak berubah menjadi sumber primer hanya karena mengutip dokumen.'],
  ['Batas jam respons perlu disertai kebijakan waktu istirahat dan komunikasi darurat yang jelas.','Fleksibilitas penulis bersifat bersyarat: manfaat perlu dipertahankan tanpa memperpanjang hari kerja tanpa batas.'],
  ['Metadata yang baik menjelaskan konteks berkas, tetapi tidak menjamin seluruh isi dapat dibaca daring.','Pencadangan melindungi koleksi digital dari kehilangan teknis, sementara autentikasi dokumen memerlukan pemeriksaan lain.'],
  ['Dampak subsidi dapat berbeda menurut sasaran dan besarnya pengawasan.','Ungkapan “pisau bermata dua” mengajak pembaca mempertimbangkan dua sisi kebijakan.'],
  ['Partisipasi pada kegiatan satu kali belum menunjukkan perubahan sikap jangka panjang.','Survei ulang dapat melihat apakah kepedulian bertahan setelah kebun tidak lagi menjadi kegiatan baru.'],
  ['Peningkatan kunjungan terjadi sesudah taman dibuka, tetapi bus dan pusat kuliner juga mengubah akses dan tujuan warga.','Pernyataan kronologis lebih kuat daripada klaim bahwa satu fasilitas sendirian menyebabkan kenaikan.'],
  ['Kota dengan koneksi tinggi memiliki kondisi yang berbeda dari wilayah dengan jaringan terbatas.','Survei perlu menjangkau warga yang berpotensi tidak dapat mengikuti rapat daring agar hambatan tidak tersembunyi.'],
  ['Kenaikan sewa dapat mengubah siapa yang mampu berdagang dan siapa yang tetap memperoleh manfaat ruang pasar.','Ringkasan yang lengkap tidak boleh hanya menyebut transaksi atau hanya menyebut risiko penggusuran.'],
  ['Orang dapat tinggal dekat gedung tetapi tetap tidak mampu memakainya karena biaya, jadwal, atau hambatan gerak.','Definisi luas menuntut beberapa indikator yang mengukur jangkauan dan kegunaan layanan.'],
  ['Perubahan layanan angkut dapat mendorong pemilahan karena warga melihat bahwa sampah terpilah benar-benar diproses berbeda.','Untuk menguji dampak lokakarya, waktu pelaksanaan dan kelompok pembanding perlu dipisahkan.'],
  ['Format terbuka dan lisensi yang jelas memudahkan orang mengolah atau membagikan kembali data secara sah.','Satu ciri teknis, seperti bisa diunduh, tidak mencukupi keseluruhan pengertian data terbuka.'],
  ['Katalog mengarahkan pengguna ke koleksi dan memberi informasi deskriptif dasar.','Pencatatan harus diperbarui ketika bahan baru masuk, dipindahkan, atau status aksesnya berubah.'],
  ['Wawancara tetap bernilai untuk memahami pengalaman pedagang, asalkan tidak diperlakukan sebagai ukuran semua pengunjung.','Pemisahan jenis bukti menjaga laporan tetap jujur tentang apa yang diukur dan siapa yang menyampaikan penilaian.']
];
SNBT_TRYOUT_DATA_PAKET2.ppu.questions.forEach((q,i)=>{q.stimulus=p2Passage(q.stimulus,...p2PpuMore[i]);});

const p2PmMore=[
  ['Untuk 5 jam 20 menit, tiga jam pertama memakai tarif dasar dan sisa 2 jam 20 menit menjadi tiga jam tambahan.','Petugas menyarankan menuliskan batas waktu dan pembulatan sebelum memasukkan angka ke perhitungan.'],
  ['Setiap sentimeter pada denah mewakili 25 meter. Konversi ini diterapkan pada panjang dan lebar, sehingga faktor skala luas adalah kuadrat skala panjang.','Jalur mengambil 25% sisanya; pemeriksaan jumlah kedua bagian harus kembali menghasilkan luas taman penuh.'],
  ['Dua campuran menyediakan volume total 30 liter. Jumlah pewarna dari masing-masing larutan dijumlahkan sebelum mencari fraksi akhir.','Perhitungan dapat diperiksa dengan mengubah pecahan akhir menjadi persentase dari volume campuran.'],
  ['Harga berakhir pada 96% dari harga awal karena 1,20×0,80=0,96.','Perubahan persentase berurutan menggunakan basis yang berubah, bukan penjumlahan sederhana +20%−20%.'],
  ['Tahap pertama memerlukan 1,5 jam dan tahap kedua 1 jam. Total waktu 2,5 jam untuk 120 kilometer.','Karena kedua jarak sama tetapi kecepatannya berbeda, rata-rata keseluruhan tidak sama dengan rata-rata aritmetika kecepatan.'],
  ['Air bersih yang masuk selama 20 menit berjumlah 360 liter, sedangkan kebocoran mengeluarkan 60 liter.','Jumlah akhir tetap di bawah kapasitas penuh, sehingga persentase dapat dihitung langsung tanpa pembatasan luapan.'],
  ['Setiap buku menutup Rp6.000 dari biaya tetap setelah biaya variabel dibayar.','Jika produksi kurang dari 20 buku, pendapatan belum menutup seluruh biaya; pada 20 buku titik impas tercapai.'],
  ['Petak kelima diperkirakan memiliki 42 bibit; pertanyaan meminta suku kesembilan, sehingga pola diteruskan empat langkah lagi.','Mulai dari suku pertama, penambahan tetap 6 dilakukan delapan kali: 18+8×6=66.'],
  ['Jumlah yang mengikuti minimal satu klub adalah 22+18−8=32. Sisanya tidak relevan untuk peluang tepat satu klub.','Peluang dihitung terhadap seluruh 40 peserta karena seorang peserta dipilih dari kelompok itu.'],
  ['B membutuhkan 2,1 meter kubik per rumah; A membutuhkan 2 dan C 1,8.','Pembagi yang tepat adalah jumlah rumah pada wilayah masing-masing, bukan total rumah kabupaten.'],
  ['Alas dan sisi panjang masing-masing membentuk persegi panjang, sedangkan tutup tidak ada dan tidak dilapisi.','Menjumlahkan seluruh permukaan luar termasuk atap akan menghasilkan luas yang terlalu besar untuk kebutuhan ini.'],
  ['Laju gabungan 130 lembar per menit berarti target dicapai setelah sekitar 8,538 menit.','0,538 menit setara kira-kira 32 detik; hasil dapat dinyatakan sebagai 8 menit 32 detik.'],
  ['Cadangan membuat target porsi menjadi 93,5. Jika kebutuhan harus dibeli dalam gram bulat, pembelian praktis perlu dibulatkan ke atas.','Nilai matematis minimum sebelum pembulatan pembelian tetap 3.506,25 gram.'],
  ['Kurir pertama dan kedua menambah jarak pemisah sebesar 84 km setiap jam.','Seperempat jam adalah 15 menit, sehingga jarak 21 kilometer tercapai dalam waktu tersebut.'],
  ['Paket B memiliki biaya total Rp90.000 setelah aktivasi, lalu nilai itu dibagi 18 GB.','Perbandingan yang adil menghitung biaya efektif, bukan mengabaikan biaya satu kali yang wajib dibayar.'],
  ['Penerimaan 180 unit terjadi setelah sebagian persediaan dikirim.','Persamaan 0,7x+180=740 memisahkan perubahan stok dari nilai mula-mula.'],
  ['Diketahui kondisi hari hujan, maka gunakan 30 keterlambatan dari total 80 hari hujan.','Rasio 18/120 menjawab pertanyaan berbeda, yaitu keterlambatan saat tidak hujan.'],
  ['Luas setengah lingkaran hanya satu dari dua bagian halaman, sehingga luas lingkaran penuh tidak boleh ditambahkan.','Pemeriksaan satuan memastikan hasil akhir dinyatakan dalam meter persegi, bukan meter.'],
  ['Tiga perjalanan memberi satu kursi tersisa setelah 131 orang dibawa; dua perjalanan tidak mendekati kapasitas yang diperlukan.','Pembulatan jumlah perjalanan selalu ke bilangan bulat atas karena tidak mungkin menggunakan sebagian perjalanan.'],
  ['Dua bagian jam dikenai Rp2.500 masing-masing setelah tarif dasar.','Total tarif menjadi Rp4.000+Rp5.000; menghitung 2 jam penuh saja akan mengabaikan sisa 45 menit.']
];
SNBT_TRYOUT_DATA_PAKET2.pm.questions.forEach((q,i)=>{q.stimulus=p2Passage(q.stimulus,...p2PmMore[i]);});
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus=SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus.replace('panitia menyiapkan cadangan 10% dari kebutuhan porsi.','panitia menyiapkan cadangan 10% dari kebutuhan porsi dan jumlah porsi harus dibulatkan ke atas ke bilangan bulat.');
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].choices=['3.000 g','3.200 g','3.525 g','3.750 g','4.000 g'];
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].answer=2;
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].explain='Cadangan porsi = 10%×85=8,5, dibulatkan ke atas menjadi 9 porsi; total 94 porsi. Tiap porsi memerlukan 450/12=37,5 g, jadi beras minimum 94×37,5=3.525 gram.';
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus=SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus.replace('Kebutuhan setara 85×1,10=93,5 porsi. Tiap porsi 450/12=37,5 g, sehingga total 93,5×37,5=3.506,25 g.','Cadangan dihitung per porsi utuh; 85×1,10=93,5 dibulatkan ke atas menjadi 94. Tiap porsi 450/12=37,5 g, sehingga total 94×37,5=3.525 g.');
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus=SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus.replace('Cadangan membuat target porsi menjadi 93,5. Jika kebutuhan harus dibeli dalam gram bulat, pembelian praktis perlu dibulatkan ke atas.','Cadangan sepuluh persen setara 8,5 porsi tambahan. Karena porsi harus utuh, panitia menyiapkan 9 porsi tambahan sehingga jumlahnya 94.');
SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus=SNBT_TRYOUT_DATA_PAKET2.pm.questions[12].stimulus.replace('Nilai matematis minimum sebelum pembulatan pembelian tetap 3.506,25 gram.','Kebutuhan untuk 94 porsi adalah 94×37,5=3.525 gram; jumlah ini memenuhi cadangan porsi utuh yang ditetapkan.');



// Pemeriksaan data sengaja dijalankan saat modul dimuat agar Paket 2 tidak diam-diam
// memotong soal atau gagal saat engine mulai menampilkan subtes.
for (const [key,sectionData] of Object.entries(SNBT_TRYOUT_DATA_PAKET2)) {
  if (sectionData.questions.length !== sectionData.count) throw new Error(`Paket 2 ${key}: jumlah soal ${sectionData.questions.length}, seharusnya ${sectionData.count}.`);
  for (const [i,q] of sectionData.questions.entries()) {
    if (!q.q || !q.stimulus || !q.explain || q.choices?.length !== 5) throw new Error(`Paket 2 ${key} soal ${i+1}: konten atau pilihan belum lengkap.`);
    const answerIndexes=Array.isArray(q.answer)?q.answer:[q.answer];
    if (!answerIndexes.length || answerIndexes.some(index=>!Number.isInteger(index)||index<0||index>=q.choices.length)) throw new Error(`Paket 2 ${key} soal ${i+1}: kunci jawaban di luar pilihan.`);
  }
}


