// Paket 1 FJIS — konten soal dari file sumber terbaru pengguna.
// Jumlah dan waktu mengikuti struktur 7 subtes yang telah ditetapkan pada engine.
// Kunci jawaban PU yang tidak konsisten di sumber telah dikoreksi.
// Satu soal PM yang berlebih di sumber dihapus agar sesuai jumlah Paket 1 (20 soal).
export const SNBT_TRYOUT_DATA = {
  "pu": {
    "name": "Penalaran Umum",
    "count": 30,
    "minutes": 30,
    "note": "Pola, kesimpulan logis, evaluasi argumen, dan penalaran berbasis data.",
    "questions": [
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam lima pengamatan, jumlah pengunjung perpustakaan pada Senin berturut-turut 120, 132, 145, 159, dan 174. Jika kenaikan absolut berlanjut dengan pola yang sama, perkiraan pengamatan keenam adalah …",
        "choices": [
          "188",
          "189",
          "190",
          "191",
          "192"
        ],
        "answer": 2,
        "explain": "Selisihnya +12, +13, +14, +15; selisih berikutnya +16. Jadi 174 + 16 = 190."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Semua anggota tim riset membaca laporan. Sebagian pembaca laporan mengikuti lokakarya. Kesimpulan yang pasti benar adalah …",
        "choices": [
          "Semua anggota tim mengikuti lokakarya",
          "Sebagian anggota tim mengikuti lokakarya",
          "Semua peserta lokakarya anggota tim",
          "Tidak dapat dipastikan ada anggota tim yang mengikuti lokakarya",
          "Tidak ada anggota tim mengikuti lokakarya"
        ],
        "answer": 3,
        "explain": "Dua kelompok yang beririsan belum tentu anggota tim termasuk pembaca yang mengikuti lokakarya. Tidak ada irisan yang dipastikan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika sensor aktif, lampu indikator menyala. Lampu indikator tidak menyala. Dengan asumsi aturan berlaku tanpa pengecualian, …",
        "choices": [
          "Sensor aktif",
          "Sensor tidak aktif",
          "Sensor rusak pasti",
          "Lampu selalu mati",
          "Tidak ada kesimpulan"
        ],
        "answer": 1,
        "explain": "Kontraposisi: jika P maka Q; bukan Q berarti bukan P."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pola huruf B, E, I, N, T, … mengikuti kenaikan posisi alfabet +3, +4, +5, +6. Huruf berikutnya adalah …",
        "choices": [
          "Y",
          "Z",
          "A",
          "B",
          "C"
        ],
        "answer": 2,
        "explain": "Kenaikan berikutnya +7: T(20)+7=27, kembali ke awal alfabet menjadi A."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Di sebuah survei, 40 dari 100 responden memilih bus. Pada survei kedua, 54 dari 120 memilih bus. Pernyataan yang tepat …",
        "choices": [
          "Proporsi turun 5 poin persentase",
          "Proporsi naik 5 poin persentase",
          "Proporsi tetap 40%",
          "Jumlah pemilih bus turun",
          "Data tidak dapat dibandingkan"
        ],
        "answer": 1,
        "explain": "Survei pertama 40%; kedua 54/120=45%. Proporsi naik 5 poin persentase."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Aturan: peserta yang lulus tahap A dan B boleh mengikuti tahap C. Rani lulus A tetapi tidak lulus B. Maka …",
        "choices": [
          "Rani pasti ikut C",
          "Rani tidak memenuhi syarat C",
          "Rani lulus C",
          "Rani tidak ikut A",
          "Tidak ada aturan yang dapat digunakan"
        ],
        "answer": 1,
        "explain": "Syaratnya konjungsi A dan B. Karena B tidak terpenuhi, syarat C tidak lengkap."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Empat mesin menghasilkan 240 komponen dalam 3 jam dengan laju sama. Dalam 5 jam, enam mesin menghasilkan …",
        "choices": [
          "480",
          "540",
          "600",
          "660",
          "720"
        ],
        "answer": 2,
        "explain": "Laju per mesin per jam = 240/(4×3)=20. Enam mesin selama lima jam menghasilkan 600."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pernyataan 'Tidak semua peserta membawa kalkulator' setara dengan …",
        "choices": [
          "Semua peserta tidak membawa kalkulator",
          "Ada peserta yang tidak membawa kalkulator",
          "Tidak ada peserta membawa kalkulator",
          "Sebagian peserta membawa kalkulator",
          "Semua peserta membawa kalkulator"
        ],
        "answer": 1,
        "explain": "Negasi dari semua membawa adalah ada setidaknya satu yang tidak membawa."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Data: wilayah P 12 sekolah, Q 18 sekolah, R 15 sekolah. Jika total sekolah 45, bagian wilayah Q adalah …",
        "choices": [
          "2/5",
          "1/3",
          "3/5",
          "2/3",
          "5/9"
        ],
        "answer": 0,
        "explain": "18/45 disederhanakan menjadi 2/5."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika x lebih besar dari y dan y lebih besar dari z, hubungan yang pasti benar adalah …",
        "choices": [
          "x<z",
          "x=z",
          "x>z",
          "y<x<z",
          "Tidak dapat ditentukan"
        ],
        "answer": 2,
        "explain": "Sifat transitif pertidaksamaan: x>y dan y>z mengakibatkan x>z."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam pola 2, 6, 12, 20, 30, …, bilangan berikutnya adalah …",
        "choices": [
          "36",
          "40",
          "42",
          "44",
          "48"
        ],
        "answer": 2,
        "explain": "Selisih 4, 6, 8, 10; selisih berikutnya 12, sehingga 30+12=42."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Semua naskah yang lolos telaah memiliki daftar pustaka. Naskah X tidak memiliki daftar pustaka. Kesimpulan logis …",
        "choices": [
          "X pasti lolos",
          "X tidak lolos telaah",
          "X pasti ditolak penerbit",
          "Semua naskah tanpa daftar pustaka salah",
          "Tidak dapat disimpulkan"
        ],
        "answer": 1,
        "explain": "Jika lolos maka memiliki daftar pustaka. Tidak memiliki daftar pustaka berarti tidak lolos (modus tollens)."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam kelompok, rasio siswa laki-laki dan perempuan 3:5. Jika jumlahnya 32, jumlah siswa perempuan …",
        "choices": [
          "12",
          "16",
          "18",
          "20",
          "24"
        ],
        "answer": 3,
        "explain": "Total bagian 8; satu bagian 4. Perempuan 5×4=20."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Grafik menunjukkan produksi naik dari 80 menjadi 100 unit, lalu turun menjadi 90. Pernyataan yang benar …",
        "choices": [
          "Kenaikan pertama 20%",
          "Penurunan kedua 10% dari 100",
          "Nilai akhir 10% di bawah awal",
          "Total perubahan 30%",
          "Produksi selalu meningkat"
        ],
        "answer": 1,
        "explain": "Dari 100 ke 90 turun 10 unit atau 10% dari 100."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika beberapa anggota klub adalah relawan dan semua relawan mengikuti pelatihan, kesimpulan yang benar …",
        "choices": [
          "Semua anggota klub ikut pelatihan",
          "Sebagian anggota klub ikut pelatihan",
          "Tidak ada anggota klub ikut pelatihan",
          "Semua peserta pelatihan anggota klub",
          "Semua relawan anggota klub"
        ],
        "answer": 1,
        "explain": "Ada sebagian anggota klub yang relawan; seluruh relawan ikut pelatihan, sehingga sebagian anggota klub ikut pelatihan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Lima berkas disusun. Berkas M harus sebelum N, dan N sebelum O. Urutan yang pasti berlaku …",
        "choices": [
          "O sebelum M",
          "N sebelum M",
          "M sebelum O",
          "O sebelum N",
          "M sesudah O"
        ],
        "answer": 2,
        "explain": "Dari M sebelum N dan N sebelum O, diperoleh M sebelum O."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Nilai 25% dari suatu bilangan adalah 18. Bilangan tersebut …",
        "choices": [
          "54",
          "64",
          "72",
          "80",
          "90"
        ],
        "answer": 2,
        "explain": "0,25x=18 sehingga x=72."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dari 60 siswa, 35 menyukai biologi, 28 menyukai kimia, dan 12 menyukai keduanya. Yang menyukai setidaknya salah satu …",
        "choices": [
          "39",
          "45",
          "51",
          "63",
          "75"
        ],
        "answer": 2,
        "explain": "Inklusi-eksklusi: 35+28−12=51."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah pola ubin bertambah 4 ubin setiap tahap. Tahap pertama 7 ubin. Tahap ke-9 memiliki …",
        "choices": [
          "35",
          "39",
          "41",
          "43",
          "47"
        ],
        "answer": 1,
        "explain": "Barisan aritmetika: 7+(9−1)×4=39."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pernyataan: 'Jika hujan deras, pertandingan ditunda.' Hari ini pertandingan tidak ditunda. Kesimpulan …",
        "choices": [
          "Hujan deras",
          "Tidak hujan deras",
          "Pertandingan dibatalkan",
          "Lapangan kering",
          "Tidak dapat disimpulkan"
        ],
        "answer": 1,
        "explain": "Kontraposisi dari P→Q adalah bukan Q→bukan P."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Data A: 4, 7, 7, 8, 9. Data B: 2, 7, 7, 8, 11. Kesamaan kedua data …",
        "choices": [
          "Median saja",
          "Modus saja",
          "Jangkauan saja",
          "Median, modus, dan rata-rata",
          "Tidak ada"
        ],
        "answer": 3,
        "explain": "Kedua data memiliki median 7, modus 7, dan rata-rata 7. Ketiganya sama."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah peta berskala 1:50.000. Jarak dua titik pada peta 4 cm. Jarak sebenarnya …",
        "choices": [
          "0,2 km",
          "1 km",
          "2 km",
          "20 km",
          "200 km"
        ],
        "answer": 2,
        "explain": "4×50.000 cm=200.000 cm=2 km."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Diketahui p>0 dan q<0. Pernyataan yang pasti benar …",
        "choices": [
          "p+q selalu positif",
          "pq positif",
          "p−q positif",
          "q² negatif",
          "p/q positif"
        ],
        "answer": 2,
        "explain": "Karena p positif dan −q positif, p−q=p+(−q)>0."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Tiga kotak memiliki bola merah:biru berturut-turut 2:3, 3:4, dan 1:1. Kotak dengan proporsi merah terbesar adalah …",
        "choices": [
          "Kotak pertama",
          "Kotak kedua",
          "Kotak ketiga",
          "Sama semua",
          "Tidak dapat dibandingkan"
        ],
        "answer": 2,
        "explain": "Proporsi merah: 2/5=0,4; 3/7≈0,429; 1/2=0,5. Terbesar kotak ketiga."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika 2a+3=15, nilai a²−1 adalah …",
        "choices": [
          "24",
          "25",
          "30",
          "35",
          "48"
        ],
        "answer": 3,
        "explain": "Dari 2a+3=15 diperoleh 2a=12, sehingga a=6. Maka a²−1=6²−1=36−1=35; jawaban yang benar adalah D."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Semua data terenkripsi harus memiliki kunci. Sebagian data arsip terenkripsi. Maka …",
        "choices": [
          "Semua arsip berkunci",
          "Sebagian data arsip berkunci",
          "Semua data berkunci",
          "Tidak ada arsip berkunci",
          "Sebagian kunci adalah arsip"
        ],
        "answer": 1,
        "explain": "Data arsip yang terenkripsi pasti memiliki kunci; karena sebagian arsip terenkripsi, sebagian arsip berkunci."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam 8 hari, sebuah proyek selesai 3/5 bagian. Dengan laju tetap, total waktu proyek …",
        "choices": [
          "10 hari",
          "12 hari",
          "13⅓ hari",
          "14 hari",
          "15 hari"
        ],
        "answer": 2,
        "explain": "Laju 3/5 dalam 8 hari; total waktu 8÷(3/5)=40/3=13⅓ hari."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pola 1, 1, 2, 3, 5, 8, … merupakan pola …",
        "choices": [
          "Aritmetika",
          "Geometri",
          "Fibonacci",
          "Kuadrat",
          "Prima"
        ],
        "answer": 2,
        "explain": "Setiap suku merupakan jumlah dua suku sebelumnya."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika pernyataan P benar dan implikasi P→Q benar, maka …",
        "choices": [
          "Q benar",
          "Q salah",
          "P dan Q salah",
          "Q tidak berkaitan",
          "P harus salah"
        ],
        "answer": 0,
        "explain": "Modus ponens: P dan P→Q mengakibatkan Q."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dari 200 produk, 8 cacat. Jika tingkat cacat sama, perkiraan produk cacat dari 750 produk …",
        "choices": [
          "20",
          "24",
          "30",
          "32",
          "36"
        ],
        "answer": 2,
        "explain": "Proporsi cacat 8/200=4%; 4%×750=30."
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
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam kalimat 'Kebijakan itu menuai polemik di kalangan warga', makna kata polemik adalah …",
        "choices": [
          "Kesepakatan bulat",
          "Perdebatan atau pertentangan pendapat",
          "Pujian terbuka",
          "Keputusan administratif",
          "Kegiatan seremonial"
        ],
        "answer": 1,
        "explain": "Polemik berarti perdebatan yang mempertentangkan pandangan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata 'inklusif' dalam konteks layanan publik paling dekat maknanya dengan …",
        "choices": [
          "Terbatas",
          "Terbuka dan melibatkan berbagai kelompok",
          "Eksklusif untuk ahli",
          "Tidak berubah",
          "Bersifat sementara"
        ],
        "answer": 1,
        "explain": "Inklusif berarti mencakup dan memberi ruang bagi berbagai pihak."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Pasangan hubungan kata yang setara dengan 'kompas : arah' adalah …",
        "choices": [
          "Termometer : suhu",
          "Kertas : tinta",
          "Buku : rak",
          "Pohon : hutan",
          "Kunci : pintu"
        ],
        "answer": 0,
        "explain": "Kompas digunakan untuk mengetahui arah; termometer untuk mengukur suhu."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Makna konotatif frasa 'tangan kanan pimpinan' adalah …",
        "choices": [
          "Tangan sebelah kanan",
          "Orang kepercayaan",
          "Petugas medis",
          "Penulis laporan",
          "Pengganti sementara"
        ],
        "answer": 1,
        "explain": "Ungkapan tangan kanan berarti orang kepercayaan atau pembantu utama."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Bentuk baku dari kata 'resiko' adalah …",
        "choices": [
          "Resikho",
          "Risiko",
          "Resikoo",
          "Riziko",
          "Risikho"
        ],
        "answer": 1,
        "explain": "Bentuk baku menurut kaidah bahasa Indonesia adalah risiko."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata berimbuhan 'memperluas' terbentuk dari …",
        "choices": [
          "meN- + luas",
          "memper- + luas",
          "per- + me- + luas",
          "mem- + perluas",
          "memper- + luas + -kan"
        ],
        "answer": 1,
        "explain": "Kata memperluas dibentuk dengan prefiks gabung memper- pada kata dasar luas."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Makna kata 'kredibel' dalam kalimat 'sumber tersebut kredibel' adalah …",
        "choices": [
          "Mudah berubah",
          "Dapat dipercaya",
          "Sulit dibaca",
          "Tidak lengkap",
          "Bersifat rahasia"
        ],
        "answer": 1,
        "explain": "Kredibel berarti dapat dipercaya atau memiliki reputasi yang dapat diandalkan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Hubungan 'benih : tanaman' paling dekat dengan …",
        "choices": [
          "Telur : burung",
          "Air : gelas",
          "Buku : perpustakaan",
          "Pena : tulisan",
          "Atap : rumah"
        ],
        "answer": 0,
        "explain": "Benih berkembang menjadi tanaman, sebagaimana telur berkembang menjadi burung."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata 'mereka' pada paragraf umumnya berfungsi sebagai …",
        "choices": [
          "Konjungsi",
          "Pronomina persona",
          "Preposisi",
          "Numeralia",
          "Interjeksi"
        ],
        "answer": 1,
        "explain": "Mereka merupakan kata ganti orang ketiga jamak."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat 'Harga bahan meningkat, sedangkan permintaan tetap' menunjukkan hubungan …",
        "choices": [
          "Penambahan",
          "Pertentangan/perbandingan",
          "Tujuan",
          "Syarat",
          "Sebab tunggal"
        ],
        "answer": 1,
        "explain": "Kata sedangkan menghubungkan dua keadaan yang diperbandingkan atau dipertentangkan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Istilah 'mitigasi' dalam konteks bencana berarti …",
        "choices": [
          "Pemulihan setelah bencana saja",
          "Upaya mengurangi risiko dan dampak",
          "Pencatatan korban",
          "Pemindahan seluruh penduduk",
          "Perkiraan cuaca harian"
        ],
        "answer": 1,
        "explain": "Mitigasi mencakup tindakan untuk mengurangi risiko dan dampak bencana."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata 'pascapanen' ditulis serangkai karena …",
        "choices": [
          "Semua kata asing digabung",
          "Bentuk terikat pasca- dirangkaikan dengan kata yang mengikutinya",
          "Merupakan kata ulang",
          "Memakai kata depan",
          "Harus memakai tanda hubung selalu"
        ],
        "answer": 1,
        "explain": "Bentuk terikat seperti pasca- ditulis serangkai dengan kata dasar."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam konteks ekonomi, 'daya beli' merujuk pada …",
        "choices": [
          "Jumlah barang di gudang",
          "Kemampuan konsumen membeli barang/jasa",
          "Nilai ekspor tahunan",
          "Besarnya pajak perusahaan",
          "Jumlah produsen"
        ],
        "answer": 1,
        "explain": "Daya beli adalah kemampuan seseorang atau kelompok memperoleh barang dan jasa."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Antonim paling tepat dari 'sporadis' adalah …",
        "choices": [
          "Terpencar",
          "Sesekali",
          "Teratur dan merata",
          "Tidak menentu",
          "Jarang"
        ],
        "answer": 2,
        "explain": "Sporadis berarti tersebar atau terjadi tidak teratur; lawan makna yang sesuai ialah teratur dan merata."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Frasa nominal terdapat pada pilihan …",
        "choices": [
          "Sangat cepat",
          "Sedang membaca",
          "Pembangunan berkelanjutan",
          "Di halaman",
          "Akan berangkat"
        ],
        "answer": 2,
        "explain": "Pembangunan berkelanjutan berinti nomina pembangunan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Makna 'mengurai persoalan' dalam konteks analisis adalah …",
        "choices": [
          "Menyembunyikan masalah",
          "Memecah masalah menjadi bagian yang dapat dikaji",
          "Menghapus data",
          "Mengalihkan pembicaraan",
          "Menyederhanakan tanpa bukti"
        ],
        "answer": 1,
        "explain": "Mengurai berarti memeriksa atau memecah persoalan ke unsur-unsurnya."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kata 'bank' yang dapat berarti lembaga keuangan dan tepian sungai merupakan contoh …",
        "choices": [
          "Homonim",
          "Sinonim",
          "Antonim",
          "Hiponim",
          "Akronim"
        ],
        "answer": 0,
        "explain": "Bentuk sama dengan makna berbeda yang tidak berhubungan disebut homonim."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Kalimat 'Ia membaca laporan secara saksama' kata saksama bermakna …",
        "choices": [
          "Terburu-buru",
          "Teliti dan cermat",
          "Sekilas",
          "Dengan suara keras",
          "Berulang tanpa tujuan"
        ],
        "answer": 1,
        "explain": "Saksama berarti teliti, cermat, dan penuh perhatian."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Hubungan kata 'dokter : pasien' setara dengan …",
        "choices": [
          "Guru : murid",
          "Buku : halaman",
          "Pohon : daun",
          "Koki : dapur",
          "Petani : sawah"
        ],
        "answer": 0,
        "explain": "Dokter memberikan layanan kepada pasien; guru mengajar murid."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam bacaan tentang energi, istilah 'efisiensi' paling tepat berarti …",
        "choices": [
          "Banyaknya alat yang digunakan",
          "Perbandingan keluaran bermanfaat terhadap masukan",
          "Harga alat paling mahal",
          "Kecepatan tanpa batas",
          "Jumlah pekerja"
        ],
        "answer": 1,
        "explain": "Efisiensi mengukur seberapa efektif masukan diubah menjadi keluaran yang berguna."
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
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah toko memberi diskon 20% lalu diskon tambahan 10% dari harga setelah diskon pertama. Jika harga awal Rp250.000, harga akhir …",
        "choices": [
          "Rp175.000",
          "Rp180.000",
          "Rp185.000",
          "Rp190.000",
          "Rp200.000"
        ],
        "answer": 1,
        "explain": "Setelah diskon pertama: 250.000×0,8=200.000. Diskon kedua: 200.000×0,9=180.000."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika 3x−7=2x+9, nilai x adalah …",
        "choices": [
          "−16",
          "−2",
          "2",
          "9",
          "16"
        ],
        "answer": 4,
        "explain": "3x−2x=9+7, sehingga x=16."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah persegi panjang memiliki panjang 3 kali lebar dan keliling 64 cm. Luasnya …",
        "choices": [
          "128 cm²",
          "160 cm²",
          "192 cm²",
          "224 cm²",
          "256 cm²"
        ],
        "answer": 2,
        "explain": "2(3l+l)=64, l=8 dan p=24. Luas=192 cm²."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Median data 4, 7, 8, 10, 11, 15 adalah …",
        "choices": [
          "8",
          "9",
          "9,5",
          "10",
          "10,5"
        ],
        "answer": 1,
        "explain": "Median enam data adalah rata-rata data ke-3 dan ke-4: (8+10)/2=9."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika f(x)=2x²−3, maka f(−2)= …",
        "choices": [
          "1",
          "5",
          "7",
          "8",
          "11"
        ],
        "answer": 1,
        "explain": "2(4)−3=5."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "KPK dari 12 dan 18 adalah …",
        "choices": [
          "24",
          "30",
          "36",
          "48",
          "72"
        ],
        "answer": 2,
        "explain": "12=2²×3 dan 18=2×3²; KPK=2²×3²=36."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah tabung berjari-jari 7 cm dan tinggi 10 cm. Dengan π=22/7, volumenya …",
        "choices": [
          "1.100 cm³",
          "1.320 cm³",
          "1.440 cm³",
          "1.540 cm³",
          "1.760 cm³"
        ],
        "answer": 3,
        "explain": "V=πr²t=(22/7)×49×10=1.540 cm³."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dalam kantong ada 4 bola merah, 3 biru, dan 5 putih. Peluang mengambil bola bukan biru …",
        "choices": [
          "1/4",
          "1/3",
          "1/2",
          "3/4",
          "5/6"
        ],
        "answer": 3,
        "explain": "Bukan biru ada 9 dari 12 bola, peluang 9/12=3/4."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Barisan aritmetika memiliki suku pertama 5 dan beda 4. Suku ke-12 adalah …",
        "choices": [
          "41",
          "45",
          "49",
          "53",
          "57"
        ],
        "answer": 2,
        "explain": "U12=5+11×4=49."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika 2x+y=11 dan x−y=1, pasangan (x,y) adalah …",
        "choices": [
          "(2,5)",
          "(3,5)",
          "(4,3)",
          "(5,1)",
          "(6,−1)"
        ],
        "answer": 2,
        "explain": "Dari x−y=1, y=x−1. Substitusi: 3x−1=11, x=4 dan y=3."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jarak titik (−1,2) dan (3,5) adalah …",
        "choices": [
          "4",
          "5",
          "√20",
          "6",
          "7"
        ],
        "answer": 1,
        "explain": "Jarak=√[(4)²+(3)²]=√25=5."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Rata-rata 5 nilai adalah 72. Setelah satu nilai ditambahkan, rata-rata 6 nilai menjadi 74. Nilai tambahan …",
        "choices": [
          "78",
          "80",
          "82",
          "84",
          "86"
        ],
        "answer": 3,
        "explain": "Jumlah awal 360; jumlah baru 444; nilai tambahan 84."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika 40% dari x sama dengan 28, maka 15% dari x adalah …",
        "choices": [
          "7",
          "9",
          "10,5",
          "12",
          "14"
        ],
        "answer": 2,
        "explain": "x=70; 15%×70=10,5."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Luas segitiga dengan alas 14 cm dan tinggi 9 cm adalah …",
        "choices": [
          "54",
          "63",
          "72",
          "81",
          "126"
        ],
        "answer": 1,
        "explain": "L=½×14×9=63 cm²."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah barang dibeli Rp80.000 dan dijual Rp92.000. Persentase keuntungan terhadap harga beli …",
        "choices": [
          "10%",
          "12%",
          "15%",
          "18%",
          "20%"
        ],
        "answer": 2,
        "explain": "Untung 12.000; persentase=12.000/80.000×100%=15%."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Bentuk sederhana dari √72 adalah …",
        "choices": [
          "2√6",
          "3√6",
          "4√2",
          "6√2",
          "8√2"
        ],
        "answer": 3,
        "explain": "√72=√(36×2)=6√2."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Dua dadu dilempar bersamaan. Peluang jumlah mata dadu 7 adalah …",
        "choices": [
          "1/12",
          "1/9",
          "1/6",
          "1/5",
          "1/4"
        ],
        "answer": 2,
        "explain": "Pasangan berjumlah 7 ada enam dari 36 kemungkinan, jadi 1/6."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Persamaan garis melalui (0,3) dan (2,7) adalah …",
        "choices": [
          "y=x+3",
          "y=2x+3",
          "y=3x+2",
          "y=2x−3",
          "y=4x+3"
        ],
        "answer": 1,
        "explain": "Gradien (7−3)/2=2 dan titik potong y=3."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Jika A:B=4:7 dan B=21, nilai A adalah …",
        "choices": [
          "8",
          "10",
          "12",
          "14",
          "16"
        ],
        "answer": 2,
        "explain": "Faktor skala 21/7=3, maka A=4×3=12."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "",
        "q": "Sebuah dadu dilempar. Peluang muncul bilangan prima adalah …",
        "choices": [
          "1/6",
          "1/3",
          "1/2",
          "2/3",
          "5/6"
        ],
        "answer": 2,
        "explain": "Bilangan prima pada dadu: 2, 3, 5; ada 3 dari 6 sisi, peluang 1/2."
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
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Berdasarkan data tiga sekolah, total rata-rata kehadiran harian adalah …",
        "choices": [
          "980 siswa",
          "1.020 siswa",
          "1.080 siswa",
          "1.120 siswa",
          "1.180 siswa"
        ],
        "answer": 2,
        "explain": "Jumlah rata-rata = 420+360+300 = 1.080 siswa."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Pada hari olahraga, perkiraan kehadiran sekolah A adalah …",
        "choices": [
          "389",
          "399",
          "409",
          "420",
          "441"
        ],
        "answer": 1,
        "explain": "Turun 5% dari 420: 420×0,95=399 siswa."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Pada hari pertandingan, perkiraan kehadiran sekolah B adalah …",
        "choices": [
          "360",
          "368",
          "374,4",
          "384",
          "396"
        ],
        "answer": 2,
        "explain": "Naik 4% dari 360: 360×1,04=374,4."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Biaya variabel per paket, termasuk pengemasan dan distribusi, adalah …",
        "choices": [
          "Rp8.000",
          "Rp8.800",
          "Rp9.000",
          "Rp9.200",
          "Rp10.000"
        ],
        "answer": 3,
        "explain": "Biaya variabel = Rp8.000 + Rp1.200 = Rp9.200."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Kontribusi per paket terhadap biaya operasional koperasi adalah …",
        "choices": [
          "Rp1.800",
          "Rp2.000",
          "Rp2.400",
          "Rp2.800",
          "Rp3.200"
        ],
        "answer": 3,
        "explain": "Pembayaran Rp12.000 dikurangi biaya variabel Rp9.200 = Rp2.800."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika koperasi memasok 1.080 paket, total pembayaran sekolah adalah …",
        "choices": [
          "Rp10.800.000",
          "Rp11.800.000",
          "Rp12.960.000",
          "Rp13.200.000",
          "Rp14.400.000"
        ],
        "answer": 2,
        "explain": "1.080×Rp12.000=Rp12.960.000."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Biaya variabel untuk 1.080 paket adalah …",
        "choices": [
          "Rp8.936.000",
          "Rp9.200.000",
          "Rp9.936.000",
          "Rp10.080.000",
          "Rp10.800.000"
        ],
        "answer": 2,
        "explain": "1.080×Rp9.200=Rp9.936.000."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Kontribusi total untuk 1.080 paket adalah …",
        "choices": [
          "Rp2.016.000",
          "Rp2.520.000",
          "Rp2.800.000",
          "Rp3.024.000",
          "Rp3.360.000"
        ],
        "answer": 3,
        "explain": "Kontribusi per paket Rp2.800; total 1.080×2.800=Rp3.024.000."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Cadangan 3% dari 1.080 paket menghasilkan jumlah paket …",
        "choices": [
          "1.092",
          "1.102",
          "1.113",
          "1.120",
          "1.140"
        ],
        "answer": 2,
        "explain": "Cadangan 3%=32,4 paket. Total 1.112,4; karena paket harus utuh dan kebutuhan tidak boleh kurang, dibulatkan ke atas menjadi 1.113."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika 1.113 paket disiapkan dan 1.080 terpakai, jumlah sisa maksimum adalah …",
        "choices": [
          "23",
          "30",
          "33",
          "36",
          "43"
        ],
        "answer": 2,
        "explain": "Sisa = 1.113−1.080=33 paket."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika biaya bahan segar Rp5.000 per paket dan bahan kering Rp3.000, proporsi biaya bahan segar adalah …",
        "choices": [
          "25%",
          "37,5%",
          "50%",
          "62,5%",
          "75%"
        ],
        "answer": 3,
        "explain": "5.000/8.000=62,5%."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika satu hari kehadiran A hanya 380, rata-rata empat hari lainnya agar rata-rata mingguan tetap 420 adalah …",
        "choices": [
          "420",
          "425",
          "430",
          "435",
          "440"
        ],
        "answer": 2,
        "explain": "Target total 2.100; empat hari harus berjumlah 1.720, rata-rata 430."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Untuk menentukan apakah cadangan 3% layak, data yang paling relevan adalah …",
        "choices": [
          "Warna kemasan",
          "Variasi kesalahan perkiraan dan jumlah sisa harian",
          "Jumlah meja koperasi",
          "Nama pemasok",
          "Ukuran logo"
        ],
        "answer": 1,
        "explain": "Keputusan cadangan perlu mempertimbangkan variasi permintaan dan konsekuensi sisa/kekurangan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika permintaan harian berdistribusi relatif stabil, ukuran pusat yang lebih tahan terhadap hari ekstrem adalah …",
        "choices": [
          "Mean",
          "Median",
          "Nilai maksimum",
          "Jangkauan",
          "Jumlah observasi"
        ],
        "answer": 1,
        "explain": "Median lebih tahan terhadap pencilan dibandingkan rata-rata."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Koperasi mempunyai kapasitas gudang 250 paket bahan kering. Jika bahan kering untuk satu paket setara satu unit, pemesanan 1.113 paket melampaui kapasitas sebanyak …",
        "choices": [
          "763",
          "813",
          "843",
          "863",
          "913"
        ],
        "answer": 3,
        "explain": "1.113−250=863 unit di atas kapasitas, jika seluruhnya disimpan bersamaan."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika koperasi ingin menekan sisa, model yang lebih tepat daripada satu rata-rata bulanan adalah …",
        "choices": [
          "Perkiraan harian dengan mempertimbangkan kalender kegiatan",
          "Memesan jumlah maksimum setiap hari",
          "Mengabaikan data cuaca",
          "Menggunakan angka tahun lalu tanpa penyesuaian",
          "Membeli bahan segar untuk sebulan"
        ],
        "answer": 0,
        "explain": "Variasi hari dan kegiatan sekolah membuat perkiraan harian lebih responsif."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika biaya tetap operasional Rp1.500.000 dan kontribusi per paket Rp2.800, jumlah paket minimum untuk menutup biaya tetap adalah …",
        "choices": [
          "500",
          "526",
          "536",
          "550",
          "600"
        ],
        "answer": 2,
        "explain": "1.500.000/2.800≈535,71; perlu 536 paket agar menutup biaya tetap."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Jika harga pembayaran turun menjadi Rp11.500 sementara biaya variabel tetap Rp9.200, kontribusi per paket menjadi …",
        "choices": [
          "Rp1.800",
          "Rp2.000",
          "Rp2.300",
          "Rp2.500",
          "Rp2.800"
        ],
        "answer": 2,
        "explain": "Rp11.500−Rp9.200=Rp2.300."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Mengapa keputusan terbaik tidak selalu skenario dengan biaya terendah?",
        "choices": [
          "Karena biaya tidak pernah penting",
          "Karena mutu layanan, kecukupan pasokan, dan sisa pangan juga perlu dipertimbangkan",
          "Karena matematika tidak dapat digunakan",
          "Karena semua skenario sama",
          "Karena data harus diabaikan"
        ],
        "answer": 1,
        "explain": "Paragraf akhir menegaskan keputusan perlu menyeimbangkan biaya, layanan, sisa, dan tujuan sosial."
      },
      {
        "topic": "Penalaran dan analisis",
        "difficulty": "Sedang",
        "stimulus": "Koperasi pangan sekolah dan keputusan berbasis data\n\nSebuah koperasi sekolah memasok paket makan siang bagi tiga sekolah yang berada di wilayah berbeda. Pengelola ingin menjaga harga tetap terjangkau sekaligus mengurangi makanan tersisa. Selama ini, jumlah paket ditentukan dari rata-rata kehadiran bulanan, padahal kehadiran berubah menurut hari, cuaca, dan kegiatan sekolah.\n\nCatatan selama empat pekan menunjukkan bahwa sekolah A memiliki rata-rata 420 siswa hadir per hari, sekolah B 360 siswa, dan sekolah C 300 siswa. Pada hari kegiatan olahraga, kehadiran sekolah A turun sekitar 5 persen, sedangkan sekolah B naik 4 persen karena ada pertandingan antarkelas. Sekolah C tidak menunjukkan perubahan yang berarti.\n\nKoperasi membeli bahan dalam dua kelompok. Bahan segar harus dipesan sehari sebelumnya dan memiliki masa simpan pendek. Bahan kering dapat disimpan lebih lama, tetapi pembelian dalam jumlah besar membutuhkan ruang penyimpanan. Oleh sebab itu, keputusan pembelian tidak hanya ditentukan oleh harga satuan, melainkan juga risiko sisa dan kapasitas gudang.\n\nData harga menunjukkan satu paket standar membutuhkan bahan senilai Rp8.000. Biaya pengemasan dan distribusi tetap sebesar Rp1.200 per paket. Sekolah membayar Rp12.000 untuk setiap paket yang diterima. Selisih antara pembayaran dan biaya variabel menjadi kontribusi untuk menutup biaya operasional koperasi.\n\nPengelola mempertimbangkan dua skenario. Skenario pertama memesan tepat sebanyak perkiraan kehadiran. Skenario kedua menambah cadangan 3 persen untuk mengantisipasi perubahan mendadak. Cadangan dapat mengurangi risiko kekurangan, tetapi juga dapat meningkatkan sisa makanan apabila perkiraan terlalu tinggi.\n\nUntuk mengevaluasi kedua skenario, pengelola perlu membandingkan jumlah paket terjual, biaya total, sisa makanan, dan tingkat layanan. Rata-rata saja belum cukup; median dan variasi harian dapat menunjukkan apakah terdapat hari-hari ekstrem yang perlu diperlakukan secara khusus.\n\nKeputusan terbaik bukan selalu skenario dengan biaya terendah. Koperasi harus menetapkan batas sisa yang dapat diterima, memastikan semua sekolah memperoleh layanan yang layak, dan memperbarui perkiraan berdasarkan data terbaru. Model matematika membantu membuat asumsi terlihat, tetapi keputusan akhir tetap harus mempertimbangkan tujuan sosial program.",
        "q": "Tahap 'interpreting and evaluating' dalam konteks ini ditunjukkan oleh …",
        "choices": [
          "Mengubah jumlah hadir menjadi variabel",
          "Mengalikan harga dan jumlah paket",
          "Menilai apakah hasil perhitungan masuk akal dan sesuai batas sisa",
          "Menyalin data ke tabel",
          "Menentukan simbol variabel"
        ],
        "answer": 2,
        "explain": "Tahap ini menafsirkan hasil dalam konteks dan memeriksa kewajaran serta kesesuaiannya."
      }
    ]
  }
};
