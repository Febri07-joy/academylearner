// Paket 1 diganti dari practiceBank HTML terbaru yang diberikan pengguna: 10 soal per subtes, 70 soal total.
// Waktu tiap subtes diskalakan dari alokasi sumber ke paket 10 soal.
export const SNBT_TRYOUT_DATA = {
  "pu": {
    "name": "Penalaran Umum",
    "count": 10,
    "minutes": 10,
    "note": "Penalaran induktif, deduktif, dan kuantitatif",
    "questions": [
      {
        "topic": "Induktif",
        "q": "Jumlah anggota klub pada empat tahun berturut-turut: 18, 27, 39, 54. Jika perubahan jumlah mengikuti pola selisih, perkiraan tahun berikutnya adalah ...",
        "choices": [
          "69",
          "72",
          "75",
          "78"
        ],
        "answer": 1,
        "explain": "Selisihnya 9, 12, 15; kenaikan selisih tetap 3. Selisih berikutnya 18, sehingga 54+18=72. Jadi jawaban yang tepat adalah 72."
      },
      {
        "topic": "Induktif",
        "q": "Dari 60 responden pengguna bus, 42 mengatakan waktu tempuh membaik setelah jalur khusus dibuka. Simpulan paling aman ...",
        "choices": [
          "Jalur khusus pasti memperbaiki waktu setiap pengguna",
          "Mayoritas responden sampel melaporkan waktu tempuh membaik",
          "Semua warga kini memilih bus",
          "Perbaikan hanya terjadi karena jalur khusus"
        ],
        "answer": 1,
        "explain": "42 dari 60 adalah mayoritas dalam sampel. Survei persepsi tidak membuktikan efek pada semua pengguna atau memastikan sebab tunggal."
      },
      {
        "topic": "Induktif",
        "q": "Pola ubin per baris: 2, 6, 12, 20, 30. Dua angka berikutnya adalah ...",
        "choices": [
          "40 dan 50",
          "42 dan 56",
          "42 dan 54",
          "36 dan 48"
        ],
        "answer": 1,
        "explain": "Selisih berturut-turut 4, 6, 8, 10; selisih berikutnya 12 dan 14. Maka 30+12=42, lalu 42+14=56."
      },
      {
        "topic": "Deduktif",
        "q": "Semua berkas yang disetujui memiliki tanda digital. Berkas A tidak memiliki tanda digital. Simpulan yang pasti ...",
        "choices": [
          "Berkas A tidak disetujui",
          "Berkas A pasti palsu",
          "Semua berkas tanpa tanda adalah salinan",
          "Tanda digital tidak berguna"
        ],
        "answer": 0,
        "explain": "Premis menyatakan disetujui → bertanda digital. Kontraposisinya: tidak bertanda digital → tidak disetujui. Tidak ada premis yang menyatakan berkas itu palsu."
      },
      {
        "topic": "Deduktif",
        "q": "Jika lampu indikator merah, mesin harus dihentikan. Mesin tetap beroperasi. Dengan premis tersebut, apa yang dapat disimpulkan?",
        "choices": [
          "Indikator tidak merah",
          "Mesin pasti rusak",
          "Lampu indikator mati",
          "Mesin aman dalam semua kondisi"
        ],
        "answer": 0,
        "explain": "Merah mengharuskan mesin berhenti. Karena mesin beroperasi, kondisi merah tidak terjadi. Ini tidak membuktikan mesin aman atau tidak rusak."
      },
      {
        "topic": "Deduktif",
        "q": "Sebagian relawan adalah mahasiswa. Semua mahasiswa memiliki kartu kampus. Simpulan yang mesti benar ...",
        "choices": [
          "Semua relawan punya kartu kampus",
          "Sebagian relawan punya kartu kampus",
          "Semua pemilik kartu adalah relawan",
          "Tidak ada relawan yang mahasiswa"
        ],
        "answer": 1,
        "explain": "Kelompok relawan yang juga mahasiswa pasti memiliki kartu kampus. Jadi setidaknya sebagian relawan memiliki kartu; premis tidak mencakup seluruh relawan."
      },
      {
        "topic": "Kuantitatif",
        "q": "Empat tiket dan biaya layanan tetap Rp14.000 berjumlah Rp154.000. Harga satu tiket adalah ...",
        "choices": [
          "Rp24.000",
          "Rp31.000",
          "Rp35.000",
          "Rp38.500"
        ],
        "answer": 2,
        "explain": "Biaya layanan total 2×7.000=14.000. Harga empat tiket 154.000−14.000=140.000, sehingga satu tiket Rp35.000. Jawaban tepat Rp35.000."
      },
      {
        "topic": "Kuantitatif",
        "q": "Sebuah nilai naik dari 480 menjadi 600. Persentase kenaikannya terhadap nilai awal adalah ...",
        "choices": [
          "20%",
          "25%",
          "30%",
          "120%"
        ],
        "answer": 1,
        "explain": "Kenaikan 120. Bagi dengan nilai awal 480: 120/480=0,25 atau 25%. Pembagi yang benar adalah nilai awal."
      },
      {
        "topic": "Kuantitatif",
        "q": "Perbandingan tepung dan gula 7:3. Jika gula yang dipakai 450 gram, berapa tepung?",
        "choices": [
          "750 g",
          "900 g",
          "1.050 g",
          "1.500 g"
        ],
        "answer": 2,
        "explain": "Tiga bagian gula =450 g, jadi satu bagian 150 g. Tepung tujuh bagian =7×150=1.050 g."
      },
      {
        "topic": "Kuantitatif",
        "q": "Mesin A menghasilkan 180 benda dalam 6 jam. Mesin B bekerja 20% lebih cepat. Berapa benda dihasilkan B dalam 5 jam?",
        "choices": [
          "150",
          "165",
          "180",
          "200"
        ],
        "answer": 2,
        "explain": "Laju A 180/6=30 per jam. B 20% lebih cepat, yaitu 36 per jam. Dalam 5 jam: 36×5=180."
      }
    ]
  },
  "ppu": {
    "name": "Pengetahuan dan Pemahaman Umum",
    "count": 10,
    "minutes": 7.5,
    "note": "Makna kata, kohesi, argumen, dan simpulan",
    "questions": [
      {
        "topic": "Makna kata",
        "q": "‘Tim melakukan kajian mendalam sebelum merekomendasikan perubahan.’ Makna ‘mendalam’ dalam konteks ini ...",
        "choices": [
          "Dilakukan dengan cermat dan menyeluruh",
          "Dilakukan di tempat rendah",
          "Dikerjakan dalam waktu singkat",
          "Dibatasi pada satu pendapat"
        ],
        "answer": 0,
        "explain": "Kata kajian dan rekomendasi menandakan pemeriksaan yang teliti dan menyeluruh; makna fisik tentang kedalaman tempat tidak cocok."
      },
      {
        "topic": "Makna kata",
        "q": "Dalam kalimat ‘rencana itu masih mengambang karena sumber dananya belum ditentukan’, kata ‘mengambang’ berarti ...",
        "choices": [
          "Berada di permukaan air",
          "Belum jelas atau belum pasti",
          "Telah disepakati",
          "Sulit ditemukan"
        ],
        "answer": 1,
        "explain": "Klausa sebab menjelaskan bahwa dana belum ditentukan. Jadi rencana belum pasti, bukan mengambang secara harfiah."
      },
      {
        "topic": "Kohesi",
        "q": "‘Pusat layanan menambah jam buka. ___, warga yang pulang sore memiliki waktu untuk mengurus dokumen.’ Kata penghubung terbaik ...",
        "choices": [
          "Akibatnya",
          "Sebaliknya",
          "Meskipun",
          "Padahal"
        ],
        "answer": 0,
        "explain": "Kalimat kedua menunjukkan dampak dari penambahan jam buka. ‘Akibatnya’ menyatakan hubungan sebab-akibat."
      },
      {
        "topic": "Kohesi",
        "q": "‘Harga bahan baku meningkat, sedangkan permintaan tetap. Kondisi ini menekan margin usaha.’ Frasa ‘kondisi ini’ merujuk pada ...",
        "choices": [
          "Hanya permintaan tetap",
          "Gabungan kenaikan biaya dan permintaan yang tetap",
          "Margin usaha yang naik",
          "Penurunan harga bahan baku"
        ],
        "answer": 1,
        "explain": "Rujukan merangkum dua keadaan dalam kalimat sebelumnya: biaya naik sementara permintaan tidak berubah."
      },
      {
        "topic": "Argumen",
        "q": "Klaim: ruang baca tambahan akan meningkatkan kunjungan. Bukti paling relevan untuk menguji klaim ...",
        "choices": [
          "Catatan kunjungan sebelum dan sesudah serta pembanding ruang sejenis",
          "Warna kursi di ruang baca",
          "Pendapat seorang petugas",
          "Daftar buku terbitan terbaru"
        ],
        "answer": 0,
        "explain": "Data kunjungan langsung mengukur hasil yang diklaim; pembanding membantu menilai apakah perubahan bukan sekadar tren waktu."
      },
      {
        "topic": "Simpulan",
        "q": "Teks: 3 dari 5 cabang memperpanjang jam layanan dan menerima lebih banyak pengunjung malam. Dua cabang lain belum mengubah jadwal. Simpulan tepat ...",
        "choices": [
          "Semua cabang mengalami kenaikan",
          "Kenaikan tercatat pada cabang yang memperpanjang jam, tetapi bukti belum menunjukkan efek di semua cabang",
          "Jadwal tidak berpengaruh",
          "Pengunjung malam hanya datang ke cabang baru"
        ],
        "answer": 1,
        "explain": "Simpulan harus mengikuti cakupan data: tiga cabang melaporkan kenaikan, sementara dua belum menguji perubahan. Tidak cukup untuk menyamaratakan."
      },
      {
        "topic": "Makna kata",
        "q": "‘Pernyataan saksi itu sejalan dengan rekaman waktu masuk.’ ‘Sejalan’ bermakna ...",
        "choices": [
          "Bertentangan",
          "Sesuai atau konsisten",
          "Berurutan secara geografis",
          "Tidak lengkap"
        ],
        "answer": 1,
        "explain": "Rekaman waktu mendukung keterangan saksi, sehingga kedua informasi konsisten."
      },
      {
        "topic": "Simpulan",
        "q": "Teks: peserta yang mengunduh modul lebih sering menyelesaikan latihan. Namun, peserta memilih sendiri apakah akan mengunduh modul. Simpulan paling hati-hati ...",
        "choices": [
          "Modul pasti menyebabkan semua peserta rajin",
          "Ada hubungan pada data, tetapi pengaruh modul belum dapat dipastikan karena pilihan peserta tidak acak",
          "Modul tidak berguna",
          "Latihan menyebabkan modul diunduh"
        ],
        "answer": 1,
        "explain": "Perbedaan bisa dipengaruhi motivasi awal karena peserta memilih sendiri. Hubungan teramati belum membuktikan kausalitas."
      },
      {
        "topic": "Relasi gagasan",
        "q": "Kalimat ‘Bukan jumlah rapat yang menentukan kemajuan, melainkan kejelasan tindak lanjutnya’ menekankan ...",
        "choices": [
          "Rapat perlu dihapus",
          "Tindak lanjut lebih menentukan daripada banyaknya rapat",
          "Jumlah rapat selalu cukup",
          "Kemajuan tidak dapat diukur"
        ],
        "answer": 1,
        "explain": "Pola bukan X melainkan Y mengontraskan jumlah rapat dengan tindak lanjut dan menempatkan Y sebagai faktor utama."
      },
      {
        "topic": "Simpulan",
        "q": "Teks: arsip digital mudah dicari, tetapi dokumen hasil pindai buram sulit dibaca. Gagasan yang merangkum ...",
        "choices": [
          "Arsip digital bermanfaat jika kualitas pindai dijaga",
          "Dokumen kertas harus dimusnahkan",
          "Pemindaian selalu gagal",
          "Pencarian tidak penting"
        ],
        "answer": 0,
        "explain": "Simpulan menyatukan manfaat pencarian dengan syarat kualitas dokumen; opsi lain melampaui atau menyangkal bacaan."
      }
    ]
  },
  "pbm": {
    "name": "Pemahaman Bacaan dan Menulis",
    "count": 10,
    "minutes": 12.5,
    "note": "Gagasan, urutan, diksi, dan penyuntingan",
    "questions": [
      {
        "topic": "Gagasan utama",
        "q": "Paragraf membahas sumur resapan yang menahan sebagian air hujan, mengurangi limpasan, dan membantu mengisi air tanah. Gagasan utama ...",
        "choices": [
          "Sumur resapan membantu pengelolaan air hujan",
          "Air hujan selalu menyebabkan banjir",
          "Semua rumah wajib menggali sumur",
          "Air tanah tidak dapat berkurang"
        ],
        "answer": 0,
        "explain": "Tiga rincian mendukung fungsi sumur resapan dalam mengelola air hujan. Pilihan lain membuat klaim mutlak yang tak ada di paragraf."
      },
      {
        "topic": "Urutan",
        "q": "Urutkan: (1) Hasilnya kemudian dibandingkan dengan catatan tahun lalu. (2) Tim mengumpulkan sampel air dari tiga titik. (3) Setelah itu, kadar mineral diukur di laboratorium.",
        "choices": [
          "2-3-1",
          "3-2-1",
          "1-2-3",
          "2-1-3"
        ],
        "answer": 0,
        "explain": "Sampel harus dikumpulkan sebelum diukur; hasil pengukuran baru dapat dibandingkan dengan data lama. Urutan 2-3-1 menjaga alur kerja."
      },
      {
        "topic": "Kalimat efektif",
        "q": "Kalimat paling efektif ...",
        "choices": [
          "Peneliti menemukan adanya peningkatan yang lebih tinggi.",
          "Peneliti menemukan peningkatan.",
          "Peneliti menemukan bahwa terdapat adanya peningkatan.",
          "Peningkatan ditemukan oleh peneliti adalah meningkat."
        ],
        "answer": 1,
        "explain": "Kalimat kedua menyatakan subjek, predikat, dan objek secara langsung tanpa kata mubazir seperti ‘adanya’ dan ‘terdapat’."
      },
      {
        "topic": "Kepaduan",
        "q": "Kalimat: ‘Banyak warga mulai memilah sampah organik.’ Kalimat lanjutan paling padu ...",
        "choices": [
          "Kebiasaan itu memungkinkan sisa makanan diolah menjadi kompos.",
          "Komposisi musik berubah setiap tahun.",
          "Sampah plastik dibuat dari polimer.",
          "Warga menyukai berbagai warna."
        ],
        "answer": 0,
        "explain": "‘Kebiasaan itu’ merujuk pada pemilahan sampah organik, lalu menjelaskan manfaat yang berkaitan."
      },
      {
        "topic": "Diksi",
        "q": "Pilih kata: ‘Panitia perlu ___ kembali jumlah peserta sebelum memesan ruang.’",
        "choices": [
          "memverifikasi",
          "mengilustrasikan",
          "mengarsipkan",
          "mengestimasi ulang tanpa memeriksa"
        ],
        "answer": 0,
        "explain": "Konteks memastikan jumlah aktual sebelum pemesanan memerlukan verifikasi. Estimasi saja belum memastikan angka."
      },
      {
        "topic": "Rujukan",
        "q": "‘Komite mengubah jadwal seleksi. Keputusan itu diumumkan melalui laman resmi.’ ‘Keputusan itu’ merujuk pada ...",
        "choices": [
          "Laman resmi",
          "Perubahan jadwal seleksi",
          "Komite",
          "Peserta seleksi"
        ],
        "answer": 1,
        "explain": "Frasa ‘keputusan itu’ merujuk pada tindakan yang baru disebut, yaitu mengubah jadwal seleksi."
      },
      {
        "topic": "Penyuntingan",
        "q": "Penulisan kalimat langsung yang benar ...",
        "choices": [
          "Ketua berkata “Rapat dimulai pukul sembilan”.",
          "Ketua berkata, “Rapat dimulai pukul sembilan.”",
          "Ketua berkata: “rapat dimulai pukul sembilan”.",
          "Ketua berkata “rapat dimulai pukul sembilan.”"
        ],
        "answer": 1,
        "explain": "Pengiring kalimat langsung dipisahkan koma; kutipan diawali huruf kapital dan tanda titik diletakkan sebelum tanda petik penutup."
      },
      {
        "topic": "Kehematan",
        "q": "Perbaikan paling hemat untuk ‘Para siswa-siswa diminta untuk mengisi formulir’ ...",
        "choices": [
          "Siswa diminta mengisi formulir.",
          "Para siswa diminta untuk agar mengisi formulir.",
          "Siswa-siswa diminta untuk mengisi formulir semuanya.",
          "Kepada siswa diminta agar supaya mengisi formulir."
        ],
        "answer": 0,
        "explain": "Bentuk jamak dan instruksi sudah jelas tanpa pengulangan para/siswa-siswa maupun untuk/agar."
      },
      {
        "topic": "Judul",
        "q": "Teks memaparkan tiga cara mengurangi pemakaian listrik rumah: lampu LED, pengaturan suhu pendingin, dan mematikan alat saat tidak dipakai. Judul paling sesuai ...",
        "choices": [
          "Langkah Hemat Energi di Rumah",
          "Sejarah Penemuan Lampu",
          "Cara Membeli Pendingin Udara",
          "Semua Alat Listrik Berbahaya"
        ],
        "answer": 0,
        "explain": "Judul merangkum tujuan umum dan cakupan semua langkah, tidak menyempit pada satu alat."
      },
      {
        "topic": "Revisi",
        "q": "Kalimat ‘Karena hujan deras sehingga pertandingan ditunda’ perlu diperbaiki menjadi ...",
        "choices": [
          "Karena hujan deras, pertandingan ditunda.",
          "Hujan deras karena pertandingan ditunda sehingga.",
          "Karena hujan deras maka sehingga pertandingan ditunda.",
          "Pertandingan karena hujan deras sehingga ditunda."
        ],
        "answer": 0,
        "explain": "Kata ‘karena’ sudah menandai sebab; gunakan koma sebelum akibat dan hapus ‘sehingga’ yang membuat konjungsi berpasangan tidak efektif."
      }
    ]
  },
  "pk": {
    "name": "Pengetahuan Kuantitatif",
    "count": 10,
    "minutes": 10,
    "note": "Persentase, rasio, aljabar, geometri, dan data",
    "questions": [
      {
        "topic": "Persentase",
        "q": "Tas Rp500.000 didiskon 20%, lalu diberi diskon tambahan 10% dari harga setelah diskon pertama. Harga akhir ...",
        "choices": [
          "Rp350.000",
          "Rp360.000",
          "Rp370.000",
          "Rp400.000"
        ],
        "answer": 1,
        "explain": "Setelah 20%: 500.000×0,8=400.000. Diskon berikut 10%×400.000=40.000. Harga akhir Rp360.000; diskon bertingkat bukan 30% dari harga awal."
      },
      {
        "topic": "Rasio",
        "q": "Rasio laki-laki:perempuan 4:5. Total 81 siswa. Jumlah perempuan ...",
        "choices": [
          "36",
          "40",
          "45",
          "50"
        ],
        "answer": 2,
        "explain": "Jumlah bagian 9; satu bagian 81/9=9. Perempuan 5×9=45."
      },
      {
        "topic": "Aljabar",
        "q": "Jika 5(x−2)=3x+14, x adalah ...",
        "choices": [
          "7",
          "9",
          "12",
          "17"
        ],
        "answer": 2,
        "explain": "5x−10=3x+14, maka 2x=24 dan x=12. Pemeriksaan: ruas kiri 5(12−2)=50 dan ruas kanan 3×12+14=50, jadi nilai memenuhi persamaan."
      },
      {
        "topic": "Bilangan",
        "q": "Sebuah bilangan dibagi 6 bersisa 4. Sisa pembagian bilangan itu setelah ditambah 5 lalu dibagi 6 adalah ...",
        "choices": [
          "3",
          "2",
          "1",
          "5"
        ],
        "answer": 0,
        "explain": "Bilangan berbentuk 6k+4. Setelah ditambah 5 menjadi 6k+9=6(k+1)+3, sehingga sisanya 3. Opsi benar seharusnya 3."
      },
      {
        "topic": "Geometri",
        "q": "Persegi panjang berkeliling 50 cm. Panjang 5 cm lebih dari lebarnya. Luasnya ...",
        "choices": [
          "100 cm²",
          "125 cm²",
          "150 cm²",
          "175 cm²"
        ],
        "answer": 2,
        "explain": "p+l=25 dan p=l+5. Maka 2l+5=25, l=10, p=15. Luas 150 cm²."
      },
      {
        "topic": "Geometri",
        "q": "Segitiga memiliki alas 14 cm dan luas 91 cm². Tingginya ...",
        "choices": [
          "6,5 cm",
          "12 cm",
          "13 cm",
          "14 cm"
        ],
        "answer": 2,
        "explain": "Luas=½×alas×tinggi. 91=7×tinggi, sehingga tinggi=13 cm."
      },
      {
        "topic": "Data",
        "q": "Rata-rata 6 bilangan adalah 14. Lima bilangan berjumlah 62. Bilangan keenam ...",
        "choices": [
          "18",
          "20",
          "22",
          "24"
        ],
        "answer": 2,
        "explain": "Jumlah keenam bilangan 6×14=84. Nilai yang belum diketahui 84−62=22."
      },
      {
        "topic": "Data",
        "q": "Median dari 3, 5, 8, 11, 14, 17 adalah ...",
        "choices": [
          "8",
          "9,5",
          "11",
          "10"
        ],
        "answer": 1,
        "explain": "Enam data berarti median adalah rata-rata data ke-3 dan ke-4: (8+11)/2=9,5."
      },
      {
        "topic": "Peluang",
        "q": "Kotak berisi 5 putih dan 3 hitam. Dua bola diambil tanpa pengembalian. Peluang keduanya putih ...",
        "choices": [
          "5/14",
          "5/16",
          "25/64",
          "1/2"
        ],
        "answer": 0,
        "explain": "Peluang pertama putih 5/8, berikutnya 4/7. Hasil kali 20/56=5/14."
      },
      {
        "topic": "Perbandingan",
        "q": "Peta berskala 1:50.000. Jarak dua titik pada peta 6 cm. Jarak sebenarnya ...",
        "choices": [
          "300 m",
          "1,2 km",
          "3 km",
          "30 km"
        ],
        "answer": 2,
        "explain": "Jarak sebenarnya 6×50.000=300.000 cm=3.000 m=3 km."
      }
    ]
  },
  "lbi": {
    "name": "Literasi dalam Bahasa Indonesia",
    "count": 10,
    "minutes": 14.17,
    "note": "Pemahaman informasi dan evaluasi bukti",
    "questions": [
      {
        "topic": "Informasi",
        "q": "Pengumuman: pendaftaran dibuka Senin–Rabu. Berkas digital diterima hingga pukul 16.00 pada hari terakhir; berkas kertas harus diserahkan saat verifikasi. Siswa mengirim digital Rabu pukul 16.20. Apa yang dapat disimpulkan?",
        "choices": [
          "Pengiriman melewati batas waktu digital",
          "Berkas pasti ditolak seluruhnya",
          "Batas waktu berkas kertas juga 16.00",
          "Pendaftaran masih dibuka Kamis"
        ],
        "answer": 0,
        "explain": "Batas digital Rabu pukul 16.00; pengiriman 16.20 terlambat. Teks tidak menjelaskan keputusan akhir atau ketentuan jam penyerahan berkas kertas."
      },
      {
        "topic": "Inferensi",
        "q": "Teks menyebut sebuah taman ramai pada pagi dan sore, tetapi sepi pada tengah hari karena sedikit pepohonan peneduh. Inferensi paling masuk akal ...",
        "choices": [
          "Pohon peneduh mungkin memengaruhi kenyamanan siang",
          "Semua warga bekerja di taman",
          "Taman tutup tengah hari",
          "Pagi hari selalu lebih dingin"
        ],
        "answer": 0,
        "explain": "Teks mengaitkan sepinya siang dengan sedikit peneduh. Kata ‘mungkin’ menjaga inferensi tidak berubah menjadi kepastian sebab-akibat."
      },
      {
        "topic": "Bukti",
        "q": "Untuk menilai klaim bahwa jadwal belajar baru meningkatkan ketuntasan tugas, data terkuat adalah ...",
        "choices": [
          "Catatan pengumpulan sebelum-sesudah dan pembanding kelas serupa",
          "Warna buku catatan siswa",
          "Pendapat satu guru saja",
          "Jumlah meja di ruang kelas"
        ],
        "answer": 0,
        "explain": "Ketuntasan tugas diukur langsung lewat catatan pengumpulan; pembanding mengurangi kemungkinan perubahan dipicu faktor lain."
      },
      {
        "topic": "Sikap",
        "q": "‘Program ini menjanjikan, tetapi evaluasi tiga bulan belum cukup untuk menyimpulkan dampak jangka panjang.’ Sikap penulis ...",
        "choices": [
          "Mendukung dengan kehati-hatian",
          "Menolak sepenuhnya",
          "Tidak memahami program",
          "Menganggap dampak sudah pasti"
        ],
        "answer": 0,
        "explain": "Kata menjanjikan bernada positif, sedangkan batas waktu evaluasi menunjukkan kesimpulan harus ditahan."
      },
      {
        "topic": "Makna",
        "q": "Dalam konteks ‘kebijakan itu menuai respons beragam’, kata ‘menuai’ berarti ...",
        "choices": [
          "Menghasilkan atau memperoleh",
          "Memanen padi",
          "Menghapus tanggapan",
          "Menyembunyikan informasi"
        ],
        "answer": 0,
        "explain": "Subjek abstrak ‘kebijakan’ dan objek ‘respons’ menunjukkan makna kiasan: memperoleh atau menghasilkan tanggapan."
      },
      {
        "topic": "Simpulan",
        "q": "Dua desa yang menerima peringatan dini mengevakuasi warga lebih cepat daripada tahun lalu. Data belum mencakup desa tanpa sirene. Simpulan ...",
        "choices": [
          "Peringatan mungkin membantu di dua desa yang diamati; efek luas belum diketahui",
          "Semua bencana dapat dicegah",
          "Sirene tidak diperlukan",
          "Semua desa pasti mengevakuasi lebih cepat"
        ],
        "answer": 0,
        "explain": "Kesimpulan dibatasi pada dua desa dan perbandingan yang disebut. Data tidak menunjukkan semua bencana atau desa lain."
      },
      {
        "topic": "Tujuan",
        "q": "Artikel menjelaskan tanda-tanda dehidrasi dan menyarankan pembaca mencari bantuan medis jika gejala berat. Tujuan utama ...",
        "choices": [
          "Memberi informasi dan panduan kesehatan",
          "Menjual minuman tertentu",
          "Menghibur pembaca",
          "Membandingkan rumah sakit"
        ],
        "answer": 0,
        "explain": "Penjelasan gejala dan saran tindakan menunjukkan tujuan informatif dan edukatif."
      },
      {
        "topic": "Argumen",
        "q": "Penulis menyimpulkan taman baca berhasil karena jumlah peminjam naik pada bulan pertama. Kelemahan utama ...",
        "choices": [
          "Belum ada data pembanding atau tren beberapa bulan",
          "Jumlah peminjam tidak pernah bisa dihitung",
          "Bulan pertama selalu paling buruk",
          "Taman baca tidak memiliki buku"
        ],
        "answer": 0,
        "explain": "Kenaikan awal saja belum menunjukkan program sebagai penyebab atau efek berkelanjutan. Pembanding dan tren waktu dibutuhkan."
      },
      {
        "topic": "Simpulan",
        "q": "Teks: sebagian pedagang memakai kemasan guna ulang; sebagian lain menunggu biaya pemasok turun. Gagasan utamanya ...",
        "choices": [
          "Pedagang menghadapi pilihan berbeda dalam beralih ke kemasan guna ulang",
          "Semua pedagang menolak perubahan",
          "Biaya tidak penting",
          "Kemasan guna ulang sudah dipakai semua toko"
        ],
        "answer": 0,
        "explain": "Dua kelompok memiliki respons berbeda. Simpulan yang luas tetapi tetap setia pada teks adalah adanya variasi keputusan."
      },
      {
        "topic": "Evaluasi",
        "q": "Grafik menunjukkan penjualan minuman dingin naik bersamaan dengan suhu udara. Kesimpulan kausal yang tepat ...",
        "choices": [
          "Keduanya berkorelasi; grafik saja belum membuktikan suhu satu-satunya penyebab",
          "Suhu pasti satu-satunya penyebab",
          "Penjualan menyebabkan suhu naik",
          "Tidak ada hubungan sama sekali"
        ],
        "answer": 0,
        "explain": "Perubahan bersama menunjukkan korelasi, tetapi faktor lain seperti musim liburan atau promosi bisa berpengaruh. Grafik tidak membuktikan kausalitas tunggal."
      }
    ]
  },
  "lbe": {
    "name": "Literasi dalam Bahasa Inggris",
    "count": 10,
    "minutes": 10,
    "note": "Reading comprehension, inference, and argument",
    "questions": [
      {
        "topic": "Main idea",
        "q": "Read: “The repair café invites residents to bring broken appliances. Volunteers teach basic repairs, while visitors decide whether an item is safe to use again.” What is the main idea?",
        "choices": [
          "The café combines repair help with learning and safety checks",
          "All appliances can be repaired",
          "Volunteers sell new devices",
          "Residents must replace broken items"
        ],
        "answer": 0,
        "explain": "The passage presents repair support, teaching, and safety decisions as the café’s functions. It does not promise every item can be fixed."
      },
      {
        "topic": "Inference",
        "q": "“Nadia checked the bus app twice. The first bus was delayed, so she chose a route with one transfer and arrived before the meeting.” What is implied?",
        "choices": [
          "She adjusted her plan using travel information",
          "The meeting was cancelled",
          "The second bus never arrived",
          "She dislikes public transport"
        ],
        "answer": 0,
        "explain": "Checking the app and changing routes show she used updated information to adapt. The text gives no evidence for the other claims."
      },
      {
        "topic": "Vocabulary",
        "q": "In “The evidence was sparse, so the researchers avoided a firm conclusion,” sparse means ...",
        "choices": [
          "limited in amount",
          "highly reliable",
          "unrelated",
          "carefully hidden"
        ],
        "answer": 0,
        "explain": "Because the evidence is sparse, researchers avoid certainty. The context signals that there is too little evidence."
      },
      {
        "topic": "Purpose",
        "q": "A passage describes how to report a phishing email, preserve screenshots, and change a compromised password. Its purpose is to ...",
        "choices": [
          "Provide steps for responding to a security incident",
          "Promote a new email service",
          "Tell a mystery story",
          "Compare phone brands"
        ],
        "answer": 0,
        "explain": "The imperative steps are practical instructions for handling a phishing incident."
      },
      {
        "topic": "Reference",
        "q": "“The city tested two pavement materials. The cheaper one absorbed less heat, but it wore out sooner.” What does “it” refer to?",
        "choices": [
          "The city",
          "The cheaper material",
          "The heat",
          "The test"
        ],
        "answer": 1,
        "explain": "The pronoun follows “the cheaper one” and its durability is the subject of the clause."
      },
      {
        "topic": "Inference",
        "q": "“Although the prototype met its energy target, engineers postponed release until the charging port survived repeated tests.” The engineers are ...",
        "choices": [
          "Cautious about reliability",
          "Unconcerned with testing",
          "Certain the device has failed",
          "Focused only on appearance"
        ],
        "answer": 0,
        "explain": "Meeting one target is not enough; release is delayed for durability testing. This indicates caution."
      },
      {
        "topic": "Argument",
        "q": "Claim: a later library closing time would help working adults. Most relevant evidence ...",
        "choices": [
          "Visit counts by time and survey data about work schedules",
          "The number of windows in the building",
          "A list of staff birthdays",
          "The color of library cards"
        ],
        "answer": 0,
        "explain": "The claim concerns access after work. Time-specific visits and schedule surveys directly address likely demand."
      },
      {
        "topic": "Tone",
        "q": "“The proposal could reduce waste, but its transport costs remain unmeasured.” Tone ...",
        "choices": [
          "Measured and cautiously positive",
          "Hostile",
          "Celebratory and certain",
          "Sarcastic"
        ],
        "answer": 0,
        "explain": "Potential benefit is acknowledged while an important uncertainty is flagged, creating a balanced cautious tone."
      },
      {
        "topic": "Conclusion",
        "q": "A trial of reusable cups reduced disposable-cup use at two cafés. One café had no change because few customers returned cups. The safest conclusion ...",
        "choices": [
          "The trial can help where return rates are adequate, but results vary by setting",
          "Reusable cups always eliminate waste",
          "Customers never return cups",
          "The trial failed everywhere"
        ],
        "answer": 0,
        "explain": "The evidence is positive in two locations and mixed in one. The return system appears relevant, but results are not universal."
      },
      {
        "topic": "Text relation",
        "q": "Text A says online maps shorten route planning. Text B warns that users may follow outdated road restrictions. Text B mainly ...",
        "choices": [
          "Adds a limitation to the benefit described in A",
          "Repeats A exactly",
          "Proves maps cannot show routes",
          "Changes to an unrelated topic"
        ],
        "answer": 0,
        "explain": "B does not deny the convenience; it adds a risk that qualifies how reliably maps should be used."
      }
    ]
  },
  "pm": {
    "name": "Penalaran Matematika",
    "count": 10,
    "minutes": 21.25,
    "note": "Pemodelan, strategi, laju, data, dan peluang",
    "questions": [
      {
        "topic": "Model",
        "q": "A workshop charges Rp25.000 registration plus Rp15.000 per session. Which expression is the total cost for s sessions?",
        "choices": [
          "25.000s+15.000",
          "15.000s+25.000",
          "40.000s",
          "25.000+15.000"
        ],
        "answer": 1,
        "explain": "The registration is a one-time fixed charge; session costs vary with s. Total=25.000+15.000s."
      },
      {
        "topic": "Model",
        "q": "A tank is 2/5 full at 120 L. Its full capacity is ...",
        "choices": [
          "240 L",
          "300 L",
          "360 L",
          "480 L"
        ],
        "answer": 1,
        "explain": "120 L represents 2/5. One fifth is 60 L; five fifths equal 300 L."
      },
      {
        "topic": "Strategy",
        "q": "A 180 km trip covers 120 km at 60 km/h and the remaining 60 km at 40 km/h. Total travel time ...",
        "choices": [
          "3 h",
          "3,5 h",
          "4 h",
          "4,5 h"
        ],
        "answer": 1,
        "explain": "The first segment takes 120/60=2 hours; the second takes 60/40=1.5 hours. Total=3.5 hours. Check both segment distances add to the stated 180 km."
      },
      {
        "topic": "Strategy",
        "q": "A printer produces 84 pages in 7 minutes at a constant rate. How many pages in 12 minutes?",
        "choices": [
          "120",
          "132",
          "144",
          "168"
        ],
        "answer": 2,
        "explain": "Rate=84/7=12 pages per minute. In 12 minutes it produces 12×12=144 pages."
      },
      {
        "topic": "Interpret",
        "q": "A bus seats at most 36 students. There are 149 students. Minimum buses needed ...",
        "choices": [
          "4",
          "4,1",
          "5",
          "6"
        ],
        "answer": 2,
        "explain": "149/36=4 remainder 5. Four buses seat 144, so one more is required: 5 buses."
      },
      {
        "topic": "Interpret",
        "q": "A family has Rp350.000. Tickets cost Rp42.000 each and service fee is Rp14.000 once. Maximum whole tickets ...",
        "choices": [
          "7",
          "8",
          "9",
          "10"
        ],
        "answer": 1,
        "explain": "Budget after one fee=336.000. 336.000/42.000=8 exactly. Nine tickets would cost Rp392.000 plus fee, over budget."
      },
      {
        "topic": "Rate",
        "q": "A 24 L container is filled by a tap at 3 L/min while a leak drains 0,5 L/min. Time to fill from empty, at steady rates ...",
        "choices": [
          "8 min",
          "9 min",
          "9,6 min",
          "12 min"
        ],
        "answer": 2,
        "explain": "Net rate=3−0,5=2,5 L/min. Time=24/2,5=9,6 minutes."
      },
      {
        "topic": "Data",
        "q": "A map scale is 1:25.000. A walking route measures 12 cm on the map. Actual route length ...",
        "choices": [
          "300 m",
          "1,2 km",
          "3 km",
          "30 km"
        ],
        "answer": 2,
        "explain": "12×25.000=300.000 cm=3.000 m=3 km."
      },
      {
        "topic": "Optimization",
        "q": "A rectangular enclosure uses 32 m of fencing. Which dimensions yield the largest area?",
        "choices": [
          "4 m×12 m",
          "6 m×10 m",
          "8 m×8 m",
          "3 m×13 m"
        ],
        "answer": 2,
        "explain": "All have perimeter 32 m. Areas are 48, 60, 64, and 39 m². The square gives the largest area, 64 m²."
      },
      {
        "topic": "Probability",
        "q": "A box has 4 green and 6 yellow cards. Two are drawn without replacement. Probability of one green and one yellow in either order ...",
        "choices": [
          "2/5",
          "4/9",
          "8/15",
          "3/5"
        ],
        "answer": 2,
        "explain": "Green then yellow: (4/10)(6/9)=4/15. Yellow then green is also 4/15. Total=8/15."
      }
    ]
  }
};
