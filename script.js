// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
  {
    "id": 1,
    "soal": "Prinsip dasar suatu sistem komputer adalah ....",
    "opsi_a": "input dan proses",
    "opsi_b": "proses dan output",
    "opsi_c": "input dan output",
    "opsi_d": "input, proses, output",
    "jawaban": "D",
    "rationale": "Prinsip dasar sistem komputer terdiri dari input (masukan), process (pengolahan), dan output (keluaran)."
  },
  {
    "id": 2,
    "soal": "Pengguna yang hanya diperbolehkan untuk memasukkan data angka dalam sebuah interaksi sederhana adalah statement ....",
    "opsi_a": "raw_input",
    "opsi_b": "input",
    "opsi_c": "input_raw",
    "opsi_d": "raw_input, input",
    "jawaban": "B",
    "rationale": "Dalam Python 2, statement input() digunakan untuk menerima masukan yang dievaluasi sebagai nilai, termasuk angka."
  },
  {
    "id": 3,
    "soal": "Pada saat merancang interaksi manusia dan komputer, seolah-olah kita sedang melakukan dialog dengan komputer yang ada di hadapan kita, oleh karena itu perancang memerlukan sarana komunikasi yang memadai yang dapat dipelajari dalam ilmu ....",
    "opsi_a": "ilmu Komputer",
    "opsi_b": "psikologi",
    "opsi_c": "linguistik",
    "opsi_d": "sosiologi",
    "jawaban": "C",
    "rationale": "Ilmu linguistik mempelajari bahasa dan komunikasi yang menjadi dasar dalam merancang interaksi antara manusia dan komputer."
  },
  {
    "id": 4,
    "soal": "Hasil rancangan sementara berupa prototipe dapat dilakukan dengan adanya penggunaan ....",
    "opsi_a": "Sistem",
    "opsi_b": "Aplikasi",
    "opsi_c": "Peranti bantu",
    "opsi_d": "Kompiler",
    "jawaban": "C",
    "rationale": "Peranti bantu dapat digunakan untuk membuat prototipe sebagai gambaran awal dari rancangan sistem."
  },
  {
    "id": 5,
    "soal": "Di bawah ini termasuk komponen-komponen sebagai sarana untuk berkomunikasi dengan dunia nyata, kecuali ....",
    "opsi_a": "pengolah pusat",
    "opsi_b": "pengolahan rutin",
    "opsi_c": "pengingat asosiatif",
    "opsi_d": "pengontrol peranti",
    "jawaban": "B",
    "rationale": "Pengolahan rutin bukan merupakan komponen perangkat keras yang digunakan sebagai sarana komunikasi dengan dunia nyata."
  },
  {
    "id": 6,
    "soal": "Mengapa model sistem pengolahan pada manusia dan komputer berguna dalam memahami interaksi manusia dengan komputer, karena model ini ....",
    "opsi_a": "menjelaskan bagaimana manusia berkomunikasi dengan lingkungan sekitarnya",
    "opsi_b": "mencakup semua aspek sistem komputer",
    "opsi_c": "memperlihatkan perbedaan antara sistem pengolahan manusia dan komputer",
    "opsi_d": "tidak memiliki aplikasi praktis dalam dunia nyata",
    "jawaban": "C",
    "rationale": "Model sistem pengolahan manusia dan komputer membantu memahami perbedaan cara manusia dan komputer menerima, mengolah, serta menghasilkan informasi."
  },
  {
    "id": 7,
    "soal": "Sudut yang dibentuk ketika mata bergerak ke kiri terjauh dan ke kanan terjauh disebut dengan ....",
    "opsi_a": "kecerahan",
    "opsi_b": "luminansi",
    "opsi_c": "medan penglihatan",
    "opsi_d": "sudut dan ketajaman penglihatan",
    "jawaban": "C",
    "rationale": "Medan penglihatan merupakan wilayah atau sudut pandang yang dapat dijangkau oleh mata."
  },
  {
    "id": 8,
    "soal": "Mengapa penting untuk mengatur tinggi kursi dan meja yang sesuai saat menggunakan komputer?",
    "opsi_a": "Agar pengguna dapat bermain game dengan lebih baik",
    "opsi_b": "Agar pengguna tidak perlu sering berdiri",
    "opsi_c": "Agar pengguna dapat menjaga jarak yang aman dari layar komputer",
    "opsi_d": "Agar pengguna dapat menjaga postur yang benar",
    "jawaban": "D",
    "rationale": "Pengaturan tinggi kursi dan meja yang sesuai membantu menjaga postur tubuh yang benar dan mengurangi risiko gangguan akibat posisi duduk yang salah."
  },
  {
    "id": 9,
    "soal": "Apa langkah pertama yang harus kita ambil saat merancang siklus tindakan eksekusi/evaluasi?",
    "opsi_a": "Melakukan evaluasi awal",
    "opsi_b": "Mengidentifikasi masalah atau kebutuhan",
    "opsi_c": "Mengevaluasi hasil akhir",
    "opsi_d": "Menyusun laporan akhir",
    "jawaban": "B",
    "rationale": "Langkah pertama dalam perancangan adalah mengidentifikasi masalah atau kebutuhan yang harus diselesaikan."
  },
  {
    "id": 10,
    "soal": "Komponen utama dalam kerangka kerja interaksi yang menggunakan bahasa mesin adalah ....",
    "opsi_a": "Pengguna (P)",
    "opsi_b": "Masukan (M)",
    "opsi_c": "Sistem (S)",
    "opsi_d": "Keluaran (K)",
    "jawaban": "C",
    "rationale": "Sistem merupakan komponen yang menjalankan pemrosesan menggunakan bahasa mesin dalam kerangka kerja interaksi."
  },
  {
    "id": 11,
    "soal": "Model mental bersifat ....",
    "opsi_a": "Parsial",
    "opsi_b": "Stabil",
    "opsi_c": "Konsisten",
    "opsi_d": "Ilmiah",
    "jawaban": "A",
    "rationale": "Model mental bersifat parsial atau tidak menggambarkan seluruh cara kerja suatu sistem."
  },
  {
    "id": 12,
    "soal": "Paradigma perancangan antarmuka yang paling banyak digunakan adalah ....",
    "opsi_a": "Berpusat pada implementasi",
    "opsi_b": "Metaforik",
    "opsi_c": "Idiomatik",
    "opsi_d": "Semua paradigma digunakan secara merata",
    "jawaban": "B",
    "rationale": "Paradigma metaforik menggunakan perumpamaan dari dunia nyata untuk memudahkan pengguna memahami antarmuka."
  },
  {
    "id": 13,
    "soal": "Kesalahan perancangan sistem didasarkan pada anggapan bahwa perilaku seseorang mewakili suatu kelompok di mana dia berada merupakan contoh dari kesalahan ....",
    "opsi_a": "perancangan awal",
    "opsi_b": "penundaan evaluasi",
    "opsi_c": "berdasarkan keinginan atasan",
    "opsi_d": "eksperimen yang tidak dapat dianalisis",
    "jawaban": "A",
    "rationale": "Anggapan bahwa satu orang dapat mewakili seluruh kelompok merupakan asumsi yang keliru dalam perancangan awal."
  },
  {
    "id": 14,
    "soal": "Fitur yang akan mengurangi kecemasan pengguna, karena pengguna mengetahui bahwa kesalahan yang mungkin mereka perbuat dapat dibatalkan, merupakan fitur yang terdapat pada aturan kepuasan ....",
    "opsi_a": "Konsistensi",
    "opsi_b": "Pembalikan tindakan yang mudah",
    "opsi_c": "Pengurangan beban memori jangka pendek",
    "opsi_d": "Fasilitas kunci-cepat",
    "jawaban": "B",
    "rationale": "Pembalikan tindakan yang mudah memungkinkan pengguna membatalkan kesalahan sehingga mengurangi kecemasan."
  },
  {
    "id": 15,
    "soal": "Apa yang dimaksud dengan kemampuan untuk dipelajari (learnability) dalam kriteria kebergunaan suatu sistem, yaitu kemampuan ....",
    "opsi_a": "sistem untuk digunakan dengan cepat dan mudah dipelajari",
    "opsi_b": "sistem untuk mengajarkan pengguna",
    "opsi_c": "pengguna untuk menghafal seluruh sistem",
    "opsi_d": "sistem untuk menghemat waktu pengguna",
    "jawaban": "A",
    "rationale": "Learnability adalah kemampuan suatu sistem agar mudah dipelajari dan digunakan oleh pengguna."
  },
{
  "id": 16,
  "soal": "Apakah manfaat utama dari efisiensi untuk menentukan kebergunaan suatu sistem?",
  "opsi_a": "Menawarkan banyak pilihan kepada pengguna",
  "opsi_b": "Mempercepat semua proses tanpa memikirkan pengguna",
  "opsi_c": "Mendukung pengguna dalam melakukan pekerjaan mereka dengan cara yang efisien",
  "opsi_d": "Menghasilkan produk dengan harga tinggi",
  "jawaban": "C",
  "rationale": "Efisiensi membantu pengguna menyelesaikan pekerjaan dengan lebih cepat dan tepat tanpa mengurangi kemudahan penggunaan sistem."
},
  {
    "id": 17,
    "soal": "Menurut Levi dan Conrad (1997), uji kebergunaan dibagi menjadi tiga jenis salah satunya uji eksploratori adalah uji yang ....",
    "opsi_a": "Bertujuan untuk menguji sebuah sistem dan mencari titik-titik di mana pengguna mengalami kebingungan, kesalahan, atau unjuk kerjanya melambat",
    "opsi_b": "Bertujuan untuk memberikan umpan balik ke perancang sistem terhadap rancangannya",
    "opsi_c": "Memberikan penilaian terhadap produk jadi, untuk mengukur peningkatan yang telah dilakukan terhadap produk sebelumnya atau untuk membandingkannya dengan produk sejenis dari perusahaan lain",
    "opsi_d": "Bertujuan untuk memberikan kemudahan pada pengguna yang jarang menggunakan sistem",
    "jawaban": "A",
    "rationale": "Uji eksploratori bertujuan menemukan masalah penggunaan, seperti kebingungan, kesalahan, dan kesulitan pengguna saat menggunakan sistem."
  },
  {
    "id": 18,
    "soal": "Pengujian kebergunaan kepada pengguna akhir sering disebut pengujian kebergunaan empiris, hal tersebut dikarenakan ....",
    "opsi_a": "hasilnya selalu positif",
    "opsi_b": "melibatkan pengguna akhir secara langsung",
    "opsi_c": "menggunakan metode statistik",
    "opsi_d": "hanya melibatkan ahli AMK",
    "jawaban": "B",
    "rationale": "Pengujian empiris melibatkan pengguna akhir secara langsung untuk memperoleh data berdasarkan pengalaman nyata saat menggunakan sistem."
  },
  {
    "id": 19,
    "soal": "Karakteristik dari manipulasi langsung yang paling mencolok adalah kemampuan untuk mengoperasikan ....",
    "opsi_a": "obyek secara bersamaan",
    "opsi_b": "semua obyek pada layar tampilan",
    "opsi_c": "hanya satu obyek pada satu waktu",
    "opsi_d": "banyak obyek sekaligus",
    "jawaban": "C",
    "rationale": "Manipulasi langsung memungkinkan pengguna berinteraksi secara langsung dengan objek yang ditampilkan pada layar."
  },
  {
    "id": 20,
    "soal": "Mengapa tindakan fisik merupakan bagian esensial dari manipulasi langsung, yaitu karena tindakan fisik ....",
    "opsi_a": "hanya memerlukan pemahaman objek fisik",
    "opsi_b": "merupakan langkah pertama dalam manipulasi",
    "opsi_c": "pengguna harus melakukan interaksi fisik dengan objek untuk memanipulasinya",
    "opsi_d": "hanya digunakan dalam tindakan fisik",
    "jawaban": "C",
    "rationale": "Manipulasi langsung mengharuskan pengguna melakukan tindakan fisik, seperti menunjuk, mengklik, menyeret, atau memindahkan objek."
  },
  {
    "id": 21,
    "soal": "Contoh manipulasi isi adalah ....",
    "opsi_a": "Mahasiswa sedang menggunakan alat pemotong (crop tool) dalam program Adobe Photoshop untuk mengubah ukuran dan bentuk gambar",
    "opsi_b": "Untuk menyalin dan menempelkan teks atau objek dalam program Microsoft Word dapat menggunakan Ctrl+C dan Ctrl+V",
    "opsi_c": "Mengklik menu File dan kemudian memilih opsi simpan pada program Microsoft Office",
    "opsi_d": "Dalam Adobe Photoshop seseorang sedang mengubah warna rambut seseorang dalam foto dengan mengganti warna rambut asli dengan warna yang berbeda",
    "jawaban": "D",
    "rationale": "Manipulasi isi berarti mengubah isi atau konten suatu objek, seperti mengubah warna rambut pada foto."
  },
  {
    "id": 22,
    "soal": "Ketangguhan antarmuka manipulasi langsung dapat diilustrasikan dalam contoh metafora meja kerja (desktop), yaitu dengan ....",
    "opsi_a": "Menerapkan antarmuka tanpa ikon",
    "opsi_b": "Menghindari sepenuhnya penggunaan berkas dan direktori",
    "opsi_c": "Penggunaan komputer yang rumit",
    "opsi_d": "Penggunaan berkas dan direktori secara eksklusif",
    "jawaban": "D",
    "rationale": "Metafora desktop menggunakan konsep berkas dan direktori untuk membantu pengguna mengelola objek."
  },
  {
    "id": 23,
    "soal": "Operasi drag and drop pada peranti tetikus berguna untuk ....",
    "opsi_a": "Menggulir halaman web",
    "opsi_b": "Memindahkan dan mengatur objek atau file",
    "opsi_c": "Mengklik objek dengan cepat",
    "opsi_d": "Membuka menu konteks",
    "jawaban": "B",
    "rationale": "Drag and drop digunakan untuk menyeret dan meletakkan objek atau file ke lokasi yang diinginkan."
  },
  {
    "id": 24,
    "soal": "Apakah yang dimaksud dengan organisasi menu yang baik dan efektif dalam konteks antarmuka pengguna?",
    "opsi_a": "Cara menu disusun dan disajikan kepada pengguna dengan hierarki yang jelas, pengelompokan yang logis, dan pengurutan yang konsisten",
    "opsi_b": "Warna latar belakang yang mencolok pada item menu",
    "opsi_c": "Tampilan grafis yang rumit dan menarik dalam UI",
    "opsi_d": "Penggunaan berbagai jenis font dan ukuran huruf dalam menu",
    "jawaban": "A",
    "rationale": "Organisasi menu yang baik memiliki hierarki jelas, kelompok logis, dan susunan yang konsisten."
  },
  {
    "id": 25,
    "soal": "Ketika pengguna menggunakan Microsoft Word yang dijalankan pada Macintosh OS X Leopard dan pengguna mengklik menu Insert, maka pengguna akan melihat sederetan pilihan dari menu Insert tersebut, yaitu Break, Page Number, Date dan Time, dan seterusnya. Pengguna dapat memilih salah satu pilihan dengan menggerakkan peranti penuding, dan sistem akan meresponsnya dengan menampilkan penyorot pada salah satu pilihan. Dengan mengklik pilihan yang disorot, maka pilihan tersebut akan diaktifkan. Dari persoalan di atas jenis menu yang digunakan adalah ....",
    "opsi_a": "Menu datar",
    "opsi_b": "Menu berstruktur pohon",
    "opsi_c": "Menu Tarik",
    "opsi_d": "Menu Mata ikan",
    "jawaban": "C",
    "rationale": "Menu tarik (pull-down menu) menampilkan daftar pilihan ketika pengguna mengklik menu."
  },
  {
    "id": 26,
    "soal": "Jika kita ingin memesan pizza secara online, maka dengan menggunakan antarmuka yang tersedia, kita akan diminta untuk memilih ukuran pizza yang akan dipesan (kecil, sedang, besar), ketebalan (tipis, normal, tebal), dan ramuan atau topping yang diinginkan. Contoh tersebut menunjukkan bagaimana menu yang disusun dapat membantu pengguna untuk mengambil keputusan setahap demi setahap, sampai kepada keputusan akhir. Menu tersebut disusun secara ....",
    "opsi_a": "Serempak",
    "opsi_b": "Linear",
    "opsi_c": "Hierarki",
    "opsi_d": "Kontekstual",
    "jawaban": "B",
    "rationale": "Menu linear menyajikan pilihan secara berurutan dan bertahap sampai pengguna mencapai keputusan akhir."
  },
  {
    "id": 27,
    "soal": "Aturan apa yang perlu diperhatikan dalam pemilihan ungkapan yang digunakan pada antarmuka komputer ....",
    "opsi_a": "Gunakan terminology yang belum dikenal dan tidak konsisten",
    "opsi_b": "Pastikan bahwa setiap pilihan satu dengan yang lainnya sama",
    "opsi_c": "Gunakan kata kunci sebagai awal ungkapan",
    "opsi_d": "Gunakan ungkapan yang rumit tetapi jelas dan konsisten",
    "jawaban": "C",
    "rationale": "Penggunaan kata kunci di awal ungkapan membantu pengguna memahami dan mengenali pilihan menu."
  },
  {
    "id": 28,
    "soal": "Apa manfaat utama dari memiliki pedoman dalam penulisan judul menu bagi seorang perancang menu ....",
    "opsi_a": "Memastikan konsistensi dalam penulisan judul menu",
    "opsi_b": "Memastikan keinginan dalam penulisan judul menu",
    "opsi_c": "Memastikan penulisan judul menu dibuat rumit",
    "opsi_d": "Memastikan kesulitan dalam penulisan judul menu",
    "jawaban": "A",
    "rationale": "Pedoman penulisan membantu menjaga konsistensi judul menu dalam antarmuka."
  },
  {
    "id": 29,
    "soal": "C:\\>DIR merupakan contoh perintah DOS yang digunakan untuk ....",
    "opsi_a": "Menampilkan nama-nama berkas yang tersimpan di dalam harddisk yang diberi identitas sebagai harddisk C",
    "opsi_b": "Menampilkan semua berkas yang berpengental .BAT pada semua direktori yang ada pada harddisk C",
    "opsi_c": "Membuat salinan semua berkas berpengental .DOC dari harddisk C ke disket pada pemutar A dan ditempatkan dalam direktori NASKAH",
    "opsi_d": "Menghapus direktori SOAL yang berada di dalam direktori NASKAH di dalam harddisk",
    "jawaban": "A",
    "rationale": "Perintah DIR digunakan untuk menampilkan daftar berkas dan direktori pada lokasi yang sedang aktif."
  },
  {
    "id": 30,
    "soal": "Perbedaan mendasar dari perintah tunggal pada DOS dan UNIX adalah ....",
    "opsi_a": "DOS lebih lengkap",
    "opsi_b": "DOS lebih alamiah",
    "opsi_c": "UNIX tidak alamiah",
    "opsi_d": "UNIX lebih mudah diingat",
    "jawaban": "B",
    "rationale": "Perintah DOS cenderung menggunakan kata yang lebih mudah dikenali, sedangkan perintah UNIX banyak menggunakan singkatan."
  },
  {
    "id": 31,
    "soal": "Apa yang dimaksud dengan dialog berbasis borang dalam konteks komunikasi komputer?",
    "opsi_a": "Metode komunikasi antara manusia dan komputer menggunakan formulir",
    "opsi_b": "Proses komunikasi verbal antara dua komputer",
    "opsi_c": "Jenis dialog yang hanya melibatkan komputer tanpa interaksi manusia",
    "opsi_d": "Media sosial untuk berbicara tentang barang online",
    "jawaban": "A"
  },
  {
    "id": 32,
    "soal": "Adanya pembatasan agar pengguna tidak dapat mengakses semua tampilan yang ada di layar merupakan sesuatu hal yang perlu diperhatikan dalam aspek ....",
    "opsi_a": "Isi medan",
    "opsi_b": "Proteksi tampilan",
    "opsi_c": "Navigasi",
    "opsi_d": "Penyelesaian",
    "jawaban": "B"
  },
  {
    "id": 33,
    "soal": "Sebuah perusahaan ingin meningkatkan efisiensi dalam pengumpulan data pelanggan. Mereka memutuskan untuk menggunakan dialog berbasis pengisian borang. Salah satu keuntungan utama dari penggunaan metode ini adalah ....",
    "opsi_a": "Membutuhkan struktur yang ambigu",
    "opsi_b": "Menambah beban memori yang tinggi",
    "opsi_c": "Memungkinkan pengisian data yang lebih sederhana",
    "opsi_d": "Meningkatkan pelatihan yang rumit bagi pengguna",
    "jawaban": "C"
  },
  {
    "id": 34,
    "soal": "Pendekatan perancangan-oleh-pengguna adalah ....",
    "opsi_a": "Pendekatan yang dimana pengguna sendirilah yang merancang wajah antarmuka yang diinginkan",
    "opsi_b": "Pendekatan yang dimana pengguna tidak diartikan harus ikut memikirkan bagaimana implementasinya, tetapi pengguna diajak untuk berpendapat ketika perancangan antarmuka sedang menggambar wajah antarmuka yang mereka idamkan",
    "opsi_c": "Pengguna menyampaikan keinginannya, sementara perancang menggambar keinginan pengguna tersebut",
    "opsi_d": "Perancang dan pengguna duduk bersama-sama untuk merancang wajah antarmuka yang diinginkan pengguna",
    "jawaban": "D"
  },
  {
    "id": 35,
    "soal": "Mengapa penting untuk memetakan struktur data ke dalam model pengguna yang telah dibuat, yaitu agar ....",
    "opsi_a": "Aplikasi lebih cepat dalam menjalankan tugasnya",
    "opsi_b": "Tampilan antarmuka lebih menarik",
    "opsi_c": "Struktur data dapat digunakan oleh programmer",
    "opsi_d": "Keinginan pengguna dan model sistem saling cocok",
    "jawaban": "D"
  },
  {
    "id": 36,
    "soal": "Salah satu faktor yang harus dipertimbangkan saat perancangan tampilan untuk antarmuka berbasis teks adalah ....",
    "opsi_a": "Dokumentasi",
    "opsi_b": "Komputerisasi",
    "opsi_c": "Konsekuensi",
    "opsi_d": "Konsistensi",
    "jawaban": "D"
  },
  {
    "id": 37,
    "soal": "Salah satu faktor yang harus dipertimbangkan saat perancangan tampilan untuk antarmuka berbasis grafis adalah ....",
    "opsi_a": "Kesesuaian dengan media",
    "opsi_b": "Urutan visual dan fokus pengguna",
    "opsi_c": "Struktur internal",
    "opsi_d": "Kosakata grafis yang konsisten dan sesuai",
    "jawaban": "D"
  },
  {
    "id": 38,
    "soal": "Diperkenalkan sebuah peranti bantu sederhana yang dapat digunakan untuk mendokumentasikan wajah antarmuka yang diinginkan. Peranti bantu yang dimaksud dapat menggunakan ....",
    "opsi_a": "Sembarang kertas kosong",
    "opsi_b": "Kamera ponsel atau perangkat foto",
    "opsi_c": "Perangkat lunak (software) desain antarmuka",
    "opsi_d": "Peralatan perekam video",
    "jawaban": "A"
  },
  {
    "id": 39,
    "soal": "Peranti yang digunakan sebagai peranti gambar atau point-shoot device adalah ....",
    "opsi_a": "Touch-sensitive panel",
    "opsi_b": "Digitizing tablet",
    "opsi_c": "Trackball",
    "opsi_d": "Light pen",
    "jawaban": "D"
  },
  {
    "id": 40,
    "soal": "Ketika Anda berada di dalam mobil, Anda ingin memasukkan alamat ke dalam sistem navigasi. Tata letak papan ketik di layar sentuh mobil umumnya akan memiliki tampilan yang mirip dengan yang mana dari peranti berikut ....",
    "opsi_a": "Mesin tik",
    "opsi_b": "Keyboard komputer desktop",
    "opsi_c": "Laptop",
    "opsi_d": "Ponsel pintar",
    "jawaban": "A"
  },
  {
    "id": 41,
    "soal": "Seseorang sedang menggunakan peranti yang memiliki keuntungan bahwa apapun yang muncul pada layar tampilan tidak akan rusak ketika seseorang menggerakkannya, selain itu harganya juga tidak mahal. Dan biasanya peranti tersebut umum digunakan pada program-program permainan. Peranti tersebut adalah ....",
    "opsi_a": "Joystick",
    "opsi_b": "Light pen",
    "opsi_c": "Digitizing tablet",
    "opsi_d": "Mouse",
    "jawaban": "A"
  },
  {
    "id": 42,
    "soal": "Apakah yang dimaksud dengan ergonomik dalam konteks lingkungan kerja ....",
    "opsi_a": "Metode penelitian dalam ilmu sosial",
    "opsi_b": "Suatu konsep dalam ilmu seni dan desain",
    "opsi_c": "Ilmu yang berhubungan dengan pengukuran tubuh manusia",
    "opsi_d": "Ilmu yang mempelajari interaksi manusia dengan lingkungannya",
    "jawaban": "D"
  },
  {
    "id": 43,
    "soal": "Apakah pengaruh kegaduhan terhadap penggunaan antarmuka yang berhubungan dengan pendengaran? Yaitu kegaduhan ....",
    "opsi_a": "Membuat antarmuka lebih menarik",
    "opsi_b": "Tidak mempengaruhi pengguna",
    "opsi_c": "Mempengaruhi kemudahan pengguna",
    "opsi_d": "Meningkatkan kemudahan penggunaan",
    "jawaban": "C"
  },
  {
    "id": 44,
    "soal": "Hal yang berhubungan erat dengan beban pada leher, punggung, dan bahu adalah ....",
    "opsi_a": "Meja kerja yang stabil",
    "opsi_b": "Sudut melihat",
    "opsi_c": "Tumpuan punggung dan pinggang",
    "opsi_d": "Papan ketik",
    "jawaban": "C"
  },
  {
    "id": 45,
    "soal": "Interaksi antara pengguna dan komputer dapat terjadi jika tersedia ....",
    "opsi_a": "Pengguna",
    "opsi_b": "Komputer",
    "opsi_c": "Media",
    "opsi_d": "Programmer",
    "jawaban": "C"
  },
  {
    "id": 46,
    "soal": "Pada saat user ingin menyimpan sebuah file dalam aplikasi Ms Word dan Ms PowerPoint, maka tahapan yang harus dilalui oleh user berdasarkan struktur menu dibawah ini adalah ....",
    "opsi_a": "Insert, Save",
    "opsi_b": "Save",
    "opsi_c": "File, Save",
    "opsi_d": "Home, Save",
    "jawaban": "C"
  },
  {
    "id": 47,
    "soal": "Pada saat merancang interaksi manusia dan komputer, seolah-olah kita sedang melakukan dialog dengan komputer yang ada di hadapan kita, oleh karena itu perancang memerlukan sarana komunikasi yang memadai yang dapat dipelajari dalam ilmu ....",
    "opsi_a": "Ilmu Komputer",
    "opsi_b": "Psikologi",
    "opsi_c": "Linguistik",
    "opsi_d": "Sosiologi",
    "jawaban": "C"
  },
  {
    "id": 48,
    "soal": "Hasil rancangan sementara berupa prototipe dapat dilakukan dengan adanya penggunaan ....",
    "opsi_a": "Sistem",
    "opsi_b": "Aplikasi",
    "opsi_c": "Peranti bantu",
    "opsi_d": "Kompiler",
    "jawaban": "C"
  },
  {
    "id": 49,
    "soal": "Dalam konteks perbandingan kecakapan relatif, jika pada kecakapan manusia terdapat kesalahan manusiawi, maka dalam kecakapan komputer terdapat ....",
    "opsi_a": "Kesalahan komputer",
    "opsi_b": "Bebas dari kesalahan",
    "opsi_c": "Pengolahan data",
    "opsi_d": "Pengenalan pola",
    "jawaban": "B"
  },
  {
    "id": 50,
    "soal": "Model sistem pengolahan pada manusia dan komputer mengacu pada ....",
    "opsi_a": "Cara manusia dan komputer berinteraksi dalam aktivitas sehari-hari",
    "opsi_b": "Proses mental dan fisik dalam pemrosesan informasi oleh manusia dan komputer",
    "opsi_c": "Penggunaan perangkat keras komputer oleh manusia",
    "opsi_d": "Desain antarmuka pengguna pada komputer",
    "jawaban": "B"
  },
];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};