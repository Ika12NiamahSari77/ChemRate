import { Question, GlossaryItem } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Konteks pengolahan air limbah menggunakan hidrogen peroksida melibatkan reaksi berikut:\nH₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → 2H₂O(l) + I₂(aq)\nDalam suatu percobaan, konsentrasi H₂O₂ berkurang dari 1,00 M menjadi 0,95 M selama 100 detik. Seorang siswa menyatakan bahwa laju berkurangnya I⁻ sama dengan laju berkurangnya H₂O₂ karena kedua zat sama-sama mengalami penurunan konsentrasi selama reaksi berlangsung.\nBerdasarkan data dan persamaan reaksi di atas, pernyataan yang paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Klaim siswa benar. Laju berkurangnya I⁻ adalah 5 x 10⁻⁴ M/detik karena perubahan konsentrasi H₂O₂ sama dengan perubahan konsentrasi I⁻."
      },
      {
        key: "B",
        text: "Klaim siswa salah. Laju berkurangnya I⁻ tetap 5 x 10⁻⁴ M/detik karena laju reaksi hanya ditentukan oleh perubahan konsentrasi terhadap waktu."
      },
      {
        key: "C",
        text: "Klaim siswa salah. Laju berkurangnya I⁻ adalah 1,0 x 10⁻³ M/detik karena koefisien I⁻ dalam reaksi bernilai 2 sehingga lajunya dua kali laju pengurangan H₂O₂."
      },
      {
        key: "D",
        text: "Klaim siswa salah. Laju berkurangnya I⁻ adalah 2,5 x 10⁻⁴ M/detik karena laju H₂O₂ harus dibagi koefisien I⁻."
      },
      {
        key: "E",
        text: "Klaim siswa benar. Laju berkurangnya I⁻ adalah 1,0 x 10⁻³ M/detik karena semua pereaksi mengalami perubahan konsentrasi selama reaksi berlangsung."
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: H₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → 2H₂O(l) + I₂(aq)\n• [H₂O₂]₀ = 1,00 M\n• [H₂O₂]ₜ = 0,95 M\n• Δt = 100 detik\n• Klaim siswa: laju berkurangnya I⁻ sama dengan laju berkurangnya H₂O₂\n\n➤ DITANYA\nAnalisis kebenaran klaim siswa dan nilai laju berkurangnya I⁻ yang tepat.\n\n➤ DIJAWAB\nPertama, hitung laju berkurangnya H₂O₂ (v H₂O₂).\nv H₂O₂ = - ([H₂O₂]ₜ - [H₂O₂]₀) / Δt\nv H₂O₂ = - (0,95 - 1,00) / 100\nv H₂O₂ = 0,05 / 100\nv H₂O₂ = 5 × 10⁻⁴ M/detik\n\nKedua, tentukan laju berkurangnya I⁻ (v I⁻) berdasarkan perbandingan koefisien.\n(v I⁻) / (Koefisien I⁻) = (v H₂O₂) / (Koefisien H₂O₂)\n(v I⁻) / 2 = (v H₂O₂) / 1\nv I⁻ = 2 × v H₂O₂\nv I⁻ = 2 × (5 × 10⁻⁴)\nv I⁻ = 1,0 × 10⁻³ M/detik\n\nKlaim siswa salah karena perbandingan laju berbanding lurus dengan koefisien reaksi. Karena koefisien I⁻ adalah dua kali koefisien H₂O₂, maka laju berkurangnya I⁻ juga dua kali lebih cepat.\n\n➤ KESIMPULAN\nKlaim siswa salah. Laju berkurangnya I⁻ adalah 1,0 × 10⁻³ M/detik. Jawaban yang tepat adalah opsi C.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── SALAH, klaim siswa salah karena laju I⁻ dua kali lebih cepat dari H₂O₂ berdasarkan perbandingan koefisien.\n• Opsi B ── SALAH, klaim siswa salah dan perhitungan nilai lajunya keliru.\n• Opsi C ── BENAR, klaim siswa disalahkan dan nilai perhitungan akhir (1,0 × 10⁻³ M/detik) sesuai perbandingan koefisien.\n• Opsi D ── SALAH, meskipun menyalahkan klaim siswa, nilai perhitungan akhirnya (2,0 × 10⁻³) tidak tepat.\n• Opsi E ── SALAH, menyetujui klaim siswa salah, meskipun angka perhitungannya benar.",
    supportingMaterial: "Laju reaksi setiap zat dalam persamaan kimia sebanding dengan koefisien reaksinya. Hubungan matematisnya adalah: v(A)/koefisien(A) = v(B)/koefisien(B)."
  },
  {
    id: 2,
    text: "Perhatikan pernyataan berikut ini!\n\nA. Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan lambat.\nB. Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan cepat.\nSEBAB\nI. Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya bergantung pada jenis reaksi.\nII. Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif and besarnya tidak bergantung pada jenis reaksi.\n\nPilihlah pernyataan diatas yang benar beserta penyebabnya?",
    options: [
      {
        key: "A",
        text: "Pernyataan A dan sebab I Benar tetapi tidak ada hubungan sebab akibat"
      },
      {
        key: "B",
        text: "Pernyataan A dan sebab II Benar tetapi tidak ada hubungan sebab akibat"
      },
      {
        key: "C",
        text: "Pernyataan B dan sebab I Salah karena berhubungan sebab akibat"
      },
      {
        key: "D",
        text: "Pernyataan A dan sebab II Salah karena berhubungan sebab akibat"
      },
      {
        key: "E",
        text: "Pernyataan B dan sebab I Benar karena berhubungan sebab akibat"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Pernyataan A: Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan lambat.\n• Pernyataan B: Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan cepat.\n• Sebab I: Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya bergantung pada jenis reaksi.\n• Sebab II: Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya tidak bergantung pada jenis reaksi.\n\n➤ DITANYA\nPernyataan dan sebab yang benar beserta hubungannya.\n\n➤ DIJAWAB\nAnalisis Pernyataan:\nEnergi pengaktifan (Ea) adalah energi minimum agar molekul-molekul bereaksi saat bertumbukan. Pada suhu kamar, hanya sedikit molekul yang memiliki energi kinetik melampaui Ea jika Ea bernilai tinggi. Akibatnya, frekuensi tumbukan efektif sangat rendah dan laju reaksi menjadi lambat. Maka, Pernyataan A benar dan Pernyataan B salah.\n\nAnalisis Sebab:\nEnergi pengaktifan selalu bernilai positif karena dibutuhkan untuk memutuskan ikatan pada reaktan. Besarnya nilai Ea ini spesifik dan bergantung pada jenis pereaksi (jenis reaksi kimia itu sendiri). Maka, Sebab I benar dan Sebab II salah.\n\nHubungan Sebab-Akibat:\nPernyataan A benar dan Sebab I benar, tetapi keduanya tidak memiliki hubungan kausalitas (sebab-akibat) secara langsung. Kelambatan reaksi pada suhu kamar (Pernyataan A) diakibatkan oleh kurangnya jumlah molekul yang energinya mencapai Ea, bukan karena fakta bahwa Ea bernilai positif dan spesifik untuk setiap reaksi (Sebab I).\n\n➤ KESIMPULAN\nPernyataan A benar, Sebab I benar, tetapi tidak ada hubungan sebab-akibat. Jawaban yang tepat adalah opsi A.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── BENAR, Pernyataan A benar dan Sebab I benar, namun tidak menunjukkan hubungan sebab-akibat.\n• Opsi B ── SALAH, Sebab II keliru karena nilai Ea pasti bergantung pada jenis reaksinya.\n• Opsi C ── SALAH, Pernyataan B keliru (reaksi dengan Ea tinggi berlangsung lambat, bukan cepat).\n• Opsi D ── SALAH, Sebab II salah karena nilai Ea spesifik per jenis reaksi.\n• Opsi E ── SALAH, Pernyataan B salah dan analisis hubungannya juga keliru.",
    supportingMaterial: "Energi pengaktifan (Ea) adalah pembatas energi yang harus dilampaui reaktan untuk berubah menjadi produk. Nilai Ea selalu bernilai positif, bergantung pada karakteristik jenis ikatan pereaksi, dan menentukan laju reaksi pada suhu kamar."
  },
  {
    id: 3,
    text: "Bacaan 1:\nReaksi KMnO₄ dengan Asam Oksalat: Fenomena Autokatalis\nSeorang peneliti mencampurkan larutan kalium permanganat (KMnO₄) yang berwarna ungu pekat dengan larutan asam oksalat (H₂C₂O₄) dalam suasana asam sulfat (H₂SO₄) encer. Reaksi yang terjadi adalah reaksi redoks, dengan persamaan setara:\n2KMnO₄(aq) + 5H₂C₂O₄(aq) + 3H₂SO₄(aq) → 2MnSO₄(aq) + K₂SO₄(aq) + 10CO₂(g) + 8H₂O(l)\nPada reaksi ini, Mn dalam KMnO₄ tereduksi dari bilangan oksidasi +7 menjadi +2 (menghasilkan ion Mn²⁺, tidak berwarna), sedangkan karbon dalam asam oksalat teroksidasi menjadi CO₂. Warna ungu larutan berasal dari ion MnO₄⁻ ketika ion ini habis bereaksi, warna ungu akan memudar.\nPengamatan: Reaksi berlangsung pada suhu 25°C. Peneliti mengamati bahwa warna ungu memudar sangat lambat pada menit-menit pertama. Kemudian, tanpa penambahan zat apapun dari luar, laju pemudaran tiba-tiba meningkat pesat di pertengahan reaksi. Menjelang akhir, saat reaktan hampir habis, laju kembali melambat. Pola laju yang unik ini (lambat → cepat → melambat lagi) merupakan ciri khas reaksi autokatalis, yaitu reaksi yang produknya sendiri berperan mempercepat reaksi lebih lanjut. Pada reaksi ini, ion Mn²⁺ yang terbentuk sebagai produk berperan sebagai katalis, sehingga semakin banyak Mn²⁺ terbentuk, semakin cepat reaksi berlangsung hingga reaktan habis dan laju menurun kembali.\n\n| Percobaan | Kondisi | Modifikasi dibanding Percobaan I | Waktu hingga bening | Pola laju yang diamati |\n| :--- | :--- | :--- | :--- | :--- |\n| I (Kontrol) | KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M; suhu 25°C | Tidak ada, dijadikan acuan (pembanding) untuk semua percobaan lainnya. | ±10 menit | Lambat di awal → meningkat pesat di tengah → melambat kembali mendekati akhir (pola autokatalis alami) |\n| II | Sama dengan Percobaan I, ditambah MnSO₄ 0,01 M sejak awal | MnSO₄ terurai menghasilkan ion Mn²⁺ dalam larutan. Penambahan ini bertujuan menguji apakah Mn²⁺ yang tersedia sejak awal (sebelum reaksi dimulai) dapat langsung mempercepat reaksi tanpa menunggu terbentuk dari reaksi. | ±4 menit (tercepat) | Cepat sejak menit pertama → terus meningkat → melambat di akhir (tidak ada fase lambat di awal) |\n| III | KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M; suhu 40°C | Suhu dinaikkan 15°C dari Percobaan I. Konsentrasi dan zat yang digunakan sama persis. Bertujuan menguji pengaruh suhu terhadap laju reaksi secara terisolasi. | ±6 menit | Lebih cepat dari Percobaan I sejak awal secara merata; pola autokatalis tetap ada namun berlangsung lebih singkat |\n| IV | KMnO₄ 0,1 M + H₂C₂O₄ 0,2 M; suhu 25°C | Konsentrasi H₂C₂O₄ digandakan; KMnO₄ dan suhu tetap sama. Bertujuan menguji pengaruh konsentrasi reaktan terhadap laju reaksi. | ±7 menit | Sedikit lebih cepat dari Percobaan I di fase awal; pola autokatalis (lambat → cepat → lambat) tetap teramati |\n\nBerdasarkan data Percobaan I pada stimulus, laju reaksi mengalami peningkatan di tengah reaksi meskipun konsentrasi KMnO₄ dan H₂C₂O₄ terus berkurang. Perhatikan pernyataan-pernyataan berikut yang mencoba menjelaskan penyebab fenomena tersebut!\nI. Ion Mn²⁺ yang terbentuk sebagai produk reaksi berperan sebagai katalis, sehingga semakin banyak Mn²⁺ yang terbentuk, semakin cepat reaksi berlangsung.\nII. Reaksi ini menghasilkan kalor (eksoterm) yang menaikkan suhu larutan secara bertahap, sehingga laju reaksi meningkat di pertengahan reaksi.\nIII. Gas CO₂ yang dihasilkan meningkatkan tekanan di dalam larutan, sehingga frekuensi tumbukan partikel dalam fase cair meningkat dan laju reaksi bertambah cepat.\nIV. Ion H⁺ dari H₂SO₄ mulai berperan sebagai katalis asam setelah konsentrasi reaktan cukup berkurang, karena konsentrasi relatif H⁺ meningkat dibanding zat lain dalam larutan.\n\nPernyataan yang BENAR adalah ....",
    options: [
      {
        key: "A",
        text: "(I) saja"
      },
      {
        key: "B",
        text: "(II) saja"
      },
      {
        key: "C",
        text: "(I) dan (II)"
      },
      {
        key: "D",
        text: "(II) dan (III)"
      },
      {
        key: "E",
        text: "(III) dan (IV)"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\nPersamaan reaksi redoks setara:\n2KMnO₄(aq) + 5H₂C₂O₄(aq) + 3H₂SO₄(aq) → 2MnSO₄(aq) + K₂SO₄(aq) + 10CO₂(g) + 8H₂O(l)\nFenomena autokatalis: Reaksi mula-mula berjalan lambat pada menit pertama, kemudian kecepatannya meningkat secara drastis di pertengahan reaksi tanpa penambahan zat luar.\nPeran ion Mn²⁺: Ion Mn²⁺ terbentuk sebagai produk reaksi dan bertindak sebagai katalis (autokatalis) yang mempercepat jalannya reaksi berikutnya.\nPercobaan III (tabel) dirancang khusus untuk menguji pengaruh suhu secara terisolasi, dengan suhu dinaikkan ke 40°C dari awal dimana berbeda dari Percobaan I yang suhunya dijaga tetap 25°C sebagai kontrol atau pembanding.\n\n\n➤ DITANYA\nPernyataan manakah yang benar dalam menjelaskan penyebab peningkatan laju reaksi di pertengahan reaksi pada Percobaan I?\n\n\n➤ DIJAWAB\nLangkah 1: Analisis Pernyataan I (Peran Ion Mn²⁺ sebagai Autokatalis)\nReaksi ini merupakan contoh klasik dari reaksi autokatalis. Pada awal reaksi, laju pemudaran warna ungu sangat lambat karena konsentrasi ion Mn²⁺ (produk yang berfungsi sebagai katalis) masih sangat sedikit atau belum terbentuk. Seiring berjalannya waktu, reaktan mulai bereaksi membentuk produk ion Mn²⁺. Ion Mn²⁺ yang dihasilkan ini segera bertindak sebagai katalis untuk mempercepat reaksi sisa reaktan. Akibatnya, laju reaksi meningkat pesat di pertengahan jalan reaksi.\nOleh karena itu, Pernyataan I adalah BENAR.\n\nLangkah 2: Analisis Pernyataan II (Kenaikan Suhu akibat Sifat Eksoterm Reaksi)\nBacaan 1 secara eksplisit menyatakan bahwa pola laju \"lambat → cepat → melambat lagi\" merupakan ciri khas reaksi autokatalisis akibat terbentuknya Mn²⁺ dimana tanpa menyebut kenaikan suhu sebagai bagian dari mekanisme tersebut. Lebih lanjut, tabel Percobaan III dirancang khusus untuk menguji pengaruh suhu secara terisolasi sebagai variabel yang berbeda (suhu dinaikkan ke 40°C dari awal reaksi), justru karena pada Percobaan I suhu dijaga tetap 25°C sebagai variabel kontrol atau acuan. Hal ini menunjukkan bahwa kenaikan suhu akibat sifat eksoterm reaksi bukan merupakan faktor yang dimaksudkan untuk menjelaskan pola laju di Percobaan I. Tanpa data eksplisit tentang kenaikan suhu pada Percobaan I, klaim ini tidak didukung oleh stimulus yang diberikan.\nOleh karena itu, Pernyataan II adalah SALAH dalam konteks soal ini.\n\nLangkah 3: Analisis Pernyataan III (Pengaruh Gas CO₂)\nReaksi memang menghasilkan gas CO₂ yang membentuk gelembung udara dan keluar meninggalkan sistem larutan. Namun, peningkatan gas CO₂ ini tidak meningkatkan tekanan di dalam larutan fase cair. Tekanan hanya berpengaruh signifikan terhadap frekuensi tumbukan partikel jika reaktan berfase gas, sedangkan reaktan pada sistem ini berada dalam fase larutan (aq).\nOleh karena itu, Pernyataan III adalah SALAH.\n\nLangkah 4: Analisis Pernyataan IV (Peran Ion H⁺ dari H₂SO₄)\nIon H⁺ dari asam sulfat merupakan reaktan dalam reaksi ini, bukan katalis asam yang baru aktif saat reaktan berkurang. Konsentrasi reaktan (termasuk ion H⁺) akan terus berkurang seiring berlangsungnya reaksi, sehingga laju reaksi seharusnya melambat, bukan malah meningkat akibat H⁺.\nOleh karena itu, Pernyataan IV adalah SALAH.\n\nKesimpulan:\nPernyataan yang benar-benar menjelaskan penyebab peningkatan laju di pertengahan reaksi pada autokatalisis ini hanyalah Pernyataan I.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── BENAR, \nPernyataan I benar karena pembentukan ion Mn²⁺ sebagai produk reaksi yang bertindak sebagai autokatalis adalah penyebab utama meningkatnya laju reaksi di pertengahan reaksi pada Percobaan I.\n\n• Opsi B ── SALAH, \nPernyataan II salah karena stimulus tidak memberikan data atau indikasi adanya kenaikan suhu pada Percobaan I, dan keberadaan Percobaan III sebagai uji isolasi variabel suhu menunjukkan bahwa suhu pada Percobaan I dijaga konstan sebagai kontrol.\n\n• Opsi C ── SALAH, \nPernyataan II salah, sehingga penggabungan (I) dan (II) tidak tepat. Penyebab tunggal yang didukung stimulus untuk fenomena autokatalisis ini adalah Pernyataan I saja.\n\n• Opsi D ── SALAH, \nBaik Pernyataan II maupun III salah; Pernyataan II tidak didukung data stimulus dan Pernyataan III salah karena gas CO₂ tidak meningkatkan tekanan pada sistem fase larutan (aq).\n\n• Opsi E ── SALAH, \nKedua pernyataan III dan IV salah secara teori kimia. Gas CO₂ tidak mempengaruhi tekanan larutan fase cair, dan ion H⁺ adalah reaktan yang konsentrasinya terus menurun, bukan katalis yang baru aktif di tengah reaksi.",
    supportingMaterial: "Reaksi autokatalisis adalah reaksi kimia di mana salah satu produk yang dihasilkan bertindak sebagai katalis untuk reaksi itu sendiri. Pada reaksi KMnO₄ dengan H₂C₂O₄, ion Mn²⁺ yang diproduksi bertindak sebagai autokatalis utama yang mempercepat reaksi secara drastis setelah terbentuk."
  },
  {
    id: 4,
    text: "Reaksi KMnO₄ dengan Asam Oksalat: Fenomena Autokatalis\nSeorang peneliti mencampurkan larutan kalium permanganat (KMnO₄) yang berwarna ungu pekat dengan larutan asam oksalat (H₂C₂O₄) dalam suasana asam sulfat (H₂SO₄) encer. Reaksi yang terjadi adalah reaksi redoks, dengan persamaan setara:\n2KMnO₄(aq) + 5H₂C₂O₄(aq) + 3H₂SO₄(aq) → 2MnSO₄(aq) + K₂SO₄(aq) + 10CO₂(g) + 8H₂O(l)\nPada reaksi ini, Mn dalam KMnO₄ tereduksi dari bilangan oksidasi +7 menjadi +2 (menghasilkan ion Mn²⁺, tidak berwarna), sedangkan karbon dalam asam oksalat teroksidasi menjadi CO₂. Warna ungu larutan berasal dari ion MnO₄⁻ ketika ion ini habis bereaksi, warna ungu akan memudar.\nPengamatan: Reaksi berlangsung pada suhu 25°C. Peneliti mengamati bahwa warna ungu memudar sangat lambat pada menit-menit pertama. Kemudian, tanpa penambahan zat apapun dari luar, laju pemudaran tiba-tiba meningkat pesat di pertengahan reaksi. Menjelang akhir, saat reaktan hampir habis, laju kembali melambat. Pola laju yang unik ini (lambat → cepat → melambat lagi) merupakan ciri khas reaksi autokatalis, yaitu reaksi yang produknya sendiri berperan mempercepat reaksi lebih lanjut. Pada reaksi ini, ion Mn²⁺ yang terbentuk sebagai produk berperan sebagai katalis, sehingga semakin banyak Mn²⁺ terbentuk, semakin cepat reaksi berlangsung hingga reaktan habis dan laju menurun kembali.\n\n| Percobaan | Kondisi | Modifikasi dibanding Percobaan I | Waktu hingga bening | Pola laju yang diamati |\n| :--- | :--- | :--- | :--- | :--- |\n| I (Kontrol) | KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M; suhu 25°C | Tidak ada, dijadikan acuan (pembanding) untuk semua percobaan lainnya. | ±10 menit | Lambat di awal → meningkat pesat di tengah → melambat kembali mendekati akhir (pola autokatalis alami) |\n| II | Sama dengan Percobaan I, ditambah MnSO₄ 0,01 M sejak awal | MnSO₄ terurai menghasilkan ion Mn²⁺ dalam larutan. Penambahan ini bertujuan menguji apakah Mn²⁺ yang tersedia sejak awal (sebelum reaksi dimulai) dapat langsung mempercepat reaksi tanpa menunggu terbentuk dari reaksi. | ±4 menit (tercepat) | Cepat sejak menit pertama → terus meningkat → melambat di akhir (tidak ada fase lambat di awal) |\n| III | KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M; suhu 40°C | Suhu dinaikkan 15°C dari Percobaan I. Konsentrasi dan zat yang digunakan sama persis. Bertujuan menguji pengaruh suhu terhadap laju reaksi secara terisolasi. | ±6 menit | Lebih cepat dari Percobaan I sejak awal secara merata; pola autokatalis tetap ada namun berlangsung lebih singkat |\n| IV | KMnO₄ 0,1 M + H₂C₂O₄ 0,2 M; suhu 25°C | Konsentrasi H₂C₂O₄ digandakan; KMnO₄ dan suhu tetap sama. Bertujuan menguji pengaruh konsentrasi reaktan terhadap laju reaksi. | ±7 menit | Sedikit lebih cepat dari Percobaan I di fase awal; pola autokatalis (lambat → cepat → lambat) tetap teramati |\n\nPerhatikan pernyataan-pernyataan berikut yang berkaitan dengan hasil keempat percobaan pada Tabel 2!\nI. Percobaan II berlangsung lebih cepat sejak menit pertama dibanding Percobaan I karena ion Mn²⁺ dari MnSO₄ sudah tersedia sebagai katalis sebelum reaksi dimulai, sehingga fase lambat di awal yang terjadi pada Percobaan I tidak muncul pada Percobaan II.\nII. Percobaan III berlangsung lebih cepat dibanding Percobaan I karena suhu yang lebih tinggi (40°C) meningkatkan energi kinetik partikel, sehingga lebih banyak tumbukan yang memiliki energi cukup untuk melampaui energi aktivasi.\nIII. Percobaan IV berlangsung lebih lambat dibanding Percobaan I karena konsentrasi H₂C₂O₄ yang lebih tinggi membuat larutan lebih kental (viskositas meningkat), sehingga pergerakan partikel terhambat dan frekuensi tumbukan berkurang.\nIV. Pola laju pada Percobaan I yang mula-mula lambat lalu meningkat kemudian melambat kembali menunjukkan bahwa konsentrasi reaktan bukan satu-satunya faktor yang menentukan laju reaksi; konsentrasi produk yang bertindak sebagai katalis (Mn²⁺) juga berpengaruh besar terhadap laju.\n\nPernyataan yang BENAR adalah ....",
    options: [
      {
        key: "A",
        text: "(I) dan (II) saja"
      },
      {
        key: "B",
        text: "(I), (II), dan (III)"
      },
      {
        key: "C",
        text: "(I), (II), dan (IV)"
      },
      {
        key: "D",
        text: "(II), (III), dan (IV)"
      },
      {
        key: "E",
        text: "Semua pernyataan benar"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n1. Reaksi KMnO₄ (ungu) dengan H₂C₂O₄ (asam oksalat) dalam H₂SO₄ encer pada suhu 25°C berjalan dengan pola autokatalis (lambat -> cepat -> melambat kembali). Ion Mn²⁺ bertindak sebagai autokatalis.\n• Hasil keempat percobaan:\n   - Percobaan I (Kontrol): KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M pada 25°C. Waktu bening ±10 menit. Pola autokatalis alami (lambat di awal -> cepat di tengah -> lambat di akhir).\n   - Percobaan II: Ditambah MnSO₄ 0,01 M sejak awal (ion Mn²⁺ sudah ada). Waktu bening ±4 menit (tercepat). Pola: cepat sejak awal, tidak ada fase lambat.\n   - Percobaan III: Suhu dinaikkan ke 40°C. Waktu bening ±6 menit. Pola: lebih cepat dari Percobaan I secara merata sejak awal.\n   - Percobaan IV: Konsentrasi H₂C₂O₄ 0,2 M (digandakan). Waktu bening ±7 menit. Pola: sedikit lebih cepat dari Percobaan I di awal, pola autokatalis tetap ada.\n\n\n➤ DITANYA\nPernyataan manakah yang benar di antara I, II, III, dan IV terkait hasil percobaan?\n\n\n➤ DIJAWAB\n\nLangkah 1: Analisis Pernyataan I (Uji Penambahan Katalis Mn²⁺ Sejak Awal)\n- Pada Percobaan II, MnSO₄ 0,01 M ditambahkan dari awal reaksi. MnSO₄ terurai sempurna menghasilkan ion Mn²⁺.\n- Karena ion Mn²⁺ yang berfungsi sebagai katalis sudah tersedia melimpah sejak menit pertama, energi aktivasi (Ea) diturunkan sejak awal, sehingga reaksi berlangsung sangat cepat tanpa melewati fase lambat (fase pembentukan Mn²⁺ alami). Waktu reaksi terpangkas dari ±10 menit menjadi ±4 menit.\n- Sehingga, Pernyataan I adalah BENAR.\n\nLangkah 2: Analisis Pernyataan II (Uji Pengaruh Suhu)\n- Pada Percobaan III, suhu sistem dinaikkan menjadi 40°C (naik 15°C dibanding Percobaan I).\n- Berdasarkan teori kinetika dan teori tumbukan, peningkatan suhu akan meningkatkan energi kinetik rata-rata partikel reaktan. Partikel-partikel bergerak lebih cepat dan tumbukan terjadi lebih sering serta lebih energetik.\n- Akibatnya, fraksi partikel yang memiliki energi cukup untuk melampaui energi aktivasi (Ea) meningkat secara signifikan, meningkatkan frekuensi tumbukan efektif. Waktu reaksi lebih singkat (±6 menit dibanding ±10 menit).\n- Sehingga, Pernyataan II adalah BENAR.\n\nLangkah 3: Analisis Pernyataan III (Uji Pengaruh Konsentrasi Reaktan H₂C₂O₄)\n- Pada Percobaan IV, konsentrasi H₂C₂O₄ dinaikkan dari 0,1 M menjadi 0,2 M.\n- Secara teoretis, peningkatan konsentrasi reaktan meningkatkan kerapatan partikel per satuan volume, yang meningkatkan peluang terjadinya tumbukan antarpartikel reaktan sehingga laju reaksi meningkat (waktu reaksi lebih cepat, yaitu ±7 menit dibanding ±10 menit pada Percobaan I).\n- Klaim bahwa Percobaan IV berlangsung lebih lambat karena viskositas meningkat dan menghambat pergerakan partikel adalah salah. Peningkatan konsentrasi reaktan encer (dari 0,1 M ke 0,2 M) tidak menyebabkan peningkatan viskositas yang dapat menurunkan laju reaksi, melainkan justru mempercepat reaksi.\n- Sehingga, Pernyataan III adalah SALAH.\n\nLangkah 4: Analisis Pernyataan IV (Analisis Hubungan Laju terhadap Konsentrasi Produk & Reaktan)\n- Pada Percobaan I (kontrol), laju reaksi tidak melambat secara monoton meskipun konsentrasi reaktan terus berkurang seiring waktu. Sebaliknya, laju reaksi lambat di awal, meningkat tajam di tengah, dan baru melambat di akhir.\n- Hal ini membuktikan bahwa laju reaksi tidak hanya dipengaruhi oleh berkurangnya konsentrasi reaktan, melainkan juga dipengaruhi sangat kuat oleh peningkatan konsentrasi produk (ion Mn²⁺) yang bertindak sebagai autokatalis. Begitu Mn²⁺ terbentuk, ia mempercepat jalannya reaksi berikutnya.\n- Sehingga, Pernyataan IV adalah BENAR.\n\nKesimpulan:\nPernyataan yang BENAR adalah I, II, dan IV (Opsi C).\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n\n- Opsi A: SALAH\nSebab opsi ini hanya mencakup pernyataan I dan II, padahal pernyataan IV juga terbukti benar berdasarkan data dan teori autokatalis.\n\n- • Opsi B ── SALAH, \nSebab opsi ini memasukkan pernyataan III. Pernyataan III salah secara teori karena peningkatan konsentrasi reaktan H₂C₂O₄ (dari 0,1 M menjadi 0,2 M) seharusnya dan terbukti mempercepat laju reaksi (±7 menit, lebih cepat dari kontrol yang ±10 menit), bukan memperlambatnya karena alasan viskositas.\n\n- Opsi C: BENAR\nSebab pernyataan I, II, dan IV semuanya benar secara konsep kimia dan sesuai dengan data hasil percobaan pada Tabel 2.\n\n- • Opsi D ── SALAH, \nSebab opsi ini memasukkan pernyataan III yang salah secara teori, serta tidak memasukkan pernyataan I yang jelas-jelas benar.\n\n- • Opsi E ── SALAH, \nSebab tidak semua pernyataan benar; pernyataan III adalah salah secara konsep teoritis laju reaksi.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh faktor konsentrasi, suhu, luas permukaan, dan katalis. Pada autokatalisis, produk reaksi bertindak sebagai katalis sehingga laju meningkat seiring terbentuknya produk tersebut. Peningkatan suhu meningkatkan energi kinetik partikel sehingga memperbesar fraksi tumbukan efektif."
  },
  {
    id: 5,
    text: "Seorang siswa melakukan percobaan untuk menentukan laju reaksi dengan mereaksikan batu pualam dalam wujud bongkahan serta serbuk (massa 3.5 gram) dengan pereaksi larutan HCl dalam konsentrasi 1 M serta 2 M.\nPerhatikan gambar beberapa jenis reaksi berikut:\n\n![Gambar Reaksi](https://imgix3.ruangguru.com/assets/ruang_belajar/questions/q_raytyd3716.PNG)\n\nPernyataan X : laju reaksi akan semakin cepat dengan meningkatnya luas permukaan bidang sentuh dan meningkatnya suhu.\nPernyataan Y : laju reaksi akan semakin lambat dengan meningkatnya luas permukaan bidang sentuh dan meningkatnya suhu.\nPernyataan Z : laju reaksi akan semakin lambat dengan meningkatnya konsentrasi dan meningkatnya suhu.\n\nAlasan :\nSebab 1 : luas permukaan semakin besar maka akan semakin memperbesar peluang terjadinya tumbukan antar partikel.\nSebab 2 : suhu semakin besar maka akan memperbesar energi kinetik partikel sehingga semakin memperbesar kemungkinan partikel untuk bertumbukan.\nSebab 3 : luas permukaan semakin besar menyebabkan kemungkinan partikel bertumbukan semakin lambat sehingga laju reaksi semakin lambat.\n\nBerikut hubungan antara pernyataan dengan alasan yang tepat adalah...",
    options: [
      {
        key: "A",
        text: "pernyataan X dengan sebab 1"
      },
      {
        key: "B",
        text: "pernyataan Y dengan sebab 2"
      },
      {
        key: "C",
        text: "pernyataan X dengan sebab 3"
      },
      {
        key: "D",
        text: "pernyataan Y dengan sebab 3"
      },
      {
        key: "E",
        text: "pernyataan Y dengan sebab 1"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n1. Percobaan mereaksikan batu pualam (CaCO₃, massa 3,5 gram) dengan pereaksi larutan HCl.\n• Variabel percobaan:\n- Wujud pualam: Bongkahan (simbol persegi) dan Serbuk (simbol lingkaran atau bulatan).\n- Konsentrasi HCl: 1 M dan 2 M.\n- Suhu reaksi: 28°C dan 38°C.\n• Gelas Kimia pada Gambar:\n- Gelas (1): HCl 2M, suhu 28°C, pualam bongkahan\n- Gelas (2): HCl 2M, suhu 38°C, pualam serbuk\n- Gelas (3): HCl 1M, suhu 38°C, pualam bongkahan\n- Gelas (4): HCl 1M, suhu 38°C, pualam serbuk\n- Gelas (5): HCl 1M, suhu 28°C, pualam serbuk\n• Pernyataan yang diberikan:\n- Pernyataan X: laju reaksi akan semakin cepat dengan meningkatnya luas permukaan bidang sentuh dan meningkatnya suhu.\n- Pernyataan Y: laju reaksi akan semakin lambat dengan meningkatnya luas permukaan bidang sentuh dan meningkatnya suhu.\n- Pernyataan Z: laju reaksi akan semakin lambat dengan meningkatnya konsentrasi dan meningkatnya suhu.\n• Alasan (Sebab) yang diberikan:\n- Sebab 1: luas permukaan semakin besar maka akan semakin memperbesar peluang terjadinya tumbukan antar partikel.\n- Sebab 2: suhu semakin besar maka akan memperbesar energi kinetik partikel sehingga semakin memperbesar kemungkinan partikel untuk bertumbukan.\n- Sebab 3: luas permukaan semakin besar menyebabkan kemungkinan partikel bertumbukan semakin lambat sehingga laju reaksi semakin lambat.\n\n\n➤ DITANYA\nHubungan antara pernyataan dengan alasan yang tepat.\n\n\n➤ DIJAWAB\nLangkah 1: Analisis Validitas Pernyataan Berdasarkan Teori Laju Reaksi\n- Pernyataan X (BENAR): Meningkatnya luas permukaan bidang sentuh (misalnya dari bentuk bongkahan menjadi serbuk) dan meningkatnya suhu terbukti secara teoritis dan eksperimental mempercepat laju reaksi kimia.\n- Pernyataan Y (SALAH): Menyatakan laju reaksi melambat saat luas permukaan dan suhu meningkat, yang bertentangan dengan hukum kinetika kimia.\n- Pernyataan Z (SALAH): Menyatakan laju reaksi melambat saat konsentrasi dan suhu meningkat, padahal peningkatan kedua faktor ini seharusnya mempercepat laju reaksi.\n\nLangkah 2: Analisis Validitas Alasan (Sebab) Berdasarkan Teori Tumbukan\n- Sebab 1 (BENAR): Luas permukaan sentuh yang lebih besar (misalnya pada bentuk serbuk) menyediakan lebih banyak area kontak antar-reaktan. Hal ini memperbesar peluang terjadinya tumbukan antar-partikel reaktan per satuan waktu, sehingga frekuensi tumbukan efektif meningkat dan laju reaksi bertambah cepat.\n- Sebab 2 (BENAR): Suhu yang lebih tinggi meningkatkan energi kinetik rata-rata partikel reaktan, sehingga partikel bergerak lebih cepat dan lebih energetik. Ini memperbesar kemungkinan terjadinya tumbukan efektif (tumbukan berenergi cukup untuk melampaui energi aktivasi). Namun, Sebab 2 tidak dipasangkan dengan Pernyataan X pada opsi manapun yang tersedia.\n- Sebab 3 (SALAH): Menyatakan luas permukaan yang besar menyebabkan kemungkinan partikel bertumbukan semakin lambat dan menurunkan laju reaksi, yang bertentangan dengan prinsip teori tumbukan.\n\nLangkah 3: Menentukan Hubungan Pasangan yang Tepat\n- Pasangan yang valid secara ilmiah haruslah menghubungkan Pernyataan yang benar dengan Alasan (Sebab) yang benar dan saling menjelaskan secara relevan.\n- Pernyataan yang benar: Pernyataan X (mencakup dua faktor: luas permukaan dan suhu).\n- Di antara opsi yang tersedia, Sebab 1 menjelaskan salah satu faktor dalam Pernyataan X, yaitu luas permukaan bidang sentuh, secara benar dan relevan. Sebab 2 yang sebenarnya menjelaskan faktor suhu juga bernilai benar, namun tidak tersedia sebagai pasangan untuk Pernyataan X pada opsi manapun.\n- Dengan demikian, meskipun Sebab 1 hanya menjelaskan sebagian dari Pernyataan X, pasangan ini tetap merupakan hubungan yang paling tepat dan paling didukung secara ilmiah di antara seluruh opsi yang tersedia, dibandingkan opsi-opsi lain yang memasangkan sebab apa pun dengan pernyataan yang sudah salah secara faktual (Y).\n\nKesimpulan:\nHubungan yang paling tepat adalah Pernyataan X dengan Sebab 1 (Opsi A).\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── BENAR, \nPernyataan X bernilai benar karena peningkatan luas permukaan dan suhu memang mempercepat laju reaksi. Sebab 1 juga bernilai benar karena luas permukaan yang besar memperbesar peluang terjadinya tumbukan antarpartikel, sehingga secara relevan menjelaskan salah satu faktor dalam Pernyataan X. Meskipun Sebab 1 tidak mencakup faktor suhu yang juga disebut dalam Pernyataan X, di antara seluruh opsi yang tersedia, pasangan X dengan Sebab 1 adalah yang paling konsisten dan paling didukung secara ilmiah.\n\n• Opsi B ── SALAH, \nPernyataan Y salah karena mengklaim peningkatan luas permukaan dan suhu memperlambat reaksi. Meskipun Sebab 2 bernilai benar mengenai peningkatan energi kinetik partikel akibat kenaikan suhu, memasangkannya dengan pernyataan yang salah (Y) menjadikan opsi ini salah. Secara teori, peningkatan suhu dan luas permukaan seharusnya mempercepat laju reaksi.\n\n• Opsi C ── SALAH, \nPernyataan X bernilai benar, namun Sebab 3 salah secara konsep teori tumbukan karena menyatakan bahwa luas permukaan yang lebih besar menghambat tumbukan partikel. Seharusnya luas permukaan yang lebih besar memperbesar peluang terjadinya tumbukan antarpartikel.\n\n• Opsi D ── SALAH, \nBaik Pernyataan Y maupun Sebab 3 keduanya salah secara konsep teori laju reaksi dan teori tumbukan. Peningkatan luas permukaan mempercepat laju reaksi dan memperbesar peluang tumbukan.\n\n• Opsi E ── SALAH, \nPernyataan Y bernilai salah (mengklaim laju reaksi melambat seiring kenaikan luas permukaan dan suhu). Meskipun Sebab 1 bernilai benar secara ilmiah, memadukannya dengan pernyataan yang salah menjadikan opsi ini tidak tepat. Seharusnya pernyataan yang dipasangkan dengan sebab 1 adalah pernyataan X.",
    supportingMaterial: "Faktor-faktor yang mempengaruhi laju reaksi meliputi luas permukaan sentuh, konsentrasi, suhu, dan katalis. Luas permukaan sentuh yang lebih besar meningkatkan peluang tumbukan antarpartikel reaktan. Kenaikan suhu meningkatkan energi kinetik rata-rata partikel reaktan sehingga memperbanyak tumbukan efektif."
  },
  {
    id: 6,
    text: "Fenomena Kebakaran Hutan dan Laju Reaksi Pembakaran\nData BNPB menunjukkan bahwa kebakaran hutan dan lahan (karhutla) di Indonesia cenderung meningkat tajam pada musim kemarau. Salah satu faktor utama yang dikaji secara ilmiah adalah bagaimana kondisi musim kemarau memengaruhi laju reaksi pembakaran bahan organik (kayu, daun kering, dan serasah hutan). Reaksi pembakaran bahan organik dapat direpresentasikan sebagai:\nC₆H₁₂O₆(s) + 6O₂(g) → 6CO₂(g) + 6H₂O(g) + Energi Panas\nEmpat siswa menganalisis mengapa laju reaksi pembakaran meningkat drastis pada musim kemarau dibandingkan musim hujan:\nSiswa 1: Pada musim kemarau, kadar air dalam bahan bakar organik berkurang drastis sehingga konsentrasi bahan yang mudah terbakar (bahan organik kering) per satuan volume meningkat. Hal ini menyebabkan peluang tumbukan antara molekul bahan bakar dengan O₂ semakin besar.\nSiswa 2: Energi aktivasi reaksi pembakaran pada musim kemarau lebih kecil dibandingkan musim hujan karena kelembaban udara yang rendah mengubah sifat kimiawi bahan bakar secara permanen.\nSiswa 3: Pada musim kemarau, bahan bakar organik mengering sehingga luas permukaan yang terpapar udara menjadi lebih besar. Daun dan ranting kering yang rapuh mudah hancur, meningkatkan luas permukaan kontak dengan O₂.\nSiswa 4: Suhu udara yang lebih tinggi pada musim kemarau menyebabkan energi kinetik rata-rata partikel bahan bakar dan O₂ meningkat, sehingga frekuensi dan efektivitas tumbukan antarmolekul meningkat dan lebih banyak yang melampaui energi aktivasi.\nDari keempat analisis siswa tersebut, analisis yang dapat diterima secara ilmiah dan paling relevan dengan konsep laju reaksi adalah ....",
    options: [
      {
        key: "A",
        text: "Siswa 1 dan 2"
      },
      {
        key: "B",
        text: "Siswa 1 dan 4"
      },
      {
        key: "C",
        text: "Siswa 2 dan 3"
      },
      {
        key: "D",
        text: "Siswa 2 dan 4"
      },
      {
        key: "E",
        text: "Siswa 3 dan 4"
      }
    ],
    correctAnswer: "E",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n1. Fenomena: Kebakaran hutan dan lahan (karhutla) meningkat tajam pada musim kemarau dibandingkan musim hujan.\n• Reaksi pembakaran bahan organik (sistem heterogen padat dan gas):\nC₆H₁₂O₆(s) + 6O₂(g) → 6CO₂(g) + 6H₂O(g) + Energi Panas\n• Empat analisis siswa mengenai penyebab meningkatnya laju reaksi pembakaran pada musim kemarau.\n\n\n➤ DITANYA\nAnalisis siswa mana yang dapat diterima secara ilmiah dan paling relevan dengan konsep laju reaksi (kinetika kimia)?\n\n\n➤ DIJAWAB\n\n- Siswa 1 (SALAH): Klaim bahwa kadar air rendah \"meningkatkan massa jenis atau konsentrasi bahan bakar organik kering per volume\" tidak tepat secara kaidah kinetika kimia. Reaksi ini bersifat heterogen (pereaksi padat dan gas), dan dalam sistem heterogen, **zat padat tidak memiliki suku konsentrasi dalam hukum laju reaksi**, konsentrasi hanya bermakna untuk zat yang tersebar merata dalam suatu volume (larutan atau gas), bukan untuk padatan tunggal seperti kayu atau serasah. Yang sebenarnya berubah saat kadar air turun bukan konsentrasi maupun massa jenis bahan bakar (selulosa tetap selulosa), melainkan berkurangnya lapisan air yang sebelumnya menghalangi kontak langsung antara O₂ dan permukaan bahan serta menyerap kalor untuk penguapan. Istilah \"konsentrasi\" pada Siswa 1 adalah penerapan konsep yang keliru terhadap fase padat.\n\n- Siswa 2 (SALAH): Energi aktivasi (Ea) merupakan besaran intrinsik yang ditentukan oleh mekanisme reaksi (energi ikatan yang diputus dan dibentuk pada jalur reaksi tersebut), bukan oleh kondisi lingkungan seperti kelembapan udara. Ea suatu reaksi hanya dapat diturunkan melalui penambahan katalis, yang menyediakan jalur reaksi alternatif dengan Ea lebih rendah, bukan oleh perubahan musim.\n\n- Siswa 3 (BENAR): Bahan bakar organik kering bersifat rapuh sehingga mudah hancur menjadi serpihan atau partikel berukuran kecil. Fragmentasi ini meningkatkan luas permukaan total bahan bakar yang kontak dengan O₂ secara signifikan dibandingkan kayu gelondongan basah yang utuh. Berdasarkan teori tumbukan, semakin luas permukaan kontak antara pereaksi padat dan pereaksi gas, semakin besar frekuensi tumbukan efektif per satuan waktu, sehingga laju reaksi meningkat. Ini merupakan faktor luas permukaan yang sah secara konsep kinetika reaksi heterogen.\n\n- Siswa 4 (BENAR): Suhu udara yang lebih tinggi pada musim kemarau meningkatkan energi kinetik rata-rata partikel bahan bakar dan O₂. Berdasarkan distribusi Maxwell–Boltzmann, kenaikan suhu menggeser distribusi energi kinetik partikel ke arah yang lebih tinggi, sehingga fraksi partikel yang memiliki energi sama atau melebihi Ea bertambah. Akibatnya, frekuensi tumbukan efektif meningkat dan laju reaksi menjadi lebih cepat.\n\nKesimpulan:\nAnalisis yang dapat diterima secara ilmiah dan paling relevan dengan konsep laju reaksi adalah Siswa 3 dan Siswa 4, yaitu Opsi E.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n\n- Opsi A (Siswa 1 dan 2) adalah SALAH. Kedua alasan tidak tepat: Siswa 1 keliru menerapkan konsep konsentrasi pada zat padat (seharusnya dijelaskan melalui faktor luas permukaan atau aksesibilitas O₂, bukan konsentrasi); Siswa 2 keliru karena Ea adalah besaran intrinsik reaksi yang tidak dapat diturunkan oleh perubahan kelembapan tanpa katalis.\n\n- Opsi B (Siswa 1 dan 4) adalah SALAH. Siswa 4 benar, tetapi Siswa 1 tidak dapat diterima karena alasannya menerapkan konsep konsentrasi pada pereaksi padat, seharusnya fenomena berkurangnya kadar air dijelaskan sebagai peningkatan aksesibilitas atau kontak O₂ terhadap permukaan bahan bakar (bagian dari faktor luas permukaan), bukan sebagai kenaikan konsentrasi.\n\n- Opsi C (Siswa 2 dan 3) adalah SALAH. Siswa 3 benar, tetapi Siswa 2 tidak dapat diterima dengan alasan yang sama seperti di atas: Ea tidak berubah karena kelembapan, jalur penurunan Ea yang sah hanya melalui katalis.\n\n- Opsi D (Siswa 2 dan 4) adalah SALAH. Siswa 4 benar, tetapi Siswa 2 keliru karena menyamakan efek lingkungan (kelembapan) dengan efek katalitik terhadap Ea, padahal keduanya adalah mekanisme yang berbeda secara fundamental.\n\n- Opsi E (Siswa 3 dan 4) adalah BENAR. Kedua alasan konsisten dengan kaidah kinetika kimia untuk sistem heterogen padat dan gas: Siswa 3 menjelaskan faktor luas permukaan (fragmentasi bahan kering memperbesar bidang kontak dengan O₂) dan Siswa 4 menjelaskan faktor suhu (kenaikan energi kinetik partikel memperbesar fraksi tumbukan efektif yang melampaui Ea). Keduanya merupakan faktor-faktor laju reaksi yang sahih dan relevan secara konsep, tanpa menyalahi kaidah penerapan konsentrasi pada padatan.",
    supportingMaterial: "Laju reaksi meningkat seiring naiknya konsentrasi reaktan dan suhu, di mana suhu yang lebih tinggi meningkatkan energi kinetik partikel agar lebih mudah melampaui energi aktivasi (Ea). Energi aktivasi adalah sifat spesifik zat dan katalis, sehingga tidak berubah hanya karena perubahan suhu atau kondisi lingkungan."
  },
  {
    id: 7,
    text: "Seorang siswa melakukan percobaan reaksi antara logam seng (Zn) dengan larutan asam klorida (HCl) untuk mempelajari pengaruh konsentrasi terhadap laju reaksi. Reaksi yang terjadi:\nZn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)\nPercobaan dilakukan pada suhu tetap 25°C dengan massa Zn yang sama (0,5 gram serbuk), namun konsentrasi HCl divariasikan. Data yang diperoleh adalah sebagai berikut:\n\n| No. | Konsentrasi HCl (M) | Volume H₂ yang dihasilkan (mL) | Waktu (detik) |\n|:---:|:---:|:---:|:---:|\n| 1 | 1 M | 28 | 40 |\n| 2 | 2 M | 28 | 20 |\n| 3 | 3 M | 28 | 10 |\n\nSeorang siswa menyimpulkan: \"Ketika konsentrasi HCl dinaikkan dua kali lipat, laju reaksi meningkat dua kali lipat, sehingga reaksi ini pasti berorde satu terhadap HCl.\" Berdasarkan analisis data di atas, evaluasi pernyataan siswa tersebut yang paling tepat adalah ....",
    options: [
      {
        key: "A",
        text: "Pernyataan siswa benar, karena dari percobaan 1 ke 2, konsentrasi naik 2× dan waktu turun 2×, yang menunjukkan orde reaksi satu terhadap HCl."
      },
      {
        key: "B",
        text: "Pernyataan siswa salah, karena data menunjukkan hubungan antara konsentrasi HCl dan waktu reaksi bersifat berbanding lurus, bukan berbanding terbalik."
      },
      {
        key: "C",
        text: "Pernyataan siswa benar, tetapi kesimpulan orde reaksi tidak dapat ditentukan hanya dari tiga data tanpa menggunakan metode laju awal yang formal."
      },
      {
        key: "D",
        text: "Pernyataan siswa salah, karena data hanya menunjukkan kecepatan pembentukan H₂ total, bukan laju reaksi sesaat yang dibutuhkan untuk menentukan orde reaksi."
      },
      {
        key: "E",
        text: "Pernyataan siswa salah, karena untuk menentukan orde reaksi perlu memvariasikan konsentrasi Zn, bukan konsentrasi HCl."
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n1. Reaksi: Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)\n• Percobaan dilakukan pada suhu tetap 25°C dengan massa Zn yang sama (0,5 gram serbuk), konsentrasi HCl divariasikan.\n• Data eksperimen (volume H₂ yang dihasilkan sama pada ketiga percobaan, yaitu 28 mL):\n- Percobaan 1: [HCl] = 1 M, t = 40 detik\n- Percobaan 2: [HCl] = 2 M, t = 20 detik\n- Percobaan 3: [HCl] = 3 M, t = 10 detik\n• Kesimpulan siswa: \"Ketika konsentrasi HCl dinaikkan dua kali lipat, laju reaksi meningkat dua kali lipat, sehingga reaksi ini pasti berorde satu terhadap HCl.\"\n\n\n➤ DITANYA\nEvaluasi manakah pernyataan yang paling tepat mengenai kesimpulan siswa tersebut.\n\n\n➤ DIJAWAB\nKarena laju reaksi berbanding terbalik dengan waktu (v ∝ (1)(t)⁻¹), maka nilai laju relatif pada tiap percobaan adalah:\n- v₁ ∝ 1 x (40)⁻¹ = 0,025\n- v₂ ∝ 1 x (20)⁻¹ = 0,050\n- v₃ ∝ 1 x (10)⁻¹ = 0,100\n\nUntuk menguji klaim siswa secara sahih, seluruh pasangan data harus dicek konsistensinya menggunakan v ∝ [HCl]ⁿ, bukan hanya satu pasangan data:\n\nPasangan Data 1 ke 2: [HCl] naik 2x, v naik 2x, Persamaan 2ⁿ = 2, Orde n = 1\nPasangan Data 1 ke 3: [HCl] naik 3x, v naik 4x, Persamaan 3ⁿ = 4, Orde n = 1,26\nPasangan Data 2 ke 3: [HCl] naik 1,5x, v naik 2x, Persamaan 1,5ⁿ = 2, Orde n = 1,71\n\nKetiga pasangan data menghasilkan nilai orde reaksi yang tidak konsisten (1; 1,26; 1,71). Hal ini terjadi karena siswa hanya membandingkan Percobaan 1 dan 2 (yang kebetulan menghasilkan n = 1 secara aritmetika), lalu menggeneralisasi kesimpulan tersebut ke seluruh data tanpa mengecek pasangan lain. Ketidakkonsistenan ini menunjukkan bahwa penentuan orde reaksi dari tiga data waktu semacam ini tidak dapat dilakukan hanya dengan membandingkan satu pasang data secara sepintas, dibutuhkan metode laju awal yang formal (misalnya regresi log v terhadap log [HCl] menggunakan seluruh titik data) untuk menentukan orde reaksi secara sahih.\n\nKesimpulan:\nPernyataan siswa tidak sepenuhnya salah secara aritmetika untuk satu pasangan data, tetapi generalisasi \"pasti berorde satu\" tidak dapat ditegakkan tanpa metode laju awal formal. Jawaban yang tepat adalah Opsi C.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n- Opsi A (SALAH). Perbandingan Percobaan 1 ke 2 memang menghasilkan n = 1, tetapi siswa keliru menggeneralisasi hasil satu pasangan data tersebut sebagai kesimpulan pasti untuk seluruh reaksi, tanpa mengecek pasangan 1→3 dan 2→3 yang ternyata memberikan nilai orde berbeda.\n- Opsi B (SALAH). Data justru menunjukkan hubungan konsentrasi HCl dan waktu reaksi bersifat berbanding terbalik (konsentrasi naik, waktu turun), bukan berbanding lurus seperti yang diklaim opsi ini, sehingga alasan yang diberikan bertentangan dengan data itu sendiri.\n- Opsi C (BENAR). Pernyataan siswa benar dalam batas satu pasangan data, tetapi kesimpulan orde reaksi tidak dapat ditentukan secara pasti hanya dari tiga data waktu tanpa metode laju awal formal, sesuai dengan inkonsistensi nilai orde (1; 1,26; 1,71) yang ditemukan pada ketiga pasangan data.\n- Opsi D (SALAH sebagai alasan utama). Memang benar bahwa (1)(t)⁻¹ merepresentasikan laju rata-rata, bukan laju sesaat, namun ini bukan sumber utama kekeliruan kesimpulan siswa, masalah inti terletak pada generalisasi dari data yang inkonsisten antarpasangan, bukan semata jenis laju yang diukur.\n- Opsi E (SALAH). Metode eksperimen pada soal sudah tepat karena untuk menentukan orde terhadap HCl memang harus memvariasikan [HCl], bukan konsentrasi Zn, sebab Zn berbentuk padatan yang tidak memiliki suku konsentrasi dalam hukum laju reaksi.",
    supportingMaterial: "Orde reaksi dapat ditentukan dengan melihat hubungan antara laju reaksi (v ∝ (1)(t)⁻¹) dengan perubahan konsentrasi reaktan. Untuk reaksi v = k[A]ⁿ, jika [A] dinaikkan x kali dan laju naik xⁿ kali, maka n adalah orde reaksi."
  },
  {
    id: 8,
    text: "Seorang siswa melakukan percobaan reaksi antara natrium tiosulfat (Na₂S₂O₃) dan asam klorida (HCl) untuk mempelajari faktor-faktor yang memengaruhi laju reaksi.\nNa₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(s)\nPada percobaan tersebut, larutan menjadi keruh akibat terbentuknya endapan sulfur (S). Laju reaksi ditentukan berdasarkan waktu yang diperlukan hingga tanda silang di bawah gelas kimia tidak terlihat. Siswa ingin mengetahui pengaruh konsentrasi HCl terhadap laju reaksi, sedangkan faktor lain dibuat tetap.\nBerdasarkan percobaan tersebut, pasangan variabel bebas, variabel terikat, dan variabel kontrol yang paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Konsentrasi HCl, waktu hilangnya tanda silang, konsentrasi Na₂S₂O₃"
      },
      {
        key: "B",
        text: "Konsentrasi Na₂S₂O₃, jumlah endapan sulfur, konsentrasi HCl"
      },
      {
        key: "C",
        text: "Suhu reaksi, waktu hilangnya tanda silang, konsentrasi HCl"
      },
      {
        key: "D",
        text: "Konsentrasi HCl, volume gas SO₂, suhu reaksi"
      },
      {
        key: "E",
        text: "Volume larutan, jumlah endapan sulfur, konsentrasi HCl"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n1. Reaksi: Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(s)\n• Tujuan: Mengetahui pengaruh konsentrasi HCl terhadap laju reaksi.\n• Cara menentukan laju: Mengukur waktu yang diperlukan hingga tanda silang di bawah gelas tidak terlihat.\n\n\n➤ DITANYA\nPasangan variabel bebas, variabel terikat, dan variabel kontrol yang paling tepat.\n\n\n➤ DIJAWAB\n- Variabel bebas (independen) adalah variabel yang sengaja diubah-ubah oleh peneliti untuk melihat pengaruhnya. Dalam soal ini, siswa ingin mengetahui pengaruh konsentrasi HCl, sehingga variabel bebasnya adalah konsentrasi HCl.\n- Variabel terikat (dependen) adalah variabel yang diukur sebagai akibat dari perubahan variabel bebas. Dalam soal ini, yang diukur untuk menentukan laju reaksi adalah waktu hilangnya tanda silang.\n- Variabel kontrol adalah variabel yang dijaga tetap agar tidak mempengaruhi hasil eksperimen. Karena pengaruh konsentrasi HCl yang ingin diketahui, maka variabel lain seperti konsentrasi Na₂S₂O₃, suhu, dan volume larutan harus dibuat tetap.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n- Opsi A (BENAR). Konsentrasi HCl sebagai variabel bebas, waktu hilangnya tanda silang sebagai variabel terikat, dan konsentrasi Na₂S₂O₃ sebagai salah satu variabel kontrol.\n- Opsi B (SALAH). Konsentrasi Na₂S₂O₃ dijadikan variabel bebas, bukan HCl.\n- Opsi C (SALAH). Suhu reaksi dijadikan variabel bebas, padahal yang ingin diketahui pengaruhnya adalah konsentrasi HCl.\n- Opsi D (SALAH). Variabel terikat yang digunakan adalah volume gas SO₂, bukan waktu hilangnya tanda silang sesuai konteks metode percobaan.\n- Opsi E (SALAH). Volume larutan bukan variabel terikat yang diukur untuk menentukan laju reaksi pada metode ini.",
    supportingMaterial: "Variabel bebas adalah variabel yang diubah-ubah, variabel terikat adalah variabel yang diukur, dan variabel kontrol adalah variabel yang dibuat tetap dalam sebuah eksperimen."
  },
  {
    id: 9,
    text: "Seorang siswa melakukan sebuah percobaan dengan mereaksikan kepingan pita magnesium dengan 100 mL larutan HCl 1 M menurut persamaan berikut ini: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g). Perubahan manakah yang dapat mempengaruhi kecepatan reaksi?\nI. Menaikkan suhu larutan HCl\nII. Mengganti pita magnesium dengan serbuk magnesium\nIII. Mengganti warna wadah reaksi menjadi lebih gelap\nIV. Menambahkan 50 ml HCl 1 M",
    options: [
      {
        key: "A",
        text: "I dan II"
      },
      {
        key: "B",
        text: "I dan III"
      },
      {
        key: "C",
        text: "I dan IV"
      },
      {
        key: "D",
        text: "II dan IV"
      },
      {
        key: "E",
        text: "II dan III"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n1. Reaksi: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)\n• Kondisi awal: Kepingan pita magnesium + 100 mL HCl 1 M.\n\n\n➤ DITANYA\nPerubahan yang dapat mempengaruhi kecepatan (laju) reaksi.\n\n\n➤ DIJAWAB\nBerdasarkan teori tumbukan, laju reaksi dipengaruhi oleh empat faktor utama, yaitu suhu, luas permukaan sentuh, konsentrasi, dan katalis.\nAnalisis terhadap setiap pernyataan dilakukan sebagai berikut.\nI. Menaikkan suhu larutan HCl — benar mempengaruhi laju reaksi. Peningkatan suhu menyebabkan energi kinetik partikel pereaksi meningkat, sehingga frekuensi tumbukan efektif antarpartikel juga meningkat dan laju reaksi menjadi lebih cepat.\nII. Mengganti pita magnesium dengan serbuk magnesium — benar mempengaruhi laju reaksi. Serbuk magnesium memiliki luas permukaan sentuh yang lebih besar dibandingkan pita magnesium pada massa yang sama, sehingga kontak antara partikel Mg dan HCl lebih luas dan laju reaksi meningkat.\nIII. Mengganti warna wadah reaksi menjadi lebih gelap — tidak mempengaruhi laju reaksi, karena reaksi antara Mg dan HCl bukan merupakan reaksi yang dipengaruhi oleh cahaya (bukan reaksi fotokimia), sehingga warna wadah tidak memiliki pengaruh terhadap kecepatan reaksi.\nIV. Menambahkan 50 mL HCl 1 M — tidak mempengaruhi laju reaksi. Penambahan larutan HCl dengan konsentrasi yang sama (1 M) hanya akan menambah volume total larutan, tetapi tidak mengubah konsentrasi molar HCl dalam sistem. Karena laju reaksi bergantung pada konsentrasi (bukan jumlah mol total), maka perubahan ini tidak mempengaruhi laju reaksi.\n\nKesimpulan:\nFaktor yang mempengaruhi laju reaksi adalah I dan II. Jawaban: A.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n- Opsi A (BENAR). I dan II adalah faktor yang tepat: suhu dan luas permukaan.\n- Opsi B (SALAH). III bukan faktor laju reaksi.\n- Opsi C (SALAH). IV bukan faktor laju reaksi (hanya penambahan volume, konsentrasi tetap).\n- Opsi D (SALAH). IV bukan faktor laju reaksi.\n- Opsi E (SALAH). III bukan faktor laju reaksi.",
    supportingMaterial: "Faktor-faktor yang mempengaruhi laju reaksi antara lain suhu, luas permukaan, konsentrasi, dan katalis."
  },
  {
    id: 10,
    text: "Perhatikan persamaan reaksi berikut: X + Y → Z\nSeorang peneliti melakukan percobaan untuk mengkaji pengaruh konsentrasi dan luas permukaan zat X terhadap laju reaksi. Berikut adalah data hasil percobaan yang diperoleh:\n\n| No. | 3 gram zat X | Konsentrasi pelarut Y [M] | Suhu (°C) | Waktu Reaksi (s) |\n|:---:|:---:|:---:|:---:|:---:|\n| 1 | Bongkahan | 0,5 M | 25 | 1,0 |\n| 2 | Bongkahan | 1 M | 25 | 0,5 |\n| 3 | Serbuk | 0,5 M | 25 | 0,5 |\n| 4 | Serbuk | 1 M | 25 | 0,25 |\n\nBerdasarkan data hasil percobaan di atas dapat disimpulkan bahwa ....",
    options: [
      {
        key: "A",
        text: "Kenaikan konsentrasi larutan Y dapat memperlambat laju reaksi."
      },
      {
        key: "B",
        text: "Luas permukaan tidak memengaruhi kecepatan laju reaksi."
      },
      {
        key: "C",
        text: "Kenaikan konsentrasi larutan Y dan peningkatan luas permukaan zat X dapat meningkatkan laju reaksi."
      },
      {
        key: "D",
        text: "Konsentrasi larutan yang tetap dapat menurunkan laju reaksi."
      },
      {
        key: "E",
        text: "Luas permukaan yang tetap dapat menurunkan laju reaksi."
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\nReaksi: X + Y → Z, dengan data hasil percobaan sebagai berikut (suhu dijaga tetap 25°C pada seluruh percobaan):\n\nPercobaan 1: 3 gram zat X bentuk bongkahan, konsentrasi larutan Y 0,5 M, waktu reaksi 1,0 detik.\nPercobaan 2: 3 gram zat X bentuk bongkahan, konsentrasi larutan Y 1 M, waktu reaksi 0,5 detik.\nPercobaan 3: 3 gram zat X bentuk serbuk, konsentrasi larutan Y 0,5 M, waktu reaksi 0,5 detik.\nPercobaan 4: 3 gram zat X bentuk serbuk, konsentrasi larutan Y 1 M, waktu reaksi 0,25 detik.\n\n\n➤ DITANYA\nKesimpulan yang dapat ditarik dari data hasil percobaan tersebut mengenai pengaruh konsentrasi dan luas permukaan terhadap laju reaksi.\n\n\n➤ DIJAWAB\nLaju reaksi berbanding terbalik dengan waktu reaksi; semakin singkat waktu yang diperlukan, semakin besar laju reaksinya.\n\nPengaruh konsentrasi dianalisis dengan membandingkan data yang memiliki bentuk zat X sama, yaitu data 1 dan 2 (bongkahan) serta data 3 dan 4 (serbuk). Pada kedua pasangan tersebut, kenaikan konsentrasi larutan Y dari 0,5 M menjadi 1 M menyebabkan waktu reaksi berkurang menjadi setengahnya (dari 1,0 s menjadi 0,5 s pada data 1-2, dan dari 0,5 s menjadi 0,25 s pada data 3-4). Hal ini menunjukkan bahwa kenaikan konsentrasi mempercepat laju reaksi, karena semakin banyak partikel Y per satuan volume sehingga frekuensi tumbukan dengan partikel X meningkat.\n\nPengaruh luas permukaan dianalisis dengan membandingkan data yang memiliki konsentrasi Y sama, yaitu data 1 dan 3 (0,5 M) serta data 2 dan 4 (1 M). Pada kedua pasangan tersebut, penggantian bentuk zat X dari bongkahan menjadi serbuk menyebabkan waktu reaksi berkurang menjadi setengahnya (dari 1,0 s menjadi 0,5 s pada data 1-3, dan dari 0,5 s menjadi 0,25 s pada data 2-4). Hal ini menunjukkan bahwa perluasan luas permukaan sentuh mempercepat laju reaksi, karena kontak antara zat X dan Y menjadi lebih luas.\n\nKesimpulan:\nKenaikan konsentrasi larutan Y (data 1 ke 2 atau 3 ke 4) dan peningkatan luas permukaan zat X (data 1 ke 3 atau 2 ke 4) keduanya dapat meningkatkan laju reaksi (mempercepat waktu reaksi). Jawaban: C.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n- Opsi A (SALAH). Kenaikan konsentrasi justru mempercepat laju reaksi, bukan memperlambat.\n- Opsi B (SALAH). Luas permukaan memengaruhi laju reaksi; serbuk (lebih luas) mempercepat reaksi dibandingkan bongkahan.\n- Opsi C (BENAR). Kenaikan konsentrasi mempercepat laju reaksi dan peningkatan luas permukaan juga mempercepat laju reaksi.\n- Opsi D (SALAH). Konsentrasi yang tetap tidak memengaruhi perubahan laju reaksi dalam konteks ini, tidak menurunkan laju.\n- Opsi E (SALAH). Luas permukaan yang tetap tidak memengaruhi perubahan laju reaksi dalam konteks ini.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh konsentrasi (semakin besar semakin cepat) dan luas permukaan (semakin besar/halus semakin cepat)."
  },
  {
    id: 11,
    text: "Perhatikan data hasil percobaan reaksi Na₂S₂O₃ dengan HCl berikut!\n\nLarutan Na₂S₂O₃ yang digunakan memiliki konsentrasi stok 0,2 M. Semua percobaan dilakukan pada suhu ruang (25°C) dan volume total campuran Na₂S₂O₃ + akuades dibuat sama (50 mL) dengan penambahan akuades, kemudian ditambahkan 5 mL HCl 1 M.\n\n| No. | Volume Na₂S₂O₃ 0,2 M (mL) | Volume Akuades (mL) | Volume HCl 1 M (mL) | Volume Total (mL) | Waktu Reaksi (s) |\n|:---:|:---:|:---:|:---:|:---:|:---:|\n| 1 | 50 | 0 | 5 | 55 | 12 |\n| 2 | 40 | 10 | 5 | 55 | 18 |\n| 3 | 30 | 20 | 5 | 55 | 27 |\n| 4 | 20 | 30 | 5 | 55 | 41 |\n| 5 | 10 | 40 | 5 | 55 | 65 |\n\nManakah pernyataan paling tepat mengenai hubungan konsentrasi Na₂S₂O₃ dengan laju reaksi?",
    options: [
      {
        key: "A",
        text: "Semakin tinggi volume akuades, semakin tinggi konsentrasi Na₂S₂O₃ sehingga reaksi semakin cepat."
      },
      {
        key: "B",
        text: "Semakin rendah konsentrasi Na₂S₂O₃ akibat pengenceran, semakin lama waktu reaksi karena frekuensi tumbukan antarmolekul berkurang."
      },
      {
        key: "C",
        text: "Waktu reaksi tidak dipengaruhi konsentrasi Na₂S₂O₃ karena volume HCl yang digunakan selalu sama."
      },
      {
        key: "D",
        text: "Percobaan 5 paling lambat karena suhu larutan lebih rendah dari percobaan 1."
      },
      {
        key: "E",
        text: "Penambahan akuades mempercepat reaksi karena volume total campuran menjadi lebih besar."
      }
    ],
    correctAnswer: "B",
    explanation: "DIKETAHUI:\nReaksi Na₂S₂O₃ dengan HCl, dengan konsentrasi stok Na₂S₂O₃ 0,2 M, suhu ruang (25°C) untuk seluruh percobaan, volume total campuran (Na₂S₂O₃ + akuades) dibuat sama 50 mL sebelum ditambahkan 5 mL HCl 1 M, sehingga volume total akhir 55 mL. Data hasil percobaan sebagai berikut:\n• Percobaan 1: volume Na₂S₂O₃ 50 mL, akuades 0 mL, waktu reaksi 12 detik.\n• Percobaan 2: volume Na₂S₂O₃ 40 mL, akuades 10 mL, waktu reaksi 18 detik.\n• Percobaan 3: volume Na₂S₂O₃ 30 mL, akuades 20 mL, waktu reaksi 27 detik.\n• Percobaan 4: volume Na₂S₂O₃ 20 mL, akuades 30 mL, waktu reaksi 41 detik.\n• Percobaan 5: volume Na₂S₂O₃ 10 mL, akuades 40 mL, waktu reaksi 65 detik.\n\n\n➤ DITANYA\nPernyataan yang paling tepat mengenai hubungan konsentrasi Na₂S₂O₃ dengan laju reaksi.\n\n\n➤ DIJAWAB\nPenambahan akuades pada volume total larutan yang tetap menyebabkan konsentrasi Na₂S₂O₃ dalam campuran semakin rendah, karena jumlah mol Na₂S₂O₃ yang sama terlarut dalam volume yang relatif lebih besar (relatif terhadap volume Na₂S₂O₃ murni yang digunakan).\nBerdasarkan data, semakin banyak akuades yang ditambahkan (volume Na₂S₂O₃ semakin kecil), waktu reaksi yang dibutuhkan semakin lama — dari 12 detik pada percobaan 1 (tanpa pengenceran) hingga 65 detik pada percobaan 5 (pengenceran terbesar). Hal ini menunjukkan bahwa penurunan konsentrasi Na₂S₂O₃ memperlambat laju reaksi, karena semakin sedikit partikel Na₂S₂O₃ per satuan volume menyebabkan frekuensi tumbukan antarmolekul dengan HCl berkurang, sehingga laju reaksi menurun.\n\nKesimpulan:\nKonsentrasi Na₂S₂O₃ berbanding lurus dengan laju reaksi; semakin rendah konsentrasi Na₂S₂O₃ akibat pengenceran, semakin lambat laju reaksinya. Jawaban: B.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (SALAH). Pernyataan ini terbalik — semakin tinggi volume akuades justru menurunkan konsentrasi Na₂S₂O₃, sehingga reaksi menjadi lebih lambat, bukan lebih cepat.\n• Opsi B (BENAR). Pengenceran menurunkan konsentrasi Na₂S₂O₃, mengurangi frekuensi tumbukan efektif, sehingga waktu reaksi menjadi lebih lama (laju reaksi melambat).\n• Opsi C (SALAH). Data menunjukkan waktu reaksi berubah signifikan seiring perubahan konsentrasi Na₂S₂O₃, sehingga konsentrasi jelas berpengaruh terhadap laju reaksi.\n• Opsi D (SALAH). Suhu pada seluruh percobaan sama, yaitu 25°C (suhu ruang), sehingga perbedaan waktu reaksi bukan disebabkan oleh perbedaan suhu.\n• Opsi E (SALAH). Penambahan akuades tidak mempercepat reaksi; sebaliknya, penambahan akuades menurunkan konsentrasi Na₂S₂O₃ dan memperlambat laju reaksi.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh konsentrasi. Semakin tinggi konsentrasi pereaktan, semakin tinggi frekuensi tumbukan antarpartikel yang efektif, sehingga laju reaksi meningkat (waktu reaksi berkurang)."
  },
  {
    id: 12,
    text: "Reaksi KMnO₄ dengan Asam Oksalat: Fenomena Autokatalis\nSeorang peneliti mencampurkan larutan kalium permanganat (KMnO₄) berwarna ungu pekat dengan larutan asam oksalat (H₂C₂O₄) dalam suasana asam sulfat (H₂SO₄) encer. Persamaan setara reaksinya:\n2KMnO₄(aq) + 5H₂C₂O₄(aq) + 3H₂SO₄(aq) → 2MnSO₄(aq) + K₂SO₄(aq) + 10CO₂(g) + 8H₂O(l)\nPada reaksi ini, ion Mn²⁺ yang terbentuk sebagai produk berperan sebagai autokatalis, menyebabkan pola laju: lambat → cepat → melambat kembali. Tabel berikut menyajikan empat percobaan dengan variasi kondisi:\n\n| Percobaan | Kondisi | Modifikasi dibanding Percobaan I | Waktu hingga bening | Pola laju yang diamati |\n|:---:|:---:|:---:|:---:|:---:|\n| I (Kontrol) | KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M; suhu 25°C | Tidak ada — dijadikan acuan | ±10 menit | Lambat di awal → cepat di tengah → melambat di akhir (pola autokatalis alami) |\n| II | Sama dengan I, ditambah MnSO₄ 0,01 M sejak awal | Ion Mn²⁺ tersedia sejak awal sebagai katalis | ±4 menit | Cepat sejak menit pertama → melambat di akhir (tidak ada fase lambat) |\n| III | KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M; suhu 40°C | Suhu dinaikkan 15°C | ±6 menit | Lebih cepat dari I sejak awal; pola autokatalis tetap ada namun berlangsung lebih singkat |\n| IV | KMnO₄ 0,1 M + H₂C₂O₄ 0,2 M; suhu 25°C | Konsentrasi H₂C₂O₄ digandakan; KMnO₄ dan suhu tetap sama | ±7 menit | Sedikit lebih cepat dari I; pola autokatalis (lambat → cepat → lambat) tetap teramati |\n\nSeorang siswa ingin mereplikasi reaksi di laboratorium sekolah, namun waktu percobaan terbatas. Ia mengusulkan tiga pasangan tindakan untuk mempercepat reaksi agar warna ungu KMnO₄ memudar lebih cepat:\n\nPasangan 1: Memanaskan larutan hingga 50°C sebelum mencampurkan kedua reaktan + menambahkan beberapa tetes larutan MnSO₄ encer sejak awal reaksi.\nPasangan 2: Membiarkan reaksi berlangsung dalam botol tertutup rapat agar gas CO₂ tidak keluar (tekanan di dalam botol meningkat) + tidak melakukan pengadukan sama sekali selama reaksi berlangsung.\nPasangan 3: Menggunakan larutan H₂C₂O₄ dengan konsentrasi lebih tinggi (0,3 M, bukan 0,1 M) + mengaduk larutan secara berkala agar ion-ion reaktan lebih mudah bertemu.\n\nManakah penilaian yang paling tepat terhadap ketiga pasangan tindakan tersebut?",
    options: [
      {
        key: "A",
        text: "Pasangan 1 dan Pasangan 3 tepat; Pasangan 2 tidak tepat."
      },
      {
        key: "B",
        text: "Pasangan 1 tepat; Pasangan 2 tepat; Pasangan 3 tidak tepat karena konsentrasi tidak berpengaruh."
      },
      {
        key: "C",
        text: "Pasangan 2 dan Pasangan 3 tepat; Pasangan 1 tidak tepat."
      },
      {
        key: "D",
        text: "Ketiga pasangan tepat karena semua tindakan bertujuan mempercepat reaksi."
      },
      {
        key: "E",
        text: "Pasangan 2 tepat; Pasangan 1 dan Pasangan 3 tidak tepat."
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\nReaksi antara KMnO₄ dan H₂C₂O₄ dalam suasana asam H₂SO₄ encer, dengan persamaan setara: 2KMnO₄(aq) + 5H₂C₂O₄(aq) + 3H₂SO₄(aq) → 2MnSO₄(aq) + K₂SO₄(aq) + 10CO₂(g) + 8H₂O(l). Ion Mn²⁺ yang terbentuk sebagai produk berperan sebagai autokatalis, sehingga pola laju reaksi menunjukkan tahap lambat di awal → cepat di tengah → melambat kembali di akhir.\nData hasil empat percobaan variasi kondisi adalah sebagai berikut:\n- Percobaan I (Kontrol): KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M, suhu 25°C, tanpa modifikasi. Waktu hingga bening ±10 menit, dengan pola lambat di awal → cepat di tengah → melambat di akhir (pola autokatalis alami).\n- Percobaan II: Sama seperti percobaan I, ditambah MnSO₄ 0,01 M sejak awal sebagai sumber ion Mn²⁺. Waktu hingga bening ±4 menit, dengan pola cepat sejak menit pertama → melambat di akhir (tanpa fase lambat di awal).\n- Percobaan III: KMnO₄ 0,1 M + H₂C₂O₄ 0,1 M, suhu dinaikkan menjadi 40°C. Waktu hingga bening ±6 menit, lebih cepat dari percobaan I sejak awal; pola autokatalis tetap ada namun berlangsung lebih singkat.\n- Percobaan IV: KMnO₄ 0,1 M + H₂C₂O₄ 0,2 M (konsentrasi H₂C₂O₄ digandakan), suhu tetap 25°C. Waktu hingga bening ±7 menit, sedikit lebih cepat dari percobaan I; pola autokatalis (lambat → cepat → lambat) tetap teramati.\n\nTiga usulan pasangan tindakan untuk mempercepat reaksi:\n- Pasangan 1: Memanaskan larutan hingga 50°C sebelum mencampurkan kedua reaktan, ditambah menambahkan beberapa tetes larutan MnSO₄ encer sejak awal reaksi.\n- Pasangan 2: Membiarkan reaksi berlangsung dalam botol tertutup rapat agar gas CO₂ tidak keluar (tekanan di dalam botol meningkat), ditambah tidak melakukan pengadukan sama sekali selama reaksi berlangsung.\n- Pasangan 3: Menggunakan larutan H₂C₂O₄ dengan konsentrasi lebih tinggi (0,3 M, bukan 0,1 M), ditambah mengaduk larutan secara berkala agar ion-ion reaktan lebih mudah bertemu.\n\n\n➤ DITANYA\nPenilaian yang paling tepat terhadap ketiga pasangan tindakan tersebut dalam mempercepat reaksi.\n\n\n➤ DIJAWAB\nPenilaian terhadap setiap pasangan tindakan dilakukan dengan membandingkannya terhadap prinsip faktor-faktor yang mempengaruhi laju reaksi (suhu, konsentrasi, katalis, luas kontak antarpartikel) serta data empat percobaan yang tersedia.\nPasangan 1 dinilai tepat. Peningkatan suhu hingga 50°C meningkatkan energi kinetik partikel reaktan, sehingga frekuensi dan energi tumbukan efektif meningkat dan laju reaksi bertambah cepat, sebagaimana ditunjukkan oleh percobaan III yang mempercepat waktu reaksi menjadi ±6 menit hanya dengan menaikkan suhu ke 40°C. Penambahan MnSO₄ (sumber ion Mn²⁺) sejak awal reaksi berperan sebagai autokatalis yang menghilangkan fase lambat di awal reaksi, sebagaimana ditunjukkan oleh percobaan II yang mempercepat waktu reaksi menjadi ±4 menit dengan pola cepat sejak menit pertama. Kedua tindakan dalam Pasangan 1 didukung langsung oleh data percobaan II dan III.\nPasangan 2 dinilai tidak tepat. Menutup rapat botol reaksi agar gas CO₂ tidak keluar tidak mempercepat laju reaksi ini, karena reaksi berlangsung dalam fase larutan (homogen) dan laju reaksinya tidak ditentukan oleh tekanan gas produk yang terperangkap; tidak terdapat data percobaan yang mendukung bahwa peningkatan tekanan mempercepat reaksi ini. Selain itu, tidak melakukan pengadukan sama sekali menyebabkan distribusi partikel reaktan menjadi kurang merata, sehingga kontak dan frekuensi tumbukan antarpartikel berkurang dan justru berpotensi memperlambat reaksi, bukan mempercepatnya.\nPasangan 3 dinilai tepat. Peningkatan konsentrasi H₂C₂O₄ dari 0,1 M menjadi 0,3 M memperbesar jumlah partikel reaktan per satuan volume, sehingga frekuensi tumbukan efektif meningkat dan laju reaksi bertambah cepat; hal ini konsisten dengan percobaan IV yang menunjukkan sedikit percepatan waktu reaksi (±7 menit) saat konsentrasi H₂C₂O₄ dinaikkan menjadi 0,2 M. Pengadukan berkala juga membantu ion-ion reaktan lebih mudah bertemu, sehingga turut mempercepat laju reaksi.\n\nKesimpulan:\nPasangan 1 dan Pasangan 3 merupakan tindakan yang tepat untuk mempercepat laju reaksi karena didukung oleh prinsip teori tumbukan dan data hasil percobaan. Pasangan 2 tidak tepat karena tidak melakukan pengadukan justru dapat memperlambat reaksi, dan penutupan botol rapat tidak memberikan efek mempercepat pada reaksi berfase larutan ini. Jawaban: A.\n\n\n➤ KESIMPULAN\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\n\n➤ ANALISIS PER OPSI JAWABAN\n- Opsi A (BENAR). Pasangan 1 dan Pasangan 3 tepat karena keduanya menerapkan faktor-faktor yang terbukti mempercepat laju reaksi (suhu, katalis, konsentrasi, dan pengadukan); Pasangan 2 tidak tepat karena tidak adanya pengadukan berpotensi memperlambat reaksi.\n- Opsi B (SALAH). Pasangan 1 sebenarnya tepat, bukan hanya sebagian; kedua tindakan dalam Pasangan 1 (pemanasan dan penambahan MnSO₄) sama-sama didukung oleh data percobaan II dan III.\n- Opsi C (SALAH). Pasangan 2 tidak tepat, sehingga pernyataan bahwa Pasangan 2 dan Pasangan 3 tepat sementara Pasangan 1 tidak tepat adalah keliru; justru Pasangan 1 yang tepat.\n- Opsi D (SALAH). Tidak seluruh pasangan tepat; Pasangan 2 tidak tepat karena tidak melakukan pengadukan dapat memperlambat reaksi, bukan mempercepatnya.\n- Opsi E (SALAH). Pasangan 2 sebenarnya tidak tepat, bukan tepat; sedangkan Pasangan 1 dan Pasangan 3 justru merupakan tindakan yang tepat, bukan tidak tepat.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh suhu (semakin tinggi semakin cepat), katalis (mempercepat laju), konsentrasi (semakin tinggi semakin cepat), dan luas permukaan/pengadukan (mempercepat tumbukan efektif)."
  },
  {
    id: 13,
    text: "Penguraian Hidrogen Peroksida (H₂O₂) dengan Katalis Br⁻\nDalam kehidupan sehari-hari, banyak reaksi kimia berlangsung terlalu lambat. Salah satunya reaksi penguraian hidrogen peroksida (H₂O₂) menjadi air (H₂O) dan gas oksigen (O₂). Persamaan reaksi:\n2H₂O₂(aq) → 2H₂O(l) + O₂(g)\nReaksi tersebut berjalan sangat lambat. Kemudian ditambahkan ion bromida (Br⁻) ke dalam larutan H₂O₂. Reaksi berlangsung melalui dua tahap berikut:\n1) Br⁻(aq) + H₂O₂(aq) + 2H⁺ → Br₂(aq) + 2H₂O(l)\n2) Br₂(aq) + H₂O₂(aq) → 2Br⁻(aq) + 2H⁺(aq) + O₂(g)\n\nSetelah penambahan katalis, reaksi yang membutuhkan waktu berjam-jam dapat berlangsung dalam hitungan menit. Berdasarkan mekanisme reaksi pada stimulus di atas, analisislah pernyataan berikut:\nI. Ion Br⁻ berfungsi sebagai katalis karena ikut bereaksi pada tahap awal dan terbentuk kembali pada tahap akhir reaksi.\nII. Penambahan ion Br⁻ menyebabkan reaksi berlangsung melalui jalur alternatif dengan energi aktivasi lebih rendah dibandingkan tanpa katalis.\nIII. Jika konsentrasi ion Br⁻ ditingkatkan, laju reaksi dapat meningkat karena keterlibatannya dalam tahap reaksi.\nIV. Ion Br⁻ mengubah entalpi reaksi total sehingga reaksi menjadi lebih eksoterm.\nV. Br₂ yang terbentuk pada salah satu tahap reaksi merupakan zat antara (intermediate) karena tidak muncul pada reaksi total.\nVI. Tanpa adanya ion Br⁻, reaksi tetap menghasilkan produk yang sama tetapi berlangsung lebih lambat.\nManakah kombinasi pernyataan yang paling tepat?",
    options: [
      {
        key: "A",
        text: "I, II, V, dan VI"
      },
      {
        key: "B",
        text: "I, III, dan IV"
      },
      {
        key: "C",
        text: "II, III, dan V"
      },
      {
        key: "D",
        text: "III, IV, dan VI"
      },
      {
        key: "E",
        text: "I, II, III, V, dan VI"
      }
    ],
    correctAnswer: "E",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n• Reaksi penguraian H₂O₂ menjadi H₂O dan O₂ berlangsung sangat lambat tanpa katalis.\n• Penambahan ion Br⁻ mempercepat reaksi melalui mekanisme dua tahap:\n• Tahap 1: Br⁻(aq) + H₂O₂(aq) + 2H⁺ → Br₂(aq) + 2H₂O(l)\n• Tahap 2: Br₂(aq) + H₂O₂(aq) → 2Br⁻(aq) + 2H⁺(aq) + O₂(g)\n• Reaksi total tetap: 2H₂O₂(aq) → 2H₂O(l) + O₂(g)\n• Terdapat enam pernyataan (I-VI) mengenai peran Br⁻ dan Br₂ dalam mekanisme tersebut.\n\n\n➤ DITANYA\nKombinasi pernyataan manakah yang paling tepat menggambarkan mekanisme reaksi katalitik pada stimulus?\n\n\n➤ DIJAWAB\n\nAnalisis per pernyataan:\n\nI. BENAR. Br⁻ dikonsumsi pada tahap 1 dan terbentuk kembali pada tahap 2 dalam jumlah yang sama, sehingga secara neto tidak berkurang. Ini memenuhi definisi katalis.\n\nII. BENAR. Adanya jalur dua tahap yang menggantikan reaksi langsung satu tahap menunjukkan katalis bekerja dengan menyediakan mekanisme alternatif berenergi aktivasi lebih rendah, sehingga reaksi yang semula berjam-jam menjadi hitungan menit.\n\nIII. BENAR. Br⁻ merupakan reaktan pada tahap 1. Berdasarkan teori tumbukan, peningkatan konsentrasi Br⁻ akan meningkatkan frekuensi tumbukan efektif pada tahap tersebut, sehingga laju pembentukan Br₂ (dan pada akhirnya laju reaksi total) dapat meningkat.\n\nIV. SALAH. Katalis hanya mengubah lintasan (mekanisme) reaksi, bukan besaran entalpi reaksi. ΔH reaksi total ditentukan oleh selisih energi produk dan reaktan, yang tidak dipengaruhi oleh ada atau tidaknya katalis.\n\nV. BENAR. Br₂ dihasilkan pada tahap 1 dan habis bereaksi pada tahap 2, sehingga tidak muncul pada persamaan reaksi total. Ini sesuai dengan definisi zat antara (intermediate).\n\nVI. BENAR. Tanpa Br⁻, reaksi tetap berlangsung melalui jalur non-katalitik dengan energi aktivasi lebih tinggi, sehingga produk akhir sama (H₂O dan O₂) tetapi laju reaksi jauh lebih lambat.\n\n\n➤ KESIMPULAN\n\nPernyataan yang benar adalah I, II, III, V, dan VI.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── I, II, V, dan VI — kurang tepat karena tidak menyertakan pernyataan III yang juga benar.\n• Opsi B ── I, III, dan IV — tidak tepat karena menyertakan pernyataan IV yang salah.\n• Opsi C ── II, III, dan V — kurang tepat karena tidak menyertakan pernyataan I dan VI yang juga benar.\n• Opsi D ── III, IV, dan VI — tidak tepat karena menyertakan pernyataan IV yang salah.\n• Opsi E ── I, II, III, V, dan VI — tepat karena mencakup seluruh pernyataan yang benar tanpa menyertakan pernyataan IV yang salah.",
    supportingMaterial: "Katalis adalah zat yang mempercepat laju reaksi dengan menyediakan jalur reaksi alternatif dengan energi aktivasi yang lebih rendah tanpa dikonsumsi secara permanen dalam reaksi total."
  },
  {
    id: 14,
    text: "Penguraian Hidrogen Peroksida (H₂O₂) dengan Katalis Br⁻\nDalam kehidupan sehari-hari, banyak reaksi kimia berlangsung terlalu lambat. Salah satunya reaksi penguraian hidrogen peroksida (H₂O₂) menjadi air (H₂O) dan gas oksigen (O₂). Persamaan reaksi:\n2H₂O₂(aq) → 2H₂O(l) + O₂(g)\nReaksi tersebut berjalan sangat lambat. Kemudian ditambahkan ion bromida (Br⁻) ke dalam larutan H₂O₂. Reaksi berlangsung melalui dua tahap berikut:\n1) Br⁻(aq) + H₂O₂(aq) + 2H⁺ → Br₂(aq) + 2H₂O(l)\n2) Br₂(aq) + H₂O₂(aq) → 2Br⁻(aq) + 2H⁺(aq) + O₂(g)\n\nSetelah penambahan katalis, reaksi yang membutuhkan waktu berjam-jam dapat berlangsung dalam hitungan menit.\nSeorang siswa ingin merancang percobaan untuk membuktikan peran ion Br⁻ sebagai katalis pada reaksi penguraian H₂O₂. Berikut beberapa rancangan yang diusulkan:\n1. Menyiapkan dua sistem reaksi dengan konsentrasi H₂O₂ dan H⁺ yang sama, tetapi hanya satu sistem yang ditambahkan larutan yang mengandung ion Br⁻.\n2. Menggunakan variasi konsentrasi H₂O₂ pada setiap percobaan agar perbedaan laju reaksi terlihat lebih jelas.\n3. Mengukur volume gas O₂ yang terbentuk setiap selang waktu tertentu sebagai indikator laju reaksi.\n4. Menjaga suhu dan volume larutan tetap sama pada seluruh percobaan.\n5. Menambahkan zat lain yang dapat bereaksi dengan Br₂ agar terbentuk lebih banyak Br⁻ selama reaksi berlangsung.\n\nRancangan percobaan yang paling tepat untuk membuktikan bahwa Br⁻ berperan sebagai katalis adalah...",
    options: [
      {
        key: "A",
        text: "(1), (3), dan (4)"
      },
      {
        key: "B",
        text: "(1), (2), dan (3)"
      },
      {
        key: "C",
        text: "(2), (3), dan (5)"
      },
      {
        key: "D",
        text: "(1), (3), (4), dan (5)"
      },
      {
        key: "E",
        text: "(1), (2), (4), dan (5)"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n• Reaksi penguraian H₂O₂ menjadi H₂O dan O₂ dengan katalis Br⁻ berlangsung melalui dua tahap sebagaimana pada stimulus.\n• Seorang siswa merancang percobaan untuk membuktikan peran ion Br⁻ sebagai katalis pada reaksi tersebut.\n• Terdapat lima usulan rancangan percobaan (1)-(5) yang perlu dianalisis kesesuaiannya dengan tujuan pembuktian tersebut.\n\n\n➤ DITANYA\nRancangan percobaan manakah yang paling tepat untuk membuktikan bahwa Br⁻ berperan sebagai katalis?\n\n\n➤ DIJAWAB\n\nAnalisis per rancangan:\n\n(1) BENAR (Variabel Bebas dan Desain Kontrol). Untuk membuktikan suatu zat berfungsi sebagai katalis, perbandingan harus dilakukan antara sistem yang diberi Br⁻ dan sistem tanpa Br⁻, dengan konsentrasi H₂O₂ dan H⁺ yang sama pada kedua sistem. Desain ini menjadikan ada atau tidaknya Br⁻ sebagai satu-satunya variabel bebas, sehingga perbedaan laju reaksi yang teramati dapat diatribusikan secara valid pada keberadaan katalis.\n\n(2) SALAH (Variabel Pengganggu). Menggunakan variasi konsentrasi H₂O₂ pada setiap percobaan menambahkan variabel bebas kedua. Akibatnya, perubahan laju reaksi tidak dapat dipastikan berasal dari keberadaan Br⁻ saja, melainkan bercampur dengan pengaruh perbedaan konsentrasi H₂O₂.\n\n(3) BENAR (Variabel Terikat). Laju reaksi penguraian H₂O₂ dapat diukur dari volume gas O₂ yang terbentuk pada selang waktu tertentu, karena O₂ adalah produk akhir reaksi yang jumlahnya berbanding lurus dengan sejauh mana reaksi telah berlangsung.\n\n(4) BENAR (Variabel Kontrol). Suhu dan volume larutan harus dijaga konstan di seluruh percobaan agar tidak ada faktor lain, selain keberadaan Br⁻, yang turut memengaruhi laju reaksi.\n\n(5) SALAH (Mengganggu Sistem Reaksi). Menambahkan zat lain yang bereaksi dengan Br₂ mengubah jalur reaksi yang sedang diuji. Br₂ pada mekanisme aslinya diregenerasi menjadi Br⁻ melalui tahap 2 (reaksi dengan H₂O₂), bukan melalui reaksi dengan zat tambahan. Campur tangan ini membuat sistem tidak lagi mencerminkan mekanisme katalitik alami yang ingin dibuktikan, sehingga hasil pengukuran tidak valid untuk tujuan tersebut.\n\n\n➤ KESIMPULAN\n\nRancangan percobaan yang paling tepat adalah (1), (3), dan (4).\n\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── BENAR, karena (1), (3), dan (4) tepat dengan mencakup desain kontrol berbasis keberadaan katalis, pengukuran variabel terikat (volume O₂), dan pengendalian variabel kontrol (suhu dan volume).\n• Opsi B ── SALAH, karena (1), (2), dan (3) tidak tepat, menyertakan rancangan (2) yang memperkenalkan variabel pengganggu berupa variasi konsentrasi H₂O₂.\n• Opsi C ── SALAH, karena (2), (3), dan (5) tidak tepat, menyertakan rancangan (2) dan (5) yang tidak valid untuk tujuan pembuktian ini.\n• Opsi D ── SALAH, karena (1), (3), (4), dan (5) tidak tepat, menyertakan rancangan (5) yang mengganggu mekanisme reaksi katalitik yang diuji.\n• Opsi E ── SALAH, karena (1), (2), (4), dan (5) tidak tepat, menyertakan rancangan (2) dan (5) yang keduanya tidak valid.",
    supportingMaterial: "Katalis adalah zat yang mempercepat laju reaksi dengan menurunkan energi aktivasi melalui penyediaan jalur reaksi alternatif, tanpa dikonsumsi secara permanen dalam reaksi keseluruhan."
  },
  {
    id: 15,
    text: "Untuk membuktikan pengaruh penambahan katalis pada laju reaksi seorang siswa melakukan sebuah percobaan sebagai berikut:\nLarutan H₂O₂ 5% direaksikan dengan larutan NaCl dan FeCl₃. Berikut beberapa langkah kerja untuk membuat eksperimen tersebut:\n1. Disiapkan 3 tabung reaksi.\n2. Dimasukkan larutan H₂O₂ 5% pada masing-masing tabung reaksi sebanyak 2 mL .\n3. Ditandai masing-masing tabung reaksi.\n4. Dimasukkan larutan NaCl 0,1M sebanyak 10 tetes pada tabung 1.\n5. Dibiarkan tabung 2 adalah tabung kontrol tanpa penambahan apapun.\n6. Dimasukkan larutan FeCl₃ sebanyak 10 tetes pada tabung 3.\n7. Diamati waktu untuk bereaksi.\n\nLangkah percobaan yang benar adalah....",
    options: [
      {
        key: "A",
        text: "1, 2,3,4,5,6,7"
      },
      {
        key: "B",
        text: "1, 2,3,4,5,6"
      },
      {
        key: "C",
        text: "1, 2,3,4,6,7"
      },
      {
        key: "D",
        text: "2,3,4,5,6,7"
      },
      {
        key: "E",
        text: "1,3,4,5,6,7"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n• Percobaan bertujuan membuktikan pengaruh penambahan katalis terhadap laju reaksi penguraian H₂O₂ 5% menggunakan NaCl dan FeCl₃ sebagai pembanding.\n• Tujuh langkah percobaan yang diusulkan meliputi penyiapan tiga tabung reaksi, pemasukan H₂O₂ 5% sebanyak 2 mL ke setiap tabung, pemberian label pada tabung, penambahan NaCl 0,1 M sebanyak 10 tetes ke tabung 1, tabung 2 dibiarkan tanpa penambahan apa pun sebagai pembanding, penambahan FeCl₃ sebanyak 10 tetes ke tabung 3, dan pengamatan waktu reaksi pada setiap tabung.\n\n\n➤ DITANYA\nLangkah percobaan manakah yang benar dan lengkap untuk membuktikan pengaruh katalis pada laju reaksi?\n\n\n➤ DIJAWAB\n\nAnalisis per langkah:\n\n(1) BENAR. Penyiapan tiga tabung reaksi merupakan tahap awal yang wajib dilakukan sebelum reaktan dan zat uji dimasukkan.\n\n(2) BENAR. Pemasukan H₂O₂ 5% sebanyak 2 mL secara merata pada ketiga tabung menjadikan volume dan konsentrasi reaktan utama sebagai variabel kontrol, sehingga perbedaan laju reaksi yang teramati dapat diatribusikan pada zat yang ditambahkan kemudian, bukan pada jumlah reaktan.\n\n(3) BENAR. Pemberian label pada masing-masing tabung diperlukan agar perlakuan dan hasil pengamatan pada setiap tabung tidak tertukar, terutama karena ketiga tabung akan menerima perlakuan berbeda pada langkah selanjutnya.\n\n(4) BENAR. Penambahan larutan NaCl 0,1 M pada tabung 1 memberikan perlakuan berupa penambahan garam yang bersifat non-katalitik, sehingga tabung ini berfungsi menguji apakah sekadar penambahan ion (tanpa sifat katalitik) memengaruhi laju reaksi.\n\n(5) BENAR. Membiarkan tabung 2 tanpa penambahan zat apa pun menjadikannya kontrol negatif, yaitu acuan laju reaksi dasar H₂O₂ tanpa pengaruh zat luar apa pun, sebagai pembanding terhadap tabung 1 dan tabung 3.\n\n(6) BENAR. Penambahan larutan FeCl₃ pada tabung 3 memberikan perlakuan variabel bebas berupa katalis yang telah dikenal mempercepat penguraian H₂O₂, sehingga hasilnya dapat dibandingkan dengan tabung 1 dan tabung 2.\n\n(7) BENAR. Pengamatan waktu bereaksi pada setiap tabung merupakan pengukuran variabel terikat yang diperlukan untuk membandingkan laju reaksi antar-tabung; tanpa langkah ini, tujuan percobaan tidak dapat tercapai.\n\nKetujuh langkah tersebut membentuk rangkaian prosedur yang runtut dan lengkap, dengan tabung 2 sebagai kontrol negatif, tabung 1 sebagai pembanding non-katalitik, dan tabung 3 sebagai perlakuan katalis, sehingga pengaruh katalis terhadap laju reaksi dapat dibuktikan secara valid.\n\n\n➤ KESIMPULAN\n\nLangkah percobaan yang benar adalah 1, 2, 3, 4, 5, 6, dan 7.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── 1, 2, 3, 4, 5, 6, 7 — tepat karena mencakup seluruh langkah yang diperlukan secara lengkap dan runtut, dari persiapan wadah hingga pengamatan hasil.\n• Opsi B ── 1, 2, 3, 4, 5, 6 — tidak tepat karena melewatkan langkah pengamatan waktu reaksi (poin 7), sehingga data untuk membandingkan laju reaksi tidak diperoleh.\n• Opsi C ── 1, 2, 3, 4, 6, 7 — tidak tepat karena melewatkan penyediaan tabung kontrol negatif (poin 5), sehingga tidak ada acuan laju reaksi dasar tanpa katalis.\n• Opsi D ── 2, 3, 4, 5, 6, 7 — tidak tepat karena melewatkan penyiapan tabung reaksi (poin 1) sebagai wadah percobaan.\n• Opsi E ── 1, 3, 4, 5, 6, 7 — tidak tepat karena melewatkan pemasukan H₂O₂ (poin 2) sebagai reaktan utama yang menjadi objek pengujian laju reaksi.",
    supportingMaterial: "Katalis adalah zat yang mempercepat laju reaksi dengan menyediakan jalur reaksi alternatif dengan energi aktivasi yang lebih rendah tanpa dikonsumsi secara permanen. Dalam pengujiannya, keberadaan kontrol pembanding sangat krusial."
  },
  {
    id: 16,
    text: "Beberapa siswa ingin membuktikan pengaruh luas permukaan bidang sentuh terhadap kecepatan laju reaksi (variabel lain dijaga konstan). Manakah rancangan percobaan yang paling tepat untuk membuktikan pengaruh luas permukaan terhadap laju reaksi?",
    options: [
      {
        key: "A",
        text: "Siswa 1 : Menggunakan CaCO₃ bentuk serbuk, direaksikan dengan HCl 1 M pada suhu 25°C, dan HCl 1 M pada suhu 40°C."
      },
      {
        key: "B",
        text: "Siswa 2 : Menggunakan obat maag dalam 3 bentuk (tablet utuh, dipotong menjadi beberapa bagian, dan serbuk), direaksikan dengan volume dan konsentrasi HCl serta suhu yang sama untuk ketiganya."
      },
      {
        key: "C",
        text: "Siswa 3 : Menggunakan CaCO₃ serbuk dan CaCO₃ bongkahan, masing-masing direaksikan dengan HCl 1 M dan HCl 2 M secara berbeda-beda."
      },
      {
        key: "D",
        text: "Siswa 4 : Menggunakan CaCO₃ bongkahan dan CaCO₃ serbuk, volume HCl sama tetapi konsentrasi dibuat berbeda untuk setiap bentuk."
      },
      {
        key: "E",
        text: "Siswa 5 : Menggunakan larutan H₂O₂ 5% dalam 2 wadah, salah satu ditambahkan katalis MnO₂, kemudian dibandingkan laju gelembung yang dihasilkan"
      }
    ],
    correctAnswer: "B",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n• Percobaan bertujuan membuktikan pengaruh luas permukaan bidang sentuh terhadap kecepatan laju reaksi, dengan variabel lain dijaga konstan.\n• Syarat pembuktian pengaruh satu faktor mengharuskan variabel lain seperti konsentrasi reaktan, volume reaktan, suhu, dan jenis zat dijadikan variabel kontrol, sementara luas permukaan dijadikan satu-satunya variabel bebas yang diubah.\n• Terdapat lima rancangan percobaan yang diusulkan oleh Siswa 1 hingga Siswa 5, masing-masing dengan kombinasi variasi bentuk zat, konsentrasi HCl, dan suhu yang berbeda-beda.\n\n\n➤ DITANYA\nRancangan percobaan manakah yang paling tepat untuk membuktikan pengaruh luas permukaan terhadap laju reaksi?\n\n\n➤ DIJAWAB\n\nAnalisis per rancangan:\n\nSiswa 1 (SALAH). Bentuk zat dijaga sama (serbuk CaCO₃ pada kedua sistem) sementara suhu divariasikan (25°C dan 40°C). Rancangan ini justru mengisolasi suhu sebagai variabel bebas, sehingga sesuai untuk membuktikan pengaruh suhu, bukan luas permukaan.\n\nSiswa 2 (BENAR). Obat maag divariasikan dalam tiga bentuk fisik, yaitu tablet utuh, potongan, dan serbuk, yang merepresentasikan tiga tingkat luas permukaan berbeda dari zat yang sama. Volume dan konsentrasi HCl serta suhu dijaga sama untuk ketiga sistem. Dengan demikian, luas permukaan menjadi satu-satunya variabel bebas, sehingga pengaruhnya dapat dibuktikan secara valid.\n\nSiswa 3 (SALAH). Bentuk CaCO₃ divariasikan (serbuk dan bongkahan) dan secara bersamaan konsentrasi HCl juga divariasikan (1 M dan 2 M) secara berbeda-beda. Rancangan ini memuat dua variabel bebas sekaligus tanpa desain kontrol yang jelas, sehingga efek luas permukaan tidak dapat dipisahkan dari efek konsentrasi.\n\nSiswa 4 (SALAH). Bentuk CaCO₃ divariasikan (bongkahan dan serbuk) dengan volume HCl yang sama, tetapi konsentrasi HCl dibuat berbeda untuk setiap bentuk. Perbedaan konsentrasi ini menjadi variabel pengganggu yang mencampuri pengaruh luas permukaan yang ingin dibuktikan.\n\nSiswa 5 (SALAH). Rancangan membandingkan laju reaksi penguraian H₂O₂ dengan dan tanpa katalis MnO₂ pada dua wadah. Variabel bebas dalam rancangan ini adalah keberadaan katalis, bukan luas permukaan, sehingga tidak relevan dengan tujuan pembuktian yang dimaksud.\n\n\n➤ KESIMPULAN\n\nRancangan percobaan yang paling tepat adalah rancangan dari Siswa 2.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── Siswa 1 — tidak tepat karena rancangan tersebut menguji pengaruh suhu, bukan luas permukaan.\n• Opsi B ── Siswa 2 — tepat karena memvariasikan luas permukaan zat melalui tiga bentuk fisik obat maag, sementara suhu, volume, dan konsentrasi HCl dijaga konstan.\n• Opsi C ── Siswa 3 — tidak tepat karena memvariasikan dua variabel bebas sekaligus, yaitu luas permukaan dan konsentrasi HCl.\n• Opsi D ── Siswa 4 — tidak tepat karena perbedaan konsentrasi HCl antar-bentuk CaCO₃ menjadi variabel pengganggu yang mengaburkan pengaruh luas permukaan.\n• Opsi E ── Siswa 5 — tidak tepat karena rancangan tersebut menguji pengaruh katalis MnO₂, bukan luas permukaan.",
    supportingMaterial: "Luas permukaan bidang sentuh berbanding lurus dengan laju reaksi. Semakin kecil ukuran partikel suatu zat padat, semakin luas permukaan bidang sentuhnya, sehingga frekuensi tumbukan efektif antarpartikel reaktan akan meningkat."
  },
  {
    id: 17,
    text: "Seorang siswa ingin mengetahui pengaruh suhu, konsentrasi serta luas permukaan dapat mempengaruhi laju reaksi. Terdapat batu pualam dalam berbagai bentuk serta larutan Na₂SO₃ dan larutan HCl dalam laboratorium. Bantulah siswa tersebut untuk menguji pengaruh suhu, konsentrasi dan luas permukaan terhadap kecepatan laju reaksi mulai dari persiapan alat dan bahan hingga percobaan dengan memilih prosedur percobaan berikut.\n\n### Alat & Bahan\n\n| *Alat* | | | *Bahan* |\n| :--- | :--- | :--- | :--- |\n| 1. Gelas arloji | 5. Stopwatch | 9. Gelas kimia 100 mL | 1. Larutan Na₂SO₃ |\n| 2. Spatula | 6. Erlenmeyer | 10. Termometer | 2. Aquades |\n| 3. Batang pengaduk | 7. Tabung reaksi | 11. Kertas putih | 3. Larutan HCl |\n| 4. Neraca digital | 8. Gelas ukur 10 mL | 12. Pembakar spiritus | 4. Batu pualam |\n| | | | 5. Larutan H₂SO₄ |\n\n### Langkah kerja:\n1. Mengambil batu pualam CaCO₃ bongkahan dimasukkan dalam gelas kimia\n2. Mengambil larutan 5 ml Na₂SO₃ 0,5 M dan memasukkannya kedalam gelas kimia dan meletakkannya di atas kertas bertanda X kemudian ditambahkan 5 ml HCl 1 M kemudian mencatat waktu sampai selesai.\n3. Mengambil 5 ml larutan Na₂SO₃ 0,5 M memasukkannya kedalam gelas kimia dan dipanaskan sampai 50°C kemudian meneruskan seperti langkah no.1\n4. Mengambil 2 ml larutan Na₂SO₃ 0,5 M memasukkannya ke dalam gelas kimia ditambahkan aquades 3 ml kemudian meneruskan seperti langkah no.1\n5. Mengambil 5 ml larutan HCl 1 M memasukkannya kedalam gelas kimia kemudian mengambil 0,05 gram batu pualam kedalam bentuk bongkahan memasukkannya ke dalam tabung reaksi dan mencatat waktu sampai selesai\n6. Mengulangi langkah no.4 tetapi batu pualam diganti dengan serbuk.\n\nAlat, bahan, dan urutan langkah kerja yang benar adalah....",
    options: [
      {
        key: "A",
        text: "Alat: 1, 2, 3, 4, 7, 8, 10 | Bahan: 1, 2, 5 | Langkah: 3, 4, 6, 2, 5"
      },
      {
        key: "B",
        text: "Alat: 1, 4, 5, 6, 7, 8, 9, 10, 11, 12 | Bahan: 1, 2, 3, 4 | Langkah: 1, 2, 3, 4, 5, 6"
      },
      {
        key: "C",
        text: "Alat: 1, 2, 3, 5, 8, 9, 11 | Bahan: 1, 3, 5 | Langkah: 3, 4, 2, 6, 5"
      },
      {
        key: "D",
        text: "Alat: 1, 2, 3, 4, 8, 9, 10, 12 | Bahan: 1, 3 | Langkah: 3, 4, 2, 1, 5"
      },
      {
        key: "E",
        text: "Alat: 1, 2, 6, 8, 9, 10, 12 | Bahan: 1, 2, 4 | Langkah: 3, 4, 2, 6, 1, 5"
      }
    ],
    correctAnswer: "B",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Eksperimen bertujuan menguji pengaruh suhu, konsentrasi, dan luas permukaan terhadap laju reaksi secara lengkap, mulai dari persiapan alat dan bahan hingga prosedur kerja.\n• Reaksi yang digunakan untuk menguji pengaruh suhu dan konsentrasi adalah reaksi antara larutan Na₂SO₃ dengan larutan HCl, yang ditandai dengan terbentuknya kekeruhan di atas kertas bertanda X.\n• Reaksi yang digunakan untuk menguji pengaruh luas permukaan adalah reaksi antara batu pualam (CaCO₃) dengan larutan HCl, yang menghasilkan gas CO₂ sesuai persamaan CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g).\n• Catatan ilmiah: kekeruhan yang terbentuk pada uji Na₂SO₃ dengan HCl merupakan ciri khas terbentuknya endapan belerang, yang secara kimia lebih sesuai dengan reaksi natrium tiosulfat (Na₂S₂O₃) dengan HCl. Namun karena stimulus soal secara konsisten menyebut bahan sebagai Na₂SO₃, pembahasan ini tetap mengacu pada penamaan yang tertulis dalam soal.\n\n\n➤ DITANYA\n\nKombinasi alat, bahan, dan urutan langkah kerja yang benar untuk membuktikan pengaruh suhu, konsentrasi, dan luas permukaan terhadap laju reaksi.\n\n\n➤ DIJAWAB\n\nPengujian pengaruh suhu memerlukan larutan Na₂SO₃, larutan HCl, gelas kimia, kertas putih bertanda X, stopwatch untuk mencatat waktu, pembakar spiritus untuk memanaskan larutan, dan termometer untuk memastikan suhu mencapai 50°C. Pengujian pengaruh konsentrasi memerlukan larutan Na₂SO₃, aquades untuk pengenceran, larutan HCl, gelas ukur untuk mengukur volume secara presisi, gelas kimia, kertas bertanda X, dan stopwatch. Pengujian pengaruh luas permukaan memerlukan batu pualam dalam bentuk bongkahan dan serbuk, larutan HCl, neraca digital untuk menimbang massa pualam agar sama yaitu 0,05 gram, gelas arloji sebagai wadah saat menimbang, tabung reaksi, dan stopwatch.\n\nBerdasarkan analisis tersebut, alat yang dibutuhkan secara lengkap meliputi gelas arloji, neraca digital, stopwatch, erlenmeyer, tabung reaksi, gelas ukur, gelas kimia, termometer, kertas putih, dan pembakar spiritus, sesuai dengan daftar alat pada opsi B. Bahan yang dibutuhkan meliputi larutan Na₂SO₃, aquades, larutan HCl, dan batu pualam, sesuai dengan daftar bahan pada opsi B, sementara larutan H₂SO₄ tidak digunakan dalam rangkaian prosedur ini.\n\nUrutan langkah kerja yang sistematis dimulai dari persiapan awal batu pualam bongkahan, dilanjutkan dengan pengujian dasar Na₂SO₃ dan HCl pada suhu kamar sebagai kontrol, kemudian pengujian pengaruh suhu dengan memanaskan Na₂SO₃ terlebih dahulu, pengujian pengaruh konsentrasi dengan mengencerkan Na₂SO₃ menggunakan aquades, pengujian pengaruh luas permukaan menggunakan batu pualam bongkahan, dan diakhiri dengan pengulangan pengujian luas permukaan menggunakan batu pualam serbuk. Urutan ini berjalan runtut dari langkah 1 sampai 6, sesuai dengan opsi B.\n\n\n➤ KESIMPULAN\n\nAlat, bahan, dan langkah percobaan yang benar adalah opsi B.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── SALAH, karena alat yang tercantum tidak memuat stopwatch dan pembakar spiritus yang krusial untuk mengukur waktu dan memanaskan larutan pada uji suhu, serta urutan langkah tidak runtut.\n• Opsi B ── BENAR, karena mencantumkan seluruh alat pendukung eksperimen secara lengkap, bahan-bahan yang tepat yaitu Na₂SO₃, aquades, HCl, dan batu pualam, serta urutan langkah kerja yang logis dan komprehensif.\n• Opsi C ── SALAH, karena bahan yang dicantumkan menggunakan larutan H₂SO₄ yang tidak digunakan dalam rangkaian prosedur ini, serta urutan langkah kerja tidak tepat.\n• Opsi D ── SALAH, karena alat tidak menyertakan kertas putih dan tabung reaksi, serta bahan tidak lengkap.\n• Opsi E ── SALAH, karena langkah percobaan tidak berurutan dan tidak lengkap untuk menguji ketiga faktor tersebut.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh suhu, konsentrasi, dan luas permukaan bidang sentuh. Untuk membuktikannya secara eksperimental, variabel-variabel pengujian harus dikontrol dan diukur dengan alat serta bahan yang relevan."
  },
  {
    id: 18,
    text: "### Percobaan untuk Membuktikan Pengaruh Suhu dan Konsentrasi terhadap Laju Reaksi\n\nSeorang guru kimia menugaskan siswanya untuk merancang percobaan yang bertujuan membuktikan bahwa suhu dan konsentrasi berpengaruh terhadap laju reaksi antara kalsium karbonat (CaCO₃) dengan larutan asam klorida (HCl). Berikut adalah daftar langkah kerja percobaan yang tersedia namun belum tersusun dengan benar:\n1. Menimbang senyawa kalsium karbonat (CaCO₃) sebesar 1,25 gram sebanyak 2 kali untuk dua tabung reaksi yang berbeda.\n2. Mengambil larutan HCl 1 M dan HCl 2 M, masing-masing sebanyak 10 mL.\n3. Memanaskan tabung reaksi 2 menggunakan penangas air pada suhu 50°C, sementara tabung reaksi 1 dibiarkan pada suhu kamar (25°C).\n4. Mereaksikan kalsium karbonat pada tabung 1 dengan HCl 1 M, dan kalsium karbonat pada tabung 2 dengan HCl 2 M secara bersamaan.\n5. Mereaksikan senyawa kalsium karbonat dengan air sebagai percobaan kontrol.\n6. Mengamati dan mencatat waktu reaksi sejak pencampuran hingga reaksi berhenti (ditandai berhentinya gelembung gas)\n\nAgar percobaan dapat membuktikan pengaruh suhu dan konsentrasi secara valid, urutan langkah percobaan yang benar adalah ....",
    options: [
      {
        key: "A",
        text: "1, 2, 4, 3, 6"
      },
      {
        key: "B",
        text: "1, 3, 5, 2, 6"
      },
      {
        key: "C",
        text: "1, 4, 2, 3, 5"
      },
      {
        key: "D",
        text: "1, 4, 5, 2, 3"
      },
      {
        key: "E",
        text: "1, 6, 5, 2, 4"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Eksperimen bertujuan merancang percobaan untuk membuktikan pengaruh suhu dan konsentrasi terhadap laju reaksi antara kalsium karbonat (CaCO₃) dengan larutan asam klorida (HCl).\n• Terdapat 6 langkah kerja yang tersedia secara acak, yaitu menimbang CaCO₃, mengambil larutan HCl dengan dua konsentrasi berbeda, memanaskan tabung reaksi 2 sementara tabung reaksi 1 dibiarkan pada suhu kamar, mereaksikan kalsium karbonat dengan HCl pada kedua tabung secara bersamaan, mereaksikan kalsium karbonat dengan air sebagai kontrol, serta mengamati dan mencatat waktu reaksi hingga gelembung gas berhenti terbentuk.\n\n\n➤ DITANYA\n\nUrutan langkah kerja yang logis, sistematis, dan valid untuk menguji pengaruh suhu dan konsentrasi terhadap laju reaksi.\n\n\n➤ DIJAWAB\n\nLangkah 1 dan 2 merupakan tahap persiapan awal, yaitu menimbang kalsium karbonat sebagai reaktan padat dan mengambil larutan HCl dengan dua konsentrasi berbeda sebagai reaktan cair, sehingga keduanya harus mendahului seluruh langkah lainnya. Langkah 3 dan 4 merupakan tahap pengkondisian variabel dan pelaksanaan reaksi, yaitu memanaskan tabung reaksi 2 hingga 50°C sementara tabung reaksi 1 dibiarkan pada suhu kamar, kemudian mereaksikan kalsium karbonat dengan HCl pada kedua tabung secara bersamaan. Langkah 6 merupakan tahap pengamatan dan pencatatan waktu reaksi menggunakan stopwatch sejak pencampuran hingga gelembung gas berhenti terbentuk, sehingga harus berada di akhir urutan.\n\nLangkah 5, yaitu mereaksikan kalsium karbonat dengan air sebagai kontrol, merupakan langkah pengecoh karena kalsium karbonat sukar larut dan tidak bereaksi dengan air pada suhu kamar, sehingga langkah ini tidak memberikan validitas tambahan terhadap pengujian pengaruh suhu dan konsentrasi.\n\nSecara teori, urutan yang paling ideal adalah 1, 2, 3, 4, 6, karena tabung reaksi 2 idealnya sudah mencapai suhu 50°C terlebih dahulu sebelum kalsium karbonat ditambahkan, agar suhu reaksi terkendali sejak awal berlangsungnya reaksi. Namun, di antara opsi yang tersedia, tidak ada urutan 1, 2, 3, 4, 6 secara persis. Opsi A menyajikan urutan 1, 2, 4, 3, 6, yaitu mereaksikan terlebih dahulu baru kemudian memanaskan. Meskipun urutan ini tidak sepenuhnya ideal secara teori, opsi A tetap merupakan pilihan yang paling tepat karena merupakan satu-satunya opsi yang memuat seluruh lima langkah esensial (1, 2, 3, 4, 6) secara lengkap tanpa menyertakan langkah pengecoh nomor 5, sehingga jauh lebih valid dibandingkan opsi lain yang kehilangan langkah esensial atau menyertakan langkah kontrol yang tidak relevan.\n\n\n➤ KESIMPULAN\n\nUrutan langkah percobaan yang benar adalah opsi A.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena memuat seluruh langkah esensial (1, 2, 3, 4, 6) secara lengkap dan tidak menyertakan langkah pengecoh nomor 5, sekalipun urutan pemanasan dan pereaksian tidak sepenuhnya ideal secara teori.\n• Opsi B ── SALAH, karena tidak menyertakan langkah 4 yang merupakan langkah inti pereaksian kalsium karbonat dengan HCl, serta menyertakan langkah pengecoh nomor 5.\n• Opsi C ── SALAH, karena tidak menyertakan langkah 6 sehingga waktu reaksi tidak pernah diamati dan dicatat, serta menyertakan langkah pengecoh nomor 5, dan langkah 4 diletakkan sebelum langkah 2 yang tidak logis karena reaksi tidak mungkin dilakukan sebelum HCl diambil.\n• Opsi D ── SALAH, karena tidak menyertakan langkah 6, menyertakan langkah pengecoh nomor 5, serta langkah 4 diletakkan sebelum langkah 2 yang tidak logis.\n• Opsi E ── SALAH, karena langkah 6 diletakkan di awal urutan sebelum pencampuran bahan dilakukan, yang tidak mungkin menghasilkan data waktu reaksi yang valid, serta menyertakan langkah pengecoh nomor 5.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh konsentrasi reaktan dan suhu sistem. Urutan kerja eksperimen yang valid harus menyusun persiapan reaktan, pengkondisian suhu, pencampuran, hingga pengukuran waktu reaksi yang presisi tanpa langkah-langkah tidak relevan."
  },
  {
    id: 19,
    text: "### Uji Reaksi Cangkang Telur sebagai Konteks Laju Reaksi\n\nCangkang telur tersusun dari kalsium karbonat (CaCO₃). Dalam kehidupan sehari-hari, larutan asam cuka (CH₃COOH) yang bersifat asam lemah dapat melarutkan cangkang telur melalui reaksi kimia berikut:\nCaCO₃(s) + 2CH₃COOH(aq) → Ca(CH₃COO)₂(aq) + CO₂(g) + H₂O(l)\n\nMunculnya gelembung gas CO₂ menandakan bahwa reaksi sedang berlangsung dan laju reaksi dapat diamati dari kecepatan pembentukan gelembung tersebut. Seorang siswa ingin menyelidiki laju reaksi antara cangkang telur dan asam cuka melalui percobaan. Berikut adalah langkah-langkah percobaan yang disediakan dalam keadaan acak:\n1. Menyiapkan sebutir telur mentah yang belum direbus, kemudian memecahkan telur untuk mengambil cangkangnya dan membersihkannya.\n2. Memasukkan cangkang telur ke dalam gelas kimia 250 mL.\n3. Menuangkan larutan asam cuka 20% sebanyak 50 mL ke dalam gelas kimia yang berisi cangkang telur.\n4. Meletakkan gelas kimia di atas pemanas spiritus untuk memanaskan campuran.\n5. Mengamati dan mencatat waktu yang dibutuhkan hingga terlihat gelembung gas CO₂ dan perubahan pada permukaan cangkang telur.\n\nLangkah kerja yang tepat untuk menyelidiki laju reaksi antara cangkang telur dan larutan asam cuka adalah ....",
    options: [
      {
        key: "A",
        text: "1, 2, 3, 5"
      },
      {
        key: "B",
        text: "1, 2, 3"
      },
      {
        key: "C",
        text: "3, 4, 5"
      },
      {
        key: "D",
        text: "3, 2, 5"
      },
      {
        key: "E",
        text: "4, 5, 1"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Eksperimen bertujuan menyelidiki laju reaksi antara cangkang telur (CaCO₃) dengan larutan asam cuka (CH₃COOH).\n• Cangkang telur mengandung kalsium karbonat yang bereaksi dengan asam cuka menghasilkan gas karbon dioksida, sesuai persamaan CaCO₃(s) + 2CH₃COOH(aq) → Ca(CH₃COO)₂(aq) + CO₂(g) + H₂O(l).\n• Laju reaksi diamati dari kecepatan pembentukan gelembung gas CO₂.\n• Tersedia 5 langkah percobaan dalam keadaan acak, yaitu menyiapkan cangkang telur, memasukkan cangkang telur ke dalam gelas kimia, menuangkan larutan asam cuka, memanaskan campuran menggunakan pemanas spiritus, serta mengamati dan mencatat waktu hingga terlihat gelembung gas dan perubahan permukaan cangkang telur.\n\n\n➤ DITANYA\n\nLangkah kerja yang tepat dan logis untuk menyelidiki laju reaksi antara cangkang telur dan larutan asam cuka.\n\n\n➤ DIJAWAB\n\nLangkah 1 merupakan tahap persiapan sampel, yaitu menyiapkan reaktan padat berupa cangkang telur dengan memecahkan telur mentah yang belum direbus, memisahkan isi telur, kemudian membersihkan cangkang agar bebas dari sisa putih atau kuning telur yang dapat menghalangi reaksi. Langkah 2 merupakan tahap penempatan sampel, yaitu menempatkan cangkang telur yang telah bersih ke dalam gelas kimia 250 mL. Langkah 3 merupakan tahap mereaksikan, yaitu menuangkan larutan asam cuka 20% sebanyak 50 mL ke dalam gelas kimia yang sudah berisi cangkang telur, menandai dimulainya reaksi secara nyata. Langkah 5 merupakan tahap pengamatan dan pengukuran, yaitu mengamati munculnya gelembung gas CO₂ dan mencatat waktu yang dibutuhkan hingga reaksi menunjukkan tanda signifikan menggunakan stopwatch, sekaligus mengamati perubahan fisik pada permukaan cangkang telur.\n\nLangkah 4, yaitu memanaskan campuran, tidak diperlukan dalam eksperimen ini karena tujuan percobaan adalah menyelidiki reaksi dasar antara cangkang telur dan asam cuka pada kondisi standar, bukan menguji pengaruh suhu terhadap laju reaksi. Pemanasan yang tidak terkontrol juga berisiko menguapkan asam cuka sehingga konsentrasinya berubah selama reaksi berlangsung.\n\nDengan demikian, urutan langkah kerja yang tepat dan lengkap adalah 1, 2, 3, dan 5.\n\n\n➤ KESIMPULAN\n\nUrutan langkah kerja yang tepat adalah opsi A, yaitu 1, 2, 3, 5.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena mencakup seluruh tahapan penting mulai dari persiapan reaktan, pencampuran, hingga pengamatan waktu reaksi secara logis tanpa melibatkan pemanasan yang tidak relevan dengan tujuan percobaan.\n• Opsi B ── SALAH, karena hanya memuat persiapan dan pencampuran yaitu langkah 1, 2, 3, tanpa tahap pengamatan dan pencatatan waktu pada langkah 5 yang merupakan inti pengukuran laju reaksi.\n• Opsi C ── SALAH, karena tidak menyertakan langkah persiapan cangkang telur pada langkah 1 dan 2, serta menyertakan langkah pemanasan pada langkah 4 yang tidak diperlukan.\n• Opsi D ── SALAH, karena urutan langkahnya tidak logis dengan menuangkan asam cuka terlebih dahulu sebelum memasukkan cangkang telur, serta mengabaikan langkah persiapan cangkang telur pada langkah 1.\n• Opsi E ── SALAH, karena memulai percobaan dari pemanasan sebelum reaktan disiapkan dan dicampur, sehingga urutannya tidak logis secara keseluruhan.",
    supportingMaterial: "Eksperimen laju reaksi memerlukan persiapan sampel yang bersih, pencampuran reaktan yang tepat, serta pengukuran waktu reaksi secara konsisten. Langkah pemanasan hanya digunakan bila ingin menguji variabel suhu."
  },
  {
    id: 20,
    text: "### Percobaan Efektivitas Obat Maag Berdasarkan Bentuk Sediaan\n\nSeorang apoteker ingin mengetahui perbedaan kecepatan kerja obat maag yang tersedia dalam tiga bentuk sediaan: serbuk, cair, dan tablet kepingan. Obat maag umumnya mengandung senyawa basa seperti Mg(OH)₂ atau Al(OH)₃ yang bekerja dengan cara menetralisasi asam lambung (HCl) melalui reaksi:\nMg(OH)₂(s) + 2HCl(aq) → MgCl₂(aq) + 2H₂O(l)\n\nUntuk menentukan bentuk sediaan obat maag mana yang paling cepat bereaksi dengan asam lambung (direpresentasikan oleh larutan HCl 0,1 M), apoteker tersebut merancang sebuah eksperimen. Berikut adalah daftar langkah kerja yang tersedia (belum berurutan):\n1. Menyiapkan obat maag dalam tiga bentuk sediaan: serbuk, cair, dan tablet kepingan dengan massa atau volume yang setara.\n2. Mengaduk masing-masing campuran selama 30 detik, kemudian mendiamkannya.\n3. Mereaksikan masing-masing sediaan obat maag dengan larutan HCl 0,1 M sebanyak 10 mL di dalam gelas kimia terpisah.\n4. Mereaksikan masing-masing sediaan obat maag dengan larutan NaOH.\n5. Mereaksikan masing-masing sediaan obat maag dengan aquades (air murni) dan mengamati perubahannya.\n6. Memanaskan larutan hingga suhu 60°C untuk mempercepat reaksi.\n\nDari langkah-langkah di atas, urutan langkah percobaan yang tepat dan relevan untuk menentukan efektivitas obat maag berdasarkan perbedaan luas permukaan bentuk sediaan adalah ....",
    options: [
      {
        key: "A",
        text: "1, 3, 2"
      },
      {
        key: "B",
        text: "1, 4, 2"
      },
      {
        key: "C",
        text: "1, 3, 5"
      },
      {
        key: "D",
        text: "1, 5, 2"
      },
      {
        key: "E",
        text: "1, 6, 5"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Eksperimen bertujuan menentukan efektivitas obat maag berdasarkan perbedaan luas permukaan bentuk sediaan, yaitu serbuk, cair, dan tablet kepingan.\n• Obat maag mengandung senyawa basa seperti Mg(OH)₂ atau Al(OH)₃, yang bekerja menetralisasi asam lambung melalui reaksi Mg(OH)₂(s) + 2HCl(aq) → MgCl₂(aq) + 2H₂O(l).\n• Larutan asam lambung direpresentasikan oleh larutan HCl 0,1 M.\n• Tersedia 6 langkah kerja acak, yaitu menyiapkan tiga bentuk sediaan obat maag, mengaduk campuran selama 30 detik lalu mendiamkannya, mereaksikan sediaan dengan HCl 0,1 M, mereaksikan sediaan dengan NaOH, mereaksikan sediaan dengan aquades, dan memanaskan larutan hingga 60°C.\n\n\n➤ DITANYA\n\nUrutan langkah percobaan yang tepat dan relevan untuk menentukan efektivitas obat maag berdasarkan perbedaan luas permukaan bentuk sediaan.\n\n\n➤ DIJAWAB\n\nLangkah 1 merupakan tahap persiapan sediaan, yaitu menyiapkan obat maag dalam tiga bentuk berbeda dengan massa atau volume yang setara agar diperoleh kondisi awal yang terkontrol. Langkah 3 merupakan tahap mereaksikan, yaitu mereaksikan masing-masing sediaan dengan larutan HCl 0,1 M sebanyak 10 mL di dalam gelas kimia terpisah, karena hanya HCl yang merepresentasikan asam lambung sesuai konteks soal. Langkah 2 merupakan tahap homogenisasi dan observasi, yaitu mengaduk campuran yang telah terbentuk pada langkah sebelumnya selama 30 detik, kemudian mendiamkannya untuk mengamati kecepatan penetralan pada masing-masing bentuk sediaan.\n\nLangkah 4, yaitu mereaksikan obat maag dengan NaOH, tidak relevan karena NaOH merupakan basa kuat sehingga tidak akan bereaksi menetralisasi obat maag yang juga bersifat basa. Langkah 5, yaitu mereaksikan obat maag dengan aquades, tidak relevan karena aquades bersifat netral dan tidak merepresentasikan asam lambung. Langkah 6, yaitu memanaskan larutan hingga 60°C, tidak diperlukan karena variabel bebas yang diuji adalah luas permukaan, bukan suhu, dan suhu tersebut juga tidak mencerminkan kondisi lambung manusia yang berkisar pada suhu tubuh normal.\n\nDengan demikian, urutan langkah kerja yang tepat, relevan, dan runtut adalah 1, 3, dan 2.\n\n\n➤ KESIMPULAN\n\nUrutan langkah kerja yang tepat adalah opsi A, yaitu 1, 3, 2.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena memuat urutan persiapan sediaan pada langkah 1, mereaksikan dengan HCl sebagai model asam lambung pada langkah 3, dan proses homogenisasi serta observasi pada langkah 2 secara logis dan runtut.\n• Opsi B ── SALAH, karena mereaksikan obat maag dengan larutan NaOH pada langkah 4 yang sama-sama bersifat basa, sehingga tidak terjadi reaksi penetralan.\n• Opsi C ── SALAH, karena melibatkan pereaksian dengan aquades pada langkah 5 yang tidak merepresentasikan fungsi penetralan asam lambung, serta tidak memuat langkah homogenisasi dan observasi pada langkah 2.\n• Opsi D ── SALAH, karena mereaksikan obat maag dengan aquades pada langkah 5, bukan dengan HCl, sehingga tidak relevan dengan mekanisme kerja obat maag.\n• Opsi E ── SALAH, karena melibatkan pemanasan berlebih hingga 60°C pada langkah 6 yang tidak relevan dengan variabel luas permukaan, serta mereaksikan dengan aquades pada langkah 5.",
    supportingMaterial: "Efektivitas obat maag dipengaruhi oleh bentuk sediaan (luas permukaan bidang sentuh). Semakin halus bentuk sediaan (serbuk > tablet), semakin besar luas permukaan sentuhnya, sehingga reaksi penetralan asam lambung (HCl) berlangsung lebih cepat. Pengkondisian variabel kontrol dan pereaksi yang tepat (HCl, bukan NaOH atau aquades) sangat penting untuk menjaga validitas percobaan."
  },
  {
    id: 21,
    text: "### Reaksi brominasi aseton merupakan reaksi yang dikatalisis oleh asam.\n\nDalam reaksi ini, ion H⁺ berperan sebagai katalis yang mempercepat reaksi namun tidak habis bereaksi. Meskipun berfungsi sebagai katalis, ion H⁺ terlibat dalam tahap penentu laju (*rate determining step*), sehingga konsentrasinya tetap muncul dalam persamaan laju reaksi dan memiliki orde reaksi tertentu.\n\nPersamaan reaksi:\nCH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq)\n\nData percobaan laju reaksi:\n\n| Percobaan | [CH₃COCH₃] (M) | [Br₂] (M) | [H⁺] (M) | Laju Reaksi (M s⁻¹) |\n| :---: | :---: | :---: | :---: | :---: |\n| 1 | 0,30 | 0,050 | 0,050 | 5,7 × 10⁻⁵ |\n| 2 | 0,30 | 0,10 | 0,050 | 5,7 × 10⁻⁵ |\n| 3 | 0,30 | 0,050 | 0,10 | 1,2 × 10⁻⁴ |\n| 4 | 0,30 | 0,050 | 0,010 | 1,0 × 10⁻⁵ |\n| 5 | 0,40 | 0,050 | 0,050 | 7,6 × 10⁻⁵ |\n\n*(sumber: Raymond Chang & Kenneth A. Goldsby, 2016, Chemistry Twelfth Edition)*\n\nBerdasarkan data percobaan di atas, perhatikan pernyataan berikut!\nI. Orde reaksi terhadap Br₂ adalah nol, karena laju reaksi tetap meskipun konsentrasi Br₂ dinaikkan dua kali lipat (percobaan 1 dan 2).\nII. Orde reaksi terhadap CH₃COCH₃ adalah 1, karena kenaikan konsentrasi aseton dari 0,30 M menjadi 0,40 M diikuti kenaikan laju reaksi yang sebanding (percobaan 1 dan 5).\nIII. Orde total reaksi brominasi aseton adalah 2, diperoleh dari penjumlahan orde terhadap aseton, bromin, dan ion H⁺.\nIV. Ion H⁺ tetap memiliki orde reaksi (bukan nol) karena terlibat langsung dalam tahap penentu laju reaksi, meskipun ia berfungsi sebagai katalis.\n\nPernyataan yang benar adalah ....",
    options: [
      {
        key: "A",
        text: "(I) dan (II) saja"
      },
      {
        key: "B",
        text: "(I), (II), dan (III)"
      },
      {
        key: "C",
        text: "(II) dan (III) saja"
      },
      {
        key: "D",
        text: "(I), (III), dan (IV)"
      },
      {
        key: "E",
        text: "Semua pernyataan (I), (II), (III), dan (IV) benar"
      }
    ],
    correctAnswer: "E",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi brominasi aseton merupakan reaksi yang dikatalisis oleh asam, mengikuti persamaan CH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq).\n• Ion H⁺ berperan sebagai katalis yang mempercepat reaksi namun tidak habis bereaksi. Meskipun berfungsi sebagai katalis, ion H⁺ terlibat dalam tahap penentu laju reaksi (rate determining step), yaitu tahap protonasi dan enolisasi aseton, sehingga konsentrasinya tetap muncul dalam persamaan hukum laju reaksi.\n• Pada Percobaan 1, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 5,7 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 2, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,10 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 5,7 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 3, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,10 M, dengan laju reaksi 1,2 × 10⁻⁴ M s⁻¹.\n• Pada Percobaan 4, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,010 M, dengan laju reaksi 1,0 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 5, konsentrasi CH₃COCH₃ sebesar 0,40 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 7,6 × 10⁻⁵ M s⁻¹.\n\n\n➤ DITANYA\n\nKebenaran pernyataan I, II, III, dan IV mengenai orde reaksi dan peran katalis berdasarkan data percobaan.\n\n\n➤ DIJAWAB\n\nKonsep dasar yang digunakan\n\nOrde reaksi terhadap suatu zat dicari dengan membandingkan dua percobaan yang konsentrasi zat lainnya dibuat konstan, sehingga hanya konsentrasi zat yang diselidiki yang berubah. Jika konsentrasi zat tersebut dinaikkan sebanyak a kali dan menyebabkan laju reaksi naik sebanyak b kali, maka hubungan antara keduanya adalah:\n\naⁿ = b\n\ndengan n adalah orde reaksi terhadap zat tersebut. Nilai n dicari dengan cara mencoba angka bulat sederhana, yaitu 0, 1, atau 2, yang jika dimasukkan ke rumus tersebut menghasilkan nilai yang mendekati b.\n\n1. Orde reaksi terhadap Br₂\n\nDibandingkan Percobaan 1 dan 2, di mana konsentrasi CH₃COCH₃ dan H⁺ dijaga tetap, sedangkan konsentrasi Br₂ diubah.\n\n**Langkah 1: Menentukan perubahan konsentrasi Br₂**\n[Br₂]₂ / [Br₂]₁ = 0,10 / 0,050 = 2\n*Artinya konsentrasi Br₂ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₂ / v₁ = (5,7 × 10⁻⁵) / (5,7 × 10⁻⁵) = 1\n*Artinya laju reaksi tidak berubah sama sekali, meskipun konsentrasi Br₂ dinaikkan.*\n\n**Langkah 3: Menentukan orde reaksi (n)**\n(2)ⁿ = 1  =>  n = 0\n*Maka orde reaksi terhadap Br₂ adalah 0.* Artinya, perubahan konsentrasi Br₂ sama sekali tidak mempengaruhi kecepatan reaksi. Hal ini menunjukkan bahwa Br₂ bereaksi cepat pada tahap setelah tahap penentu laju, bukan pada tahap yang menentukan kecepatan keseluruhan reaksi. Pernyataan I benar.\n\n2. Orde reaksi terhadap CH₃COCH₃\n\nDibandingkan Percobaan 1 dan 5, di mana konsentrasi Br₂ dan H⁺ dijaga tetap, sedangkan konsentrasi CH₃COCH₃ diubah.\n\n**Langkah 1: Menentukan perubahan konsentrasi aseton**\n[CH₃COCH₃]₅ / [CH₃COCH₃]₁ = 0,40 / 0,30 = 1,33\n*Artinya konsentrasi aseton dinaikkan 1,33 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₅ / v₁ = (7,6 × 10⁻⁵) / (5,7 × 10⁻⁵) = 1,33\n*Artinya laju reaksi juga naik 1,33 kali.*\n\n**Langkah 3: Menentukan orde reaksi (n)**\n(1,33)ⁿ = 1,33  =>  n = 1\n*Maka orde reaksi terhadap CH₃COCH₃ adalah 1.* Artinya, kenaikan konsentrasi aseton menyebabkan kenaikan laju reaksi secara sebanding. Hal ini menunjukkan bahwa aseton terlibat dalam tahap penentu laju reaksi, yaitu tahap protonasi aseton menjadi bentuk enol. Pernyataan II benar.\n\n3. Orde reaksi terhadap H⁺\n\nDibandingkan Percobaan 1 dan 3, di mana konsentrasi CH₃COCH₃ dan Br₂ dijaga tetap, sedangkan konsentrasi H⁺ diubah.\n\n**Langkah 1: Menentukan perubahan konsentrasi H⁺**\n[H⁺]₃ / [H⁺]₁ = 0,10 / 0,050 = 2\n*Artinya konsentrasi H⁺ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₃ / v₁ = (1,2 × 10⁻⁴) / (5,7 × 10⁻⁵) ≈ 2,1\n*Artinya laju reaksi naik sekitar 2,1 kali.*\n\n**Langkah 3: Menentukan orde reaksi (n)**\n(2)ⁿ ≈ 2,1  =>  n = 1\n*Maka orde reaksi terhadap H⁺ adalah 1.*\n\nSebagai pembanding tambahan, orde H⁺ juga dapat diperiksa menggunakan Percobaan 1 dan 4, di mana konsentrasi CH₃COCH₃ dan Br₂ juga dijaga tetap.\n\n**Langkah 1: Menentukan perubahan konsentrasi H⁺ (Pembanding Alternatif)**\n[H⁺]₁ / [H⁺]₄ = 0,050 / 0,010 = 5\n*Artinya konsentrasi H⁺ dinaikkan 5 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₁ / v₄ = (5,7 × 10⁻⁵) / (1,0 × 10⁻⁵) = 5,7\n*Artinya laju reaksi naik 5,7 kali.*\n\n**Langkah 3: Menentukan orde reaksi (n)**\n(5)ⁿ ≈ 5,7  =>  n = 1\n*Hasil ini memvalidasi bahwa orde reaksi terhadap H⁺ adalah 1.*\n\nKedua perbandingan ini, yaitu Percobaan 1 dan 3 serta Percobaan 1 dan 4, sama-sama menunjukkan bahwa orde reaksi terhadap H⁺ adalah 1.\n\n4. Orde total reaksi\n\nOrde total reaksi merupakan penjumlahan orde reaksi terhadap setiap zat yang terlibat, yaitu:\n\nOrde total = Orde CH₃COCH₃ + Orde Br₂ + Orde H⁺\nOrde total = 1 + 0 + 1 = 2\n\nDengan demikian, hukum laju reaksi untuk reaksi ini dapat dituliskan sebagai v = k[CH₃COCH₃][H⁺], tanpa melibatkan konsentrasi Br₂ karena orde reaksinya nol. Pernyataan III benar.\n\n5. Analisis peran H⁺ sebagai katalis\n\nSecara definisi, katalis adalah zat yang mempercepat laju reaksi tanpa mengalami perubahan jumlah secara neto pada akhir reaksi, karena katalis akan terbentuk kembali setelah terlibat dalam mekanisme reaksi. Meskipun demikian, jika katalis terlibat dalam tahap penentu laju reaksi, konsentrasinya tetap akan muncul dalam persamaan hukum laju dan memiliki orde reaksi tertentu.\n\nPada reaksi ini, H⁺ terlibat dalam tahap protonasi aseton, yang merupakan tahap lambat dan menentukan kecepatan keseluruhan reaksi. Oleh karena itu, sebagaimana telah dibuktikan melalui perhitungan pada poin 3, konsentrasi H⁺ memiliki orde reaksi satu, bukan nol. Pernyataan IV benar.\n\nKarena pernyataan I, II, III, dan IV semuanya terbukti benar berdasarkan data percobaan dan sesuai dengan prinsip kinetika reaksi terkatalisis, maka jawaban yang tepat adalah seluruh pernyataan tersebut benar.\n\n\n➤ KESIMPULAN\n\nPernyataan yang benar adalah opsi E.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── SALAH, karena hanya menyatakan pernyataan I dan II benar, padahal pernyataan III dan IV juga terbukti benar secara ilmiah.\n• Opsi B ── SALAH, karena mengabaikan kebenaran pernyataan IV yang menjelaskan keterlibatan katalis dalam hukum laju reaksi.\n• Opsi C ── SALAH, karena mengabaikan kebenaran pernyataan I yang membuktikan orde nol terhadap bromin.\n• Opsi D ── SALAH, karena mengabaikan kebenaran pernyataan II yang membuktikan orde satu terhadap aseton.\n• Opsi E ── BENAR, karena seluruh perhitungan dari data percobaan serta tinjauan konsep mengenai peran katalis H⁺ membuktikan bahwa pernyataan I, II, III, dan IV semuanya valid, dan hasil ini konsisten dengan mekanisme reaksi brominasi aseton yang dikatalisis asam, di mana tahap penentu laju melibatkan protonasi aseton, bukan reaksi langsung dengan Br₂.",
    supportingMaterial: "Katalis dapat mempercepat laju reaksi dengan cara menurunkan energi aktivasi jalannya reaksi. Pada reaksi brominasi aseton yang dikatalisis asam, ion H⁺ bertindak sebagai katalis yang terlibat dalam tahap penentu laju (rate determining step) sehingga ia muncul dalam hukum laju reaksi dan memiliki orde reaksi bukan nol."
  },
  {
    id: 22,
    text: "### Reaksi brominasi aseton merupakan salah satu contoh reaksi yang dikatalisis oleh asam.\n\nDalam reaksi ini, ion H⁺ berperan sebagai katalis yang mempercepat reaksi tetapi tidak habis bereaksi.\n\nPersamaan reaksi brominasi aseton ditunjukkan sebagai berikut:\nCH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq)\n\nReaksi ini melibatkan aseton (CH₃COCH₃), bromin (Br₂), dan katalis ion hidrogen (H⁺). Hasil eksperimen laju reaksi ditunjukkan dalam tabel berikut:\n\n| Percobaan | [CH₃COCH₃] (M) | [Br₂] (M) | [H⁺] (M) | Laju Reaksi (M s⁻¹) |\n| :---: | :---: | :---: | :---: | :---: |\n| 1 | 0,30 | 0,050 | 0,050 | 5,7 × 10⁻⁵ |\n| 2 | 0,30 | 0,10 | 0,050 | 5,7 × 10⁻⁵ |\n| 3 | 0,30 | 0,050 | 0,10 | 1,2 × 10⁻⁴ |\n| 4 | 0,30 | 0,050 | 0,010 | 1,0 × 10⁻⁵ |\n| 5 | 0,40 | 0,050 | 0,050 | 7,6 × 10⁻⁵ |\n\n*Sumber: Raymond Chang dan Kenneth A. Goldsby, 2016, Chemistry Twelfth Edition*\n\nBerdasarkan data percobaan, perhatikan pernyataan berikut terkait faktor yang mempengaruhi laju reaksi brominasi aseton!\nI. Ion H⁺ mempengaruhi laju reaksi karena perubahan konsentrasi H⁺ menyebabkan perubahan laju yang signifikan.\nII. Peningkatan konsentrasi Br₂ tidak mempengaruhi laju reaksi karena orde reaksi terhadap Br₂ bernilai nol.\nIII. Konsentrasi aseton yang lebih tinggi menyebabkan laju reaksi meningkat sesuai orde reaksinya.\nIV. Ion H⁺ tidak mempengaruhi laju reaksi karena tidak habis bereaksi selama reaksi berlangsung.\n\nPernyataan yang benar adalah ....",
    options: [
      {
        key: "A",
        text: "(I), (II), dan (III) saja"
      },
      {
        key: "B",
        text: "(I) dan (II) saja"
      },
      {
        key: "C",
        text: "(II), (III), dan (IV) saja"
      },
      {
        key: "D",
        text: "(I), (III), dan (IV) saja"
      },
      {
        key: "E",
        text: "Semua pernyataan benar"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi brominasi aseton merupakan reaksi yang dikatalisis oleh asam, mengikuti persamaan CH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq).\n• Ion H⁺ berperan sebagai katalis yang mempercepat reaksi namun tidak habis bereaksi.\n• Pada Percobaan 1, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 5,7 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 2, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,10 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 5,7 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 3, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,10 M, dengan laju reaksi 1,2 × 10⁻⁴ M s⁻¹.\n• Pada Percobaan 4, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,010 M, dengan laju reaksi 1,0 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 5, konsentrasi CH₃COCH₃ sebesar 0,40 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 7,6 × 10⁻⁵ M s⁻¹.\n\n\n➤ DITANYA\n\nPernyataan yang benar di antara I, II, III, dan IV terkait faktor yang mempengaruhi laju reaksi brominasi aseton berdasarkan data percobaan.\n\n\n➤ DIJAWAB\n\n1. Analisis Pernyataan I (Pengaruh Ion H⁺)\n\nDibandingkan Percobaan 1 dan 3, di mana konsentrasi CH₃COCH₃ dan Br₂ dijaga tetap.\n\nRasio konsentrasi H⁺:\n([H⁺]₃ / [H⁺]₁) = (0,10 / 0,050) = 2\n\nRasio laju reaksi:\n(v₃ / v₁) ≈ (1,2 × 10⁻⁴ / 5,7 × 10⁻⁵) ≈ 2,1\n\nKarena 2¹ = 2 mendekati rasio laju 2,1, orde reaksi terhadap H⁺ adalah 1.\n\nSebagai pembanding, dibandingkan pula Percobaan 1 dan 4:\n\nRasio konsentrasi H⁺:\n([H⁺]₁ / [H⁺]₄) = (0,050 / 0,010) = 5\n\nRasio laju reaksi:\n(v₁ / v₄) = (5,7 × 10⁻⁵ / 1,0 × 10⁻⁵) = 5,7\n\nKarena 5¹ = 5 mendekati rasio laju 5,7, hasil ini mengonfirmasi bahwa orde reaksi terhadap H⁺ adalah 1.\n\nKarena perubahan konsentrasi H⁺ terbukti menyebabkan perubahan laju reaksi secara signifikan dan sebanding, ion H⁺ terbukti mempengaruhi laju reaksi. Pernyataan I benar.\n\n2. Analisis Pernyataan II (Pengaruh Konsentrasi Br₂)\n\nDibandingkan Percobaan 1 dan 2, di mana konsentrasi CH₃COCH₃ dan H⁺ dijaga tetap sedangkan konsentrasi Br₂ dinaikkan dua kali lipat.\n\nRasio konsentrasi Br₂:\n([Br₂]₂ / [Br₂]₁) = (0,10 / 0,050) = 2\n\nRasio laju reaksi:\n(v₂ / v₁) = (5,7 × 10⁻⁵ / 5,7 × 10⁻⁵) = 1\n\nKarena 2⁰ = 1 sesuai dengan rasio laju yang tidak berubah, orde reaksi terhadap Br₂ adalah 0. Karena orde reaksi terhadap Br₂ bernilai nol, peningkatan konsentrasi Br₂ tidak mempengaruhi laju reaksi. Pernyataan II benar.\n\n3. Analisis Pernyataan III (Pengaruh Konsentrasi Aseton)\n\nDibandingkan Percobaan 1 dan 5, di mana konsentrasi Br₂ dan H⁺ dijaga tetap sedangkan konsentrasi CH₃COCH₃ dinaikkan dari 0,30 M menjadi 0,40 M.\n\nRasio konsentrasi aseton:\n([CH₃COCH₃]₅ / [CH₃COCH₃]₁) ≈ (0,40 / 0,30) ≈ 1,33\n\nRasio laju reaksi:\n(v₅ / v₁) ≈ (7,6 × 10⁻⁵ / 5,7 × 10⁻⁵) ≈ 1,33\n\nKarena 1,33¹ = 1,33 sesuai dengan rasio laju yang diperoleh, orde reaksi terhadap aseton adalah 1. Karena kenaikan konsentrasi aseton diikuti kenaikan laju reaksi secara sebanding, peningkatan konsentrasi aseton menyebabkan laju reaksi meningkat sesuai orde reaksinya. Pernyataan III benar.\n\n4. Analisis Pernyataan IV (Sifat Ion H⁺ sebagai Katalis)\n\nKatalis didefinisikan sebagai zat yang mempercepat laju reaksi tanpa mengalami perubahan jumlah secara neto pada akhir reaksi, karena katalis terbentuk kembali setelah terlibat dalam mekanisme reaksi. Namun demikian, \"tidak habis bereaksi\" berbeda dengan \"tidak mempengaruhi laju reaksi\". Sebagaimana dibuktikan pada poin 1, ion H⁺ terlibat langsung dalam tahap penentu laju reaksi, yaitu tahap protonasi aseton, sehingga perubahan konsentrasinya tetap mempengaruhi kecepatan laju reaksi secara nyata dan memiliki orde reaksi satu, bukan nol. Oleh karena itu, pernyataan yang menyatakan H⁺ tidak mempengaruhi laju reaksi hanya karena ia tidak habis bereaksi adalah keliru. Pernyataan IV salah.\n\n\n➤ KESIMPULAN\n\nPernyataan yang benar adalah opsi A, yaitu (I), (II), dan (III) saja.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena pernyataan I, II, dan III terbukti tepat berdasarkan perhitungan data eksperimen dan prinsip kinetika kimia, sedangkan pernyataan IV keliru dalam menafsirkan peran katalis.\n• Opsi B ── SALAH, karena mengabaikan pernyataan III yang juga bernilai benar, yaitu laju reaksi meningkat seiring kenaikan konsentrasi aseton.\n• Opsi C ── SALAH, karena menyertakan pernyataan IV yang keliru secara teoretis dan tidak sesuai dengan hasil perhitungan data eksperimen.\n• Opsi D ── SALAH, karena menyertakan pernyataan IV yang keliru dan mengabaikan pernyataan II yang benar mengenai orde nol terhadap Br₂.\n• Opsi E ── SALAH, karena pernyataan IV terbukti tidak tepat, sehingga tidak seluruh pernyataan bernilai benar.",
    supportingMaterial: "Katalis mempercepat laju reaksi tetapi tidak habis bereaksi secara neto. Pada reaksi brominasi aseton, katalis H⁺ terlibat dalam tahap penentu laju sehingga perubahan konsentrasinya mempengaruhi laju reaksi secara nyata (memiliki orde reaksi bukan nol), sedangkan Br₂ memiliki orde reaksi nol karena konsentrasinya tidak mempengaruhi laju reaksi."
  },
  {
    id: 23,
    text: "### Reaksi brominasi aseton merupakan salah satu contoh reaksi yang dikatalisis oleh asam.\n\nDalam reaksi ini, ion H⁺ berperan sebagai katalis yang mempercepat reaksi tetapi tidak habis bereaksi.\n\nPersamaan reaksi brominasi aseton ditunjukkan sebagai berikut:\nCH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq)\n\nReaksi ini melibatkan aseton (CH₃COCH₃), bromin (Br₂), dan katalis ion hidrogen (H⁺). Hasil eksperimen laju reaksi ditunjukkan dalam tabel berikut:\n\n| Percobaan | [CH₃COCH₃] (M) | [Br₂] (M) | [H⁺] (M) | Laju Reaksi (M s⁻¹) |\n| :---: | :---: | :---: | :---: | :---: |\n| 1 | 0,30 | 0,050 | 0,050 | 5,7 × 10⁻⁵ |\n| 2 | 0,30 | 0,10 | 0,050 | 5,7 × 10⁻⁵ |\n| 3 | 0,30 | 0,050 | 0,10 | 1,2 × 10⁻⁴ |\n| 4 | 0,30 | 0,050 | 0,010 | 1,0 × 10⁻⁵ |\n| 5 | 0,40 | 0,050 | 0,050 | 7,6 × 10⁻⁵ |\n\n*Sumber: Raymond Chang dan Kenneth A. Goldsby, 2016, Chemistry Twelfth Edition*\n\nPerhatikan pernyataan berikut terkait peran ion H⁺ dalam reaksi brominasi aseton!\nI. Penurunan konsentrasi H⁺ menyebabkan laju reaksi menurun karena ion H⁺ berperan mempercepat pembentukan intermediat reaksi.\nII. Peningkatan konsentrasi H⁺ menyebabkan laju reaksi meningkat sehingga ion H⁺ berfungsi sebagai katalis.\nIII. Ion H⁺ mempercepat reaksi tanpa mengalami perubahan permanen pada akhir reaksi.\nIV. Karena orde reaksi terhadap Br₂ adalah nol, maka Br₂ tidak terlibat dalam mekanisme reaksi.\n\nPernyataan yang benar adalah ....",
    options: [
      {
        key: "A",
        text: "(I), (II), dan (III) saja"
      },
      {
        key: "B",
        text: "(I) dan (III) saja"
      },
      {
        key: "C",
        text: "(II), (III), dan (IV) saja"
      },
      {
        key: "D",
        text: "(II) dan (IV) saja"
      },
      {
        key: "E",
        text: "Semua pernyataan benar"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi brominasi aseton merupakan reaksi yang dikatalisis oleh asam, mengikuti persamaan CH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq).\n• Ion H⁺ berperan sebagai katalis yang mempercepat reaksi namun tidak habis bereaksi.\n• Pada Percobaan 1, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 5,7 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 2, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,10 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 5,7 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 3, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,10 M, dengan laju reaksi 1,2 × 10⁻⁴ M s⁻¹.\n• Pada Percobaan 4, konsentrasi CH₃COCH₃ sebesar 0,30 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,010 M, dengan laju reaksi 1,0 × 10⁻⁵ M s⁻¹.\n• Pada Percobaan 5, konsentrasi CH₃COCH₃ sebesar 0,40 M, konsentrasi Br₂ sebesar 0,050 M, konsentrasi H⁺ sebesar 0,050 M, dengan laju reaksi 7,6 × 10⁻⁵ M s⁻¹.\n\n\n➤ DITANYA\n\nPernyataan yang benar di antara I, II, III, dan IV terkait peran ion H⁺ dalam reaksi brominasi aseton berdasarkan data percobaan.\n\n\n➤ DIJAWAB\n\n1. Analisis Pernyataan I (Pengaruh Penurunan Konsentrasi H⁺)\n\nDibandingkan Percobaan 1 dan 4, di mana konsentrasi CH₃COCH₃ dan Br₂ dijaga tetap.\n\nRasio konsentrasi H⁺:\n([H⁺]₄ / [H⁺]₁) = (0,010 / 0,050) = 0,2\n\nRasio laju reaksi:\n(v₄ / v₁) ≈ (1,0 × 10⁻⁵ / 5,7 × 10⁻⁵) ≈ 0,175\n\nKarena 0,2¹ = 0,2 mendekati rasio laju 0,175, hasil ini konsisten dengan orde reaksi terhadap H⁺ sama dengan 1. Artinya, saat konsentrasi H⁺ diturunkan menjadi 0,2 kali atau seperlima semula, laju reaksi juga turun sebanding menjadi sekitar 0,175 kali semula.\n\nPenurunan laju reaksi ini terjadi karena ion H⁺ terlibat dalam tahap penentu laju reaksi, yaitu memprotonasi aseton untuk mempercepat pembentukan zat antara berupa enol aseton. Dengan demikian, penurunan konsentrasi H⁺ menurunkan laju reaksi. Pernyataan I benar.\n\n2. Analisis Pernyataan II (Pengaruh Peningkatan Konsentrasi H⁺)\n\nDibandingkan Percobaan 1 dan 3, di mana konsentrasi CH₃COCH₃ dan Br₂ dijaga tetap.\n\nRasio konsentrasi H⁺:\n([H⁺]₃ / [H⁺]₁) = (0,10 / 0,050) = 2\n\nRasio laju reaksi:\n(v₃ / v₁) ≈ (1,2 × 10⁻⁴ / 5,7 × 10⁻⁵) ≈ 2,1\n\nKarena 2¹ = 2 mendekati rasio laju 2,1, hasil ini mengonfirmasi orde reaksi terhadap H⁺ sama dengan 1. Peningkatan laju reaksi seiring bertambahnya konsentrasi H⁺ ini menunjukkan bahwa ion H⁺ berfungsi sebagai katalis aktif yang memfasilitasi jalannya reaksi. Pernyataan II benar.\n\n3. Analisis Pernyataan III (Sifat Ion H⁺ sebagai Katalis)\n\nBerdasarkan definisi kinetika kimia, katalis adalah zat yang berfungsi mempercepat laju reaksi tanpa mengalami perubahan kimia secara permanen pada akhir reaksi, karena katalis dikonsumsi pada tahap awal mekanisme reaksi dan diregenerasi kembali pada tahap akhir. Hal ini sesuai dengan persamaan reaksi brominasi aseton, di mana ion H⁺ tidak dituliskan sebagai reaktan maupun produk, melainkan bertindak sebagai katalis asam yang mempercepat pembentukan zat antara. Pernyataan III benar.\n\n4. Analisis Pernyataan IV (Sifat Orde Reaksi terhadap Br₂)\n\nDibandingkan Percobaan 1 dan 2, di mana konsentrasi CH₃COCH₃ dan H⁺ dijaga tetap sedangkan konsentrasi Br₂ dinaikkan dua kali lipat.\n\nRasio konsentrasi Br₂:\n([Br₂]₂ / [Br₂]₁) = (0,10 / 0,050) = 2\n\nRasio laju reaksi:\n(v₂ / v₁) = (5,7 × 10⁻⁵ / 5,7 × 10⁻⁵) = 1\n\nKarena 2⁰ = 1 sesuai dengan rasio laju yang tidak berubah, orde reaksi terhadap Br₂ adalah 0. Orde nol ini berarti konsentrasi Br₂ tidak memengaruhi kecepatan tahap penentu laju reaksi. Namun, Br₂ tetap terlibat dalam mekanisme reaksi secara keseluruhan, yaitu pada tahap cepat setelah tahap penentu laju berlangsung, untuk membentuk produk CH₃COCH₂Br dan HBr. Oleh karena itu, keliru jika dikatakan Br₂ tidak terlibat dalam mekanisme reaksi hanya karena ordenya nol terhadap laju. Pernyataan IV salah.\n\n\n➤ KESIMPULAN\n\nPernyataan yang benar adalah opsi A, yaitu (I), (II), dan (III) saja.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena pernyataan I, II, dan III terbukti tepat secara eksperimental dan teoretis kinetika kimia, sedangkan pernyataan IV keliru dalam menafsirkan peran Br₂.\n• Opsi B ── SALAH, karena mengabaikan pernyataan II yang juga bernilai benar, yaitu peningkatan konsentrasi katalis H⁺ mempercepat laju reaksi.\n• Opsi C ── SALAH, karena menyertakan pernyataan IV yang keliru secara ilmiah mengenai keterlibatan Br₂ dalam mekanisme reaksi.\n• Opsi D ── SALAH, karena menyertakan pernyataan IV yang salah dan mengabaikan pernyataan I serta III yang benar.\n• Opsi E ── SALAH, karena pernyataan IV terbukti tidak tepat, sehingga tidak seluruh pernyataan bernilai benar.",
    supportingMaterial: "Katalis mempercepat laju reaksi dengan menurunkan energi aktivasi tanpa mengalami perubahan neto secara permanen. Konsentrasi katalis H⁺ mempengaruhi laju secara signifikan (orde 1) karena terlibat pada tahap penentu laju, sedangkan Br₂ memiliki orde nol karena terlibat setelah tahap lambat selesai."
  },
  {
    id: 24,
    text: "### Reaksi brominasi aseton merupakan salah satu contoh reaksi yang dikatalisis oleh asam.\n\nDalam reaksi ini, ion H⁺ berperan sebagai katalis yang mempercepat reaksi tetapi tidak habis bereaksi.\n\nPersamaan reaksi brominasi aseton ditunjukkan sebagai berikut:\nCH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq)\n\nReaksi ini melibatkan aseton (CH₃COCH₃), bromin (Br₂), dan katalis ion hidrogen (H⁺). Hasil eksperimen laju reaksi ditunjukkan dalam tabel berikut:\n\n| Percobaan | [CH₃COCH₃] (M) | [Br₂] (M) | [H⁺] (M) | Laju Reaksi (M s⁻¹) |\n| :---: | :---: | :---: | :---: | :---: |\n| 1 | 0,30 | 0,050 | 0,050 | 5,7 × 10⁻⁵ |\n| 2 | 0,30 | 0,10 | 0,050 | 5,7 × 10⁻⁵ |\n| 3 | 0,30 | 0,050 | 0,10 | 1,2 × 10⁻⁴ |\n| 4 | 0,30 | 0,050 | 0,010 | 1,0 × 10⁻⁵ |\n| 5 | 0,40 | 0,050 | 0,050 | 7,6 × 10⁻⁵ |\n\n*Sumber: Raymond Chang dan Kenneth A. Goldsby, 2016, Chemistry Twelfth Edition*\n\nSeorang siswa merancang percobaan untuk membuktikan bahwa orde reaksi terhadap CH₃COCH₃ adalah 1.\nPerhatikan langkah berikut!\nI. Menyiapkan larutan aseton (CH₃COCH₃) dengan konsentrasi berbeda, sedangkan konsentrasi Br₂ dan H⁺ dibuat tetap.\nII. Menjaga suhu seluruh larutan tetap 25ºC selama percobaan berlangsung.\nIII. Mengukur perubahan konsentrasi Br₂ menggunakan spektrofotometer UV-Vis setiap interval waktu tertentu.\nIV. Menggunakan volume total larutan yang sama pada setiap percobaan agar faktor pengenceran tetap terkontrol.\nV. Memanaskan salah satu campuran reaksi hingga 80ºC untuk mempercepat reaksi.\n\nLangkah yang tepat untuk membuktikan orde reaksi terhadap aseton adalah ....",
    options: [
      {
        key: "A",
        text: "(I), (II), dan (III) saja"
      },
      {
        key: "B",
        text: "(I), (II), (III), dan (IV)"
      },
      {
        key: "C",
        text: "(II), (III), dan (V) saja"
      },
      {
        key: "D",
        text: "(I), (III), dan (V) saja"
      },
      {
        key: "E",
        text: "Semua langkah benar"
      }
    ],
    correctAnswer: "B",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi brominasi aseton merupakan reaksi yang dikatalisis oleh asam, mengikuti persamaan CH₃COCH₃(aq) + Br₂(aq) → CH₃COCH₂Br(aq) + HBr(aq).\n• Seorang siswa merancang percobaan untuk membuktikan bahwa orde reaksi terhadap CH₃COCH₃ adalah 1.\n• Langkah I menyatakan penyiapan larutan aseton dengan konsentrasi berbeda, sedangkan konsentrasi Br₂ dan H⁺ dibuat tetap.\n• Langkah II menyatakan penjagaan suhu seluruh larutan tetap 25°C selama percobaan berlangsung.\n• Langkah III menyatakan pengukuran perubahan konsentrasi Br₂ menggunakan spektrofotometer UV-Vis pada setiap interval waktu tertentu.\n• Langkah IV menyatakan penggunaan volume total larutan yang sama pada setiap percobaan agar faktor pengenceran tetap terkontrol.\n• Langkah V menyatakan pemanasan salah satu campuran reaksi hingga 80°C untuk mempercepat reaksi.\n\n\n➤ DITANYA\n\nLangkah yang tepat untuk membuktikan orde reaksi terhadap aseton di antara langkah I, II, III, IV, dan V.\n\n\n➤ DIJAWAB\n\nUntuk membuktikan orde reaksi terhadap suatu reaktan secara eksperimental, digunakan metode isolasi laju atau metode laju awal, dengan mengontrol seluruh variabel lain agar tetap konstan kecuali variabel yang sedang diuji.\n\nLangkah I tepat, karena untuk mengetahui pengaruh konsentrasi aseton terhadap laju reaksi, konsentrasi aseton harus dijadikan variabel bebas yang diubah-ubah, sementara konsentrasi Br₂ dan H⁺ dijaga tetap sebagai variabel kontrol.\n\nLangkah II tepat, karena laju reaksi sangat dipengaruhi oleh suhu sesuai persamaan Arrhenius. Jika suhu berubah, konstanta laju reaksi ikut berubah, sehingga hubungan murni antara konsentrasi aseton dan laju reaksi tidak dapat ditentukan. Oleh karena itu, suhu harus dijaga konstan pada seluruh rangkaian percobaan.\n\nLangkah III tepat, karena Br₂ berwarna cokelat kemerahan dalam larutan, sedangkan reaktan dan produk lainnya tidak berwarna. Penurunan intensitas warna Br₂ seiring waktu dapat dipantau menggunakan spektrofotometer UV-Vis pada panjang gelombang tertentu untuk menentukan laju reaksi. Meskipun orde reaksi terhadap Br₂ bernilai nol, laju hilangnya Br₂ tetap sebanding dengan laju reaksi keseluruhan karena keterkaitan stoikiometri, sehingga metode ini tetap sah digunakan untuk mengukur laju awal reaksi.\n\nLangkah IV tepat, karena volume total larutan harus dibuat konstan di setiap percobaan. Jika volume total berubah-ubah, konsentrasi akhir reaktan setelah pencampuran akan terpengaruh oleh faktor pengenceran yang berbeda, sehingga menyulitkan penentuan konsentrasi awal yang akurat.\n\nLangkah V keliru, karena memanaskan salah satu campuran reaksi hingga 80°C akan merusak kontrol variabel suhu yang telah ditetapkan pada langkah II. Kenaikan laju reaksi yang teramati pada percobaan tersebut disebabkan oleh kenaikan suhu, bukan semata-mata oleh perubahan konsentrasi aseton, sehingga orde reaksi yang diperoleh menjadi bias dan tidak valid.\n\nDengan demikian, langkah-langkah yang tepat dan valid untuk membuktikan orde reaksi terhadap aseton adalah langkah I, II, III, dan IV.\n\n\n➤ KESIMPULAN\n\nLangkah-langkah yang tepat adalah opsi B, yaitu (I), (II), (III), dan (IV).\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── SALAH, karena tidak menyertakan langkah IV yang juga krusial dalam mengendalikan faktor pengenceran agar konsentrasi awal reaktan tetap terkontrol.\n• Opsi B ── BENAR, karena mencakup seluruh langkah yang tepat secara metodologis, yaitu I, II, III, dan IV, tanpa melibatkan bias suhu pada langkah V.\n• Opsi C ── SALAH, karena menyertakan langkah V yang melanggar prinsip kontrol suhu, serta mengabaikan langkah I yang merupakan variabel bebas utama untuk menguji aseton.\n• Opsi D ── SALAH, karena menyertakan langkah V yang keliru dan mengabaikan langkah II yang mengharuskan suhu tetap konstan pada 25°C.\n• Opsi E ── SALAH, karena langkah V terbukti keliru secara metodologi ilmiah, sehingga tidak seluruh langkah bernilai benar.",
    supportingMaterial: "Dalam penentuan orde reaksi secara eksperimen, variabel bebas (konsentrasi reaktan yang diuji) diubah-ubah, sementara variabel kontrol seperti suhu, konsentrasi spesi lain, dan volume total wajib dijaga konstan agar perubahan laju reaksi murni mencerminkan pengaruh konsentrasi reaktan tersebut."
  },
  {
    id: 25,
    text: "### Penguraian Hidrogen Peroksida (H₂O₂) dengan Katalis Br⁻\n\nDalam kehidupan sehari-hari, banyak reaksi kimia berlangsung terlalu lambat. Salah satunya reaksi penguraian hidrogen peroksida (H₂O₂) menjadi air (H₂O) dan gas oksigen (O₂). Persamaan reaksi:\n2H₂O₂(aq) → 2H₂O(l) + O₂(g)\n\nReaksi tersebut berjalan sangat lambat. Kemudian ditambahkan ion bromida (Br⁻) ke dalam larutan H₂O₂. Reaksi berlangsung melalui dua tahap berikut:\n1) Br⁻(aq) + H₂O₂(aq) + 2H⁺ → Br₂(aq) + 2H₂O(l)\n2) Br₂(aq) + H₂O₂(aq) → 2Br⁻(aq) + 2H⁺(aq) + O₂(g)\n\nSetelah penambahan katalis, reaksi yang membutuhkan waktu berjam-jam dapat berlangsung dalam hitungan menit.\n\nSeorang peneliti melakukan pengulangan percobaan penguraian H₂O₂ dengan katalis Br⁻ seperti pada stimulus. Ia menemukan bahwa hubungan antara laju reaksi dan konsentrasi mengikuti pola tertentu. Peneliti kemudian membuat beberapa kesimpulan berikut:\n1. Ketika konsentrasi H₂O₂ digandakan dengan konsentrasi Br⁻ tetap, laju reaksi meningkat dua kali lipat karena jumlah tumbukan efektif meningkat.\n2. Ketika konsentrasi Br⁻ digandakan dengan konsentrasi H₂O₂ tetap, laju reaksi meningkat dua kali lipat karena katalis mempengaruhi jalur reaksi.\n3. Karena reaksi berlangsung melalui dua tahap, maka orde reaksi total pasti sama dengan jumlah koefisien reaktan pada persamaan reaksi.\n4. Nilai tetapan laju reaksi (k) akan tetap sama untuk setiap percobaan jika suhu dijaga konstan dan data eksperimen ideal.\n5. Jika konsentrasi H₂O₂ dan Br⁻ masing-masing digandakan, maka laju reaksi hanya meningkat dua kali lipat karena keterbatasan katalis.\n\nPernyataan yang benar adalah ....",
    options: [
      {
        key: "A",
        text: "(1), (2), dan (4)"
      },
      {
        key: "B",
        text: "(1), (3), dan (5)"
      },
      {
        key: "C",
        text: "(2), (3), dan (4)"
      },
      {
        key: "D",
        text: "(1), (2), (4), dan (5)"
      },
      {
        key: "E",
        text: "(1), (2), (3), (4), dan (5)"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi keseluruhan penguraian hidrogen peroksida berlangsung lambat, mengikuti persamaan 2H₂O₂(aq) → 2H₂O(l) + O₂(g).\n• Reaksi berlangsung jauh lebih cepat setelah ditambahkan katalis ion bromida melalui mekanisme dua tahap, yaitu pembentukan Br₂ dari Br⁻ dan H₂O₂ dalam suasana asam pada tahap pertama, kemudian Br₂ bereaksi kembali dengan H₂O₂ menghasilkan Br⁻, H⁺, dan gas oksigen pada tahap kedua.\n• Catatan: pada persamaan tahap pertama, koefisien Br⁻ pada stimulus soal tertulis 1, namun secara kesetaraan atom seharusnya bernilai 2 agar jumlah Br di kedua ruas setara dan konsisten dengan hasil penjumlahan kedua tahap yang kembali membentuk reaksi keseluruhan. Meskipun demikian, hukum laju yang digunakan dalam pembahasan ini mengikuti bentuk orde satu terhadap H₂O₂ dan orde satu terhadap Br⁻, sesuai dengan hukum laju empiris yang umum berlaku pada reaksi dekomposisi H₂O₂ berkatalis ion halida.\n• Peneliti membuat lima pernyataan simpulan mengenai hubungan laju reaksi dengan konsentrasi berdasarkan hukum laju v = k[H₂O₂][Br⁻].\n\n\n➤ DITANYA\n\nPernyataan yang benar di antara pernyataan 1, 2, 3, 4, dan 5 terkait penguraian H₂O₂ dengan katalis Br⁻.\n\n\n➤ DIJAWAB\n\n1. Analisis Pernyataan 1 (Pengaruh Penggandaan Konsentrasi H₂O₂)\n\nHukum laju reaksi mengikuti bentuk v = k[H₂O₂][Br⁻]. Ketika konsentrasi H₂O₂ digandakan menjadi 2 kali semula sementara konsentrasi Br⁻ tetap:\n\nv' = k(2[H₂O₂])[Br⁻] = 2v\n\nLaju reaksi meningkat dua kali lipat. Berdasarkan teori tumbukan, peningkatan konsentrasi reaktan meningkatkan jumlah partikel per satuan volume, sehingga meningkatkan peluang terjadinya tumbukan efektif antarpartikel reaktan. Pernyataan 1 benar.\n\n2. Analisis Pernyataan 2 (Pengaruh Penggandaan Konsentrasi Katalis Br⁻)\n\nKarena ion bromida bertindak sebagai katalis yang terlibat langsung pada tahap penentu laju, laju reaksi juga berorde satu terhadap konsentrasi Br⁻. Ketika konsentrasi Br⁻ digandakan menjadi 2 kali semula sementara konsentrasi H₂O₂ tetap:\n\nv' = k[H₂O₂](2[Br⁻]) = 2v\n\nLaju reaksi meningkat dua kali lipat. Katalis bekerja dengan memfasilitasi reaksi melalui jalur alternatif yang memiliki energi aktivasi lebih rendah, sehingga mempercepat laju reaksi. Pernyataan 2 benar.\n\n3. Analisis Pernyataan 3 (Hubungan Orde Reaksi dengan Koefisien)\n\nOrde reaksi total merupakan besaran empiris yang diperoleh dari data eksperimen dan ditentukan oleh tahap penentu laju, bukan dari jumlah koefisien reaktan pada persamaan reaksi keseluruhan yang setara. Orde reaksi total dari mekanisme dua tahap ini adalah 1 + 1 = 2, sedangkan koefisien H₂O₂ pada persamaan keseluruhan bernilai 2. Karena kedua nilai ini kebetulan sama, pernyataan bahwa \"orde reaksi total pasti sama dengan jumlah koefisien reaktan\" tetap keliru sebagai prinsip umum, karena kesamaan ini tidak berlaku sebagai aturan pasti untuk semua reaksi bertahap, melainkan hanya kebetulan pada kasus ini. Pernyataan 3 salah.\n\n4. Analisis Pernyataan 4 (Sifat Tetapan Laju Reaksi k)\n\nNilai tetapan laju reaksi merupakan besaran yang hanya dipengaruhi oleh suhu dan keberadaan katalis, yang memengaruhi energi aktivasi reaksi. Jika suhu dijaga konstan selama eksperimen dan data berjalan ideal, nilai k akan selalu konstan untuk setiap variasi konsentrasi yang dicoba. Pernyataan 4 benar.\n\n5. Analisis Pernyataan 5 (Pengaruh Penggandaan Kedua Konsentrasi)\n\nJika konsentrasi H₂O₂ dan Br⁻ masing-masing digandakan menjadi 2 kali semula:\n\nv' = k(2[H₂O₂])(2[Br⁻]) = 4v\n\nLaju reaksi akan meningkat sebanyak 2 dikali 2, yaitu 4 kali lipat, bukan hanya dua kali lipat. Batasan jumlah katalis semacam kejenuhan hanya terjadi pada kondisi ekstrem tertentu, seperti pada katalisis enzim, sedangkan pada katalisis homogen ideal seperti ini, laju reaksi meningkat sebanding dengan hasil kali kenaikan masing-masing konsentrasi. Pernyataan 5 salah.\n\n\n➤ KESIMPULAN\n\nPernyataan yang bernilai benar adalah pernyataan 1, 2, dan 4. Dengan demikian, pilihan jawaban yang tepat adalah opsi A.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena pernyataan 1, 2, dan 4 terbukti benar berdasarkan prinsip kinetika kimia dan teori tumbukan serta katalisis.\n• Opsi B ── SALAH, karena menyertakan pernyataan 3 yang keliru secara konsep penentuan orde reaksi, dan pernyataan 5 yang keliru secara perhitungan laju.\n• Opsi C ── SALAH, karena menyertakan pernyataan 3 yang salah serta mengabaikan pernyataan 1 yang benar.\n• Opsi D ── SALAH, karena menyertakan pernyataan 5 yang salah mengenai pengaruh penggandaan kedua konsentrasi.\n• Opsi E ── SALAH, karena pernyataan 3 dan 5 tidak tepat secara ilmiah.",
    supportingMaterial: "Katalis homogen seperti Br⁻ bekerja dengan mengubah mekanisme reaksi melalui pembentukan zat antara, menurunkan energi aktivasi keseluruhan. Laju reaksi dipengaruhi secara langsung oleh konsentrasi reaktan dan katalis sesuai orde masing-masing (orde 1 terhadap H₂O₂ dan Br⁻), sedangkan tetapan laju (k) konstan pada suhu tetap."
  },
  {
    id: 26,
    text: "### Konteks Industri: Pengendalian Mutu Reaktor Gas HI\n\nSebuah pabrik kimia memproduksi gas hidrogen (H₂) dan iodin (I₂) melalui penguraian termal gas hidrogen iodida (HI). Reaksi berlangsung dalam reaktor tertutup pada suhu, volume, dan tekanan tetap:\n2HI(g) → H₂(g) + I₂(g)\n\nTim analis laboratorium melakukan serangkaian eksperimen untuk menentukan hukum laju reaksi. Setiap eksperimen menggunakan konsentrasi awal HI yang berbeda, dengan suhu, volume reaktor, dan tekanan dijaga konstan. Hasil pengukuran laju awal reaksi tercatat sebagai berikut:\n\n| Eksperimen | [HI] awal (mol L⁻¹) | Laju awal, v (mol L⁻¹ s⁻¹) |\n| :---: | :---: | :---: |\n| 1 | 0,015 | 1,1 × 10⁻³ |\n| 2 | 0,030 | 4,4 × 10⁻³ |\n| 3 | 0,045 | 9,9 × 10⁻³ |\n\n*Sumber data: R. Thomas Myers, Keith B. Oldham, dan Salvatore Tocci, Chemistry (2006).*\n\nSeorang siswa menganalisis data eksperimen di atas dan mengajukan empat klaim berikut mengenai penentuan orde reaksi. Analisislah setiap klaim dan tentukan mana yang sepenuhnya didukung oleh data dan prinsip kimia yang benar!\n\nI. Ketika [HI] dinaikkan dua kali lipat (eksperimen 1 ke 2: dari 0,015 M menjadi 0,030 M), laju reaksi meningkat empat kali lipat (dari 1,1 × 10⁻³ menjadi 4,4 × 10⁻³ mol L⁻¹ s⁻¹), sehingga orde reaksi terhadap HI adalah 2.\nII. Jika orde reaksi terhadap HI adalah 2, maka nilai konstanta laju k dapat dihitung dari setiap eksperimen menggunakan rumus k = v / [HI]². Nilai k dari ketiga eksperimen secara berturut-turut adalah: k₁ ≈ k₂ ≈ k₃ ≈ 4,89 L mol⁻¹ s⁻¹. Konsistensi ini membuktikan bahwa persamaan v = k[HI]² valid untuk seluruh data.\nIII. Data eksperimen menunjukkan bahwa ketika [HI] dinaikkan tiga kali lipat (eksperimen 1 ke 3) sehingga laju meningkat sembilan kali lipat. Ini konsisten dengan persamaan v = k[HI]² dan mempertegas bahwa orde reaksi = 2.\nIV. Persamaan laju v = k[HI]² hanya berlaku pada suhu percobaan ini. Jika suhu dinaikkan, nilai k akan berubah karena k bergantung pada suhu, tetapi orde reaksi (n = 2) tidak berubah karena orde ditentukan oleh mekanisme reaksi, bukan oleh kondisi percobaan.\n\nPernyataan yang BENAR adalah ....",
    options: [
      {
        key: "A",
        text: "I dan II saja"
      },
      {
        key: "B",
        text: "I, II, dan III saja"
      },
      {
        key: "C",
        text: "I, II, III, dan IV"
      },
      {
        key: "D",
        text: "II dan IV saja"
      },
      {
        key: "E",
        text: "I dan III saja"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi penguraian termal gas HI dalam reaktor tertutup mengikuti persamaan 2HI(g) → H₂(g) + I₂(g), berlangsung pada suhu, volume, dan tekanan tetap.\n• Pada Eksperimen 1, konsentrasi awal HI sebesar 0,015 mol L⁻¹ dengan laju awal 1,1 × 10⁻³ mol L⁻¹ s⁻¹.\n• Pada Eksperimen 2, konsentrasi awal HI sebesar 0,030 mol L⁻¹ dengan laju awal 4,4 × 10⁻³ mol L⁻¹ s⁻¹.\n• Pada Eksperimen 3, konsentrasi awal HI sebesar 0,045 mol L⁻¹ dengan laju awal 9,9 × 10⁻³ mol L⁻¹ s⁻¹.\n• Terdapat empat klaim analisis yang diajukan siswa terkait orde reaksi, nilai tetapan laju k, validitas persamaan laju, serta pengaruh suhu terhadap nilai k dan orde reaksi.\n\n\n➤ DITANYA\n\nPernyataan yang benar di antara klaim I, II, III, dan IV.\n\n\n➤ DIJAWAB\n\n1. Analisis Klaim I (Penentuan Orde Reaksi menggunakan Eksperimen 1 dan 2)\n\n**Rasio konsentrasi HI:**\n[HI]₂ / [HI]₁ = 0,030 / 0,015 = 2\n\n**Rasio laju reaksi (v):**\nv₂ / v₁ = (4,4 × 10⁻³) / (1,1 × 10⁻³) = 4\n\n**Persamaan orde:**\n2ⁿ = 4  =>  n = 2\n\nOrde reaksi terhadap HI adalah 2, sehingga laju reaksi berbanding lurus dengan kuadrat konsentrasi HI. Klaim I benar.\n\n2. Analisis Klaim II (Perhitungan Nilai dan Konsistensi Konstanta Laju k)\n\nJika hukum laju reaksi adalah v = k[HI]², maka nilai k dihitung dengan rumus k = v / [HI]².\n\n**Untuk Eksperimen 1:**\nk₁ = (1,1 × 10⁻³) / (0,015)² = (1,1 × 10⁻³) / (2,25 × 10⁻⁴)\nk₁ ≈ 4,89 L mol⁻¹ s⁻¹\n\n**Untuk Eksperimen 2:**\nk₂ = (4,4 × 10⁻³) / (0,030)² = (4,4 × 10⁻³) / (9,0 × 10⁻⁴)\nk₂ ≈ 4,89 L mol⁻¹ s⁻¹\n\n**Untuk Eksperimen 3:**\nk₃ = (9,9 × 10⁻³) / (0,045)² = (9,9 × 10⁻³) / (2,025 × 10⁻³)\nk₃ ≈ 4,89 L mol⁻¹ s⁻¹\n\nSatuan konstanta laju reaksi orde dua adalah M⁻¹ s⁻¹, yang setara dengan L mol⁻¹ s⁻¹. Karena nilai k dari ketiga eksperimen konsisten, yaitu k₁ ≈ k₂ ≈ k₃ ≈ 4,89 L mol⁻¹ s⁻¹, hal ini membuktikan bahwa persamaan laju v = k[HI]² valid untuk memodelkan sistem ini. Klaim II benar.\n\n3. Analisis Klaim III (Verifikasi Orde Reaksi menggunakan Eksperimen 1 dan 3)\n\n**Rasio konsentrasi HI:**\n[HI]₃ / [HI]₁ = 0,045 / 0,015 = 3\n\n**Rasio laju reaksi (v):**\nv₃ / v₁ = (9,9 × 10⁻³) / (1,1 × 10⁻³) = 9\n\n**Persamaan orde:**\n3ⁿ = 9  =>  n = 2\n\nHasil ini mengonfirmasi secara konsisten bahwa orde reaksi terhadap HI bernilai 2, sejalan dengan hasil pada Klaim I. Klaim III benar.\n\n4. Analisis Klaim IV (Pengaruh Suhu terhadap Nilai k dan Orde Reaksi)\n\nBerdasarkan persamaan Arrhenius: k = A × exp(-Ea / RT)\n\nkonstanta laju reaksi bergantung secara eksponensial terhadap suhu. Jika suhu dinaikkan, fraksi molekul yang memiliki energi kinetik melampaui energi aktivasi akan bertambah, sehingga nilai k meningkat dan laju reaksi menjadi lebih cepat. Namun, orde reaksi merupakan parameter kinetika yang ditentukan oleh mekanisme reaksi, yaitu tahap-tahap pemutusan dan pembentukan ikatan kimia, bukan oleh kondisi fisik luar seperti suhu atau konsentrasi. Oleh karena itu, jika suhu dinaikkan, nilai k akan berubah, tetapi nilai orde reaksi tetap tidak berubah. Klaim IV benar.\n\nKarena keempat klaim terbukti benar berdasarkan data eksperimen dan prinsip kinetika kimia, maka jawaban yang tepat adalah seluruh klaim tersebut benar.\n\n\n➤ KESIMPULAN\n\nSeluruh klaim, yaitu I, II, III, dan IV, bernilai benar. Dengan demikian, jawaban yang tepat adalah opsi C.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── SALAH, karena mengabaikan kebenaran klaim III dan IV yang juga sepenuhnya benar secara konsep ilmiah.\n• Opsi B ── SALAH, karena tidak memasukkan klaim IV yang menjelaskan ketergantungan suhu terhadap konstanta k berdasarkan prinsip Arrhenius.\n• Opsi C ── BENAR, karena mencakup seluruh klaim yaitu I, II, III, dan IV yang secara ilmiah dan matematis terbukti benar dan konsisten.\n• Opsi D ── SALAH, karena mengabaikan klaim I dan III yang merupakan dasar pembuktian matematis penentuan orde reaksi dari data eksperimen.\n• Opsi E ── SALAH, karena tidak menyertakan klaim II dan IV yang memberikan pembuktian mengenai konsistensi nilai k dan pengaruh suhu.",
    supportingMaterial: "Orde reaksi ditentukan oleh mekanisme reaksi dan bersifat independen terhadap perubahan suhu, sedangkan konstanta laju reaksi (k) bergantung secara eksponensial terhadap suhu sesuai dengan persamaan Arrhenius."
  },
  {
    id: 27,
    text: "### Konteks Industri: Pengendalian Mutu Reaktor Gas HI\n\nSebuah pabrik kimia memproduksi gas hidrogen (H₂) dan iodin (I₂) melalui penguraian termal gas hidrogen iodida (HI). Reaksi berlangsung dalam reaktor tertutup pada suhu, volume, dan tekanan tetap:\n2HI(g) → H₂(g) + I₂(g)\n\nTim analis laboratorium melakukan serangkaian eksperimen untuk menentukan hukum laju reaksi. Setiap eksperimen menggunakan konsentrasi awal HI yang berbeda, dengan suhu, volume reaktor, dan tekanan dijaga konstan. Hasil pengukuran laju awal reaksi tercatat sebagai berikut:\n\n| Eksperimen | [HI] awal (mol L⁻¹) | Laju awal, v (mol L⁻¹ s⁻¹) |\n| :---: | :---: | :---: |\n| 1 | 0,015 | 1,1 × 10⁻³ |\n| 2 | 0,030 | 4,4 × 10⁻³ |\n| 3 | 0,045 | 9,9 × 10⁻³ |\n\n*Sumber data: R. Thomas Myers, Keith B. Oldham, dan Salvatore Tocci, Chemistry (2006).*\n\nBerdasarkan persamaan laju v = k[HI]² dengan k ≈ 4,89 L mol⁻¹ s⁻¹, seorang insinyur kimia membuat empat prediksi berikut untuk keperluan desain reaktor. Evaluasilah setiap prediksi berikut dan tentukan mana yang benar secara perhitungan maupun logika kimia, dan mana yang keliru!\n\nI. Jika konsentrasi HI dinaikkan menjadi 0,060 mol L⁻¹ (dua kali lipat dari eksperimen 2), laju reaksi yang diperkirakan adalah v ≈ 1,76 × 10⁻² mol L⁻¹ s⁻¹.\nII. Untuk mencapai laju reaksi sebesar 2,0 × 10⁻² mol L⁻¹ s⁻¹, konsentrasi HI yang dibutuhkan adalah [HI] ≈ 0,064 mol L⁻¹.\nIII. Jika [HI] dikurangi setengahnya dari eksperimen 3 (menjadi 0,0225 mol L⁻¹), laju reaksi yang baru adalah ¼ dari laju eksperimen 3, yaitu: v ≈ 2,475 × 10⁻³ mol L⁻¹ s⁻¹.\nIV. Menggandakan konsentrasi HI selalu menggandakan laju reaksi, karena reaksi ini adalah reaksi orde dua terhadap HI.\n\nPrediksi yang BENAR adalah ....",
    options: [
      {
        key: "A",
        text: "Prediksi I, II, dan III saja"
      },
      {
        key: "B",
        text: "Prediksi I dan II saja"
      },
      {
        key: "C",
        text: "Prediksi II dan III saja"
      },
      {
        key: "D",
        text: "Prediksi I, II, III, dan IV"
      },
      {
        key: "E",
        text: "Prediksi I dan IV saja"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi penguraian termal gas HI dalam reaktor tertutup mengikuti persamaan 2HI(g) → H₂(g) + I₂(g), berlangsung pada suhu, volume, dan tekanan tetap.\n• Persamaan hukum laju reaksi adalah v = k[HI]², dengan nilai k ≈ 4,89 L mol⁻¹ s⁻¹.\n• Pada Eksperimen 1, konsentrasi awal HI sebesar 0,015 mol L⁻¹ dengan laju awal 1,1 × 10⁻³ mol L⁻¹ s⁻¹.\n• Pada Eksperimen 2, konsentrasi awal HI sebesar 0,030 mol L⁻¹ dengan laju awal 4,4 × 10⁻³ mol L⁻¹ s⁻¹.\n• Pada Eksperimen 3, konsentrasi awal HI sebesar 0,045 mol L⁻¹ dengan laju awal 9,9 × 10⁻³ mol L⁻¹ s⁻¹.\n• Seorang insinyur kimia mengajukan empat prediksi untuk keperluan desain reaktor.\n\n\n➤ DITANYA\n\nPrediksi yang benar di antara prediksi I, II, III, dan IV.\n\n\n➤ DIJAWAB\n\n1. Analisis Prediksi I (Penggandaan Konsentrasi dari Eksperimen 2)\n\nJika konsentrasi HI dinaikkan menjadi 0,060 mol L⁻¹, yaitu dua kali lipat dari Eksperimen 2, maka karena reaksi berorde dua terhadap HI, laju reaksi akan meningkat sebesar 2² = 4 kali lipat.\n\n**Melalui pendekatan rasio:**\nv' = 4 × v₂\nv' = 4 × (4,4 × 10⁻³)\nv' = 1,76 × 10⁻² mol L⁻¹ s⁻¹\n\n**Melalui perhitungan langsung menggunakan hukum laju:**\nv' = k[HI]²\nv' = 4,89 × (0,060)²\nv' = 4,89 × 0,0036\nv' ≈ 1,76 × 10⁻² mol L⁻¹ s⁻¹\n\nKedua metode memberikan hasil yang konsisten. Prediksi I benar.\n\n2. Analisis Prediksi II (Perhitungan Konsentrasi untuk Laju Tertentu)\n\nInsinyur menginginkan laju reaksi sebesar 2,0 × 10⁻² mol L⁻¹ s⁻¹, dengan k ≈ 4,89 L mol⁻¹ s⁻¹.\n\nv = k[HI]²\n[HI]² = v / k\n[HI]² = (2,0 × 10⁻²) / 4,89\n[HI]² ≈ 0,00409 mol² L⁻²\n[HI] = √0,00409\n[HI] ≈ 0,064 mol L⁻¹\n\nKonsentrasi HI yang dibutuhkan adalah sekitar 0,064 mol L⁻¹. Prediksi II benar.\n\n3. Analisis Prediksi III (Pengurangan Konsentrasi dari Eksperimen 3)\n\nJika konsentrasi HI dikurangi menjadi setengah dari Eksperimen 3, yaitu dari 0,045 mol L⁻¹ menjadi 0,0225 mol L⁻¹, maka karena orde reaksi adalah dua, laju reaksi akan menjadi seperempat kali laju semula.\n\n**Melalui pendekatan rasio:**\nv' = (0,25) × v₃\nv' = (0,25) × (9,9 × 10⁻³)\nv' = 2,475 × 10⁻³ mol L⁻¹ s⁻¹\n\n**Melalui perhitungan langsung menggunakan hukum laju:**\nv' = k[HI]²\nv' = 4,89 × (0,0225)²\nv' = 4,89 × 0,00050625\nv' ≈ 2,475 × 10⁻³ mol L⁻¹ s⁻¹\n\nKedua metode memberikan hasil yang konsisten. Prediksi III benar.\n\n4. Analisis Prediksi IV (Logika Hubungan Penggandaan Konsentrasi dan Orde Reaksi)\n\nPrediksi IV menyatakan bahwa menggandakan konsentrasi HI selalu menggandakan laju reaksi, karena reaksi ini berorde dua terhadap HI. Pernyataan ini keliru secara konsep kinetika kimia. Pada reaksi berorde dua, laju reaksi berbanding lurus dengan kuadrat konsentrasi, sehingga jika konsentrasi digandakan, laju reaksi akan meningkat menjadi 2² = 4 kali lipat, bukan hanya dua kali lipat. Hubungan linear, yaitu menggandakan konsentrasi menggandakan laju secara langsung, hanya berlaku pada reaksi berorde satu. Prediksi IV salah.\n\n\n➤ KESIMPULAN\n\nPrediksi yang benar adalah Prediksi I, II, dan III, sedangkan Prediksi IV bernilai salah. Dengan demikian, jawaban yang tepat adalah opsi A.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── BENAR, karena Prediksi I, II, dan III terbukti benar melalui perhitungan matematis hukum laju dan logika orde reaksi dua.\n• Opsi B ── SALAH, karena mengabaikan Prediksi III yang juga bernilai benar secara perhitungan kinetika.\n• Opsi C ── SALAH, karena tidak menyertakan Prediksi I yang terbukti benar.\n• Opsi D ── SALAH, karena memasukkan Prediksi IV yang keliru secara konsep pengaruh konsentrasi pada reaksi orde dua.\n• Opsi E ── SALAH, karena mengabaikan Prediksi II dan III yang benar, serta menyertakan Prediksi IV yang salah.",
    supportingMaterial: "Pada reaksi orde dua, laju reaksi sebanding dengan kuadrat konsentrasi reaktan, sehingga melipatgandakan konsentrasi akan meningkatkan laju sebanyak empat kali lipat (2²)."
  },
  {
    id: 28,
    text: "Sebuah pabrik kimia memproduksi gas hidrogen (H₂) dan iodin (I₂) melalui penguraian termal gas hidrogen iodida (HI). Reaksi berlangsung dalam reaktor tertutup pada suhu, volume, dan tekanan tetap:\n2HI(g) → H₂(g) + I₂(g)\n\nTim analis laboratorium melakukan serangkaian eksperimen untuk menentukan hukum laju reaksi. Setiap eksperimen menggunakan konsentrasi awal HI yang berbeda, dengan suhu, volume reaktor, dan tekanan dijaga konstan. Hasil pengukuran laju awal reaksi tercatat sebagai berikut:\n\n| Eksperimen | [HI] awal (mol L⁻¹) | Laju awal, v (mol L⁻¹ s⁻¹) |\n| :---: | :---: | :---: |\n| 1 | 0,015 | 1,1 × 10⁻³ |\n| 2 | 0,030 | 4,4 × 10⁻³ |\n| 3 | 0,045 | 9,9 × 10⁻³ |\n\n*Sumber data: R. Thomas Myers, Keith B. Oldham, dan Salvatore Tocci, Chemistry (2006).*\n\nSeorang teknisi pabrik mengamati bahwa laju penguraian HI dalam reaktornya terus berkurang seiring berjalannya waktu meskipun suhu dijaga konstan. Ia mencatat empat penjelasan berikut. Evaluasilah setiap penjelasan berikut dan tentukan mana yang benar secara ilmiah dan konsisten dengan data!\n\nI. Laju reaksi berkurang seiring waktu karena konsentrasi HI terus berkurang saat reaksi berlangsung. Karena v = k[HI]², penurunan [HI] secara langsung menyebabkan penurunan laju secara kuadratik. Fenomena ini konsisten dengan data eksperimen yang menunjukkan hubungan kuadratik antara [HI] dan laju.\nII. Laju reaksi berkurang seiring waktu karena suhu dijaga konstan, sehingga nilai konstanta laju k tidak berubah. Karena k adalah satu-satunya variabel yang memengaruhi laju, dan k konstan, maka laju pun harus konstan sepanjang reaksi.\nIII. Laju reaksi berkurang seiring waktu karena frekuensi tumbukan efektif antara molekul HI berkurang. Ketika [HI] turun, jumlah molekul HI per satuan volume berkurang, sehingga peluang dua molekul HI bertumbukan secara efektif (dengan energi ≥ Ea) per satuan waktu juga berkurang.\nIV. Laju reaksi berkurang seiring waktu karena produk H₂ dan I₂ yang terbentuk menyerap energi dari reaktor, menurunkan suhu sistem. Penurunan suhu ini kemudian menurunkan nilai k, yang akhirnya menurunkan laju reaksi.\n\nPenjelasan yang BENAR adalah ....",
    options: [
      {
        key: "A",
        text: "Penjelasan I dan II saja"
      },
      {
        key: "B",
        text: "Penjelasan II dan III saja"
      },
      {
        key: "C",
        text: "Penjelasan I dan III saja"
      },
      {
        key: "D",
        text: "Penjelasan I, II, dan III saja"
      },
      {
        key: "E",
        text: "Penjelasan I, III, dan IV saja"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n\n➤ DIKETAHUI\n\n• Reaksi penguraian termal gas HI dalam reaktor tertutup mengikuti persamaan 2HI(g) → H₂(g) + I₂(g), berlangsung pada suhu, volume, dan tekanan tetap.\n• Hukum laju reaksi sistem ini telah ditentukan sebagai v = k[HI]², yaitu orde dua terhadap HI.\n• Seorang teknisi pabrik mengamati bahwa laju penguraian HI di dalam satu reaktor terus berkurang seiring berjalannya waktu, meskipun suhu dijaga konstan.\n• Terdapat empat penjelasan yang diajukan teknisi mengenai penyebab penurunan laju reaksi seiring waktu tersebut.\n\n\n➤ DITANYA\n\nPenjelasan yang benar di antara penjelasan I, II, III, dan IV terkait penurunan laju penguraian HI seiring waktu.\n\n\n➤ DIJAWAB\n\n1. Analisis Penjelasan I (Hubungan Laju Reaksi dengan Konsentrasi Reaktan HI)\n\nHukum laju reaksi untuk dekomposisi HI adalah v = k[HI]². Selama reaksi berlangsung di dalam reaktor, HI terus dikonsumsi untuk menghasilkan H₂ dan I₂, sehingga konsentrasi HI terus berkurang seiring berjalannya waktu. Karena laju reaksi berbanding lurus dengan kuadrat konsentrasi HI, maka setiap penurunan konsentrasi HI akan menyebabkan penurunan laju reaksi secara kuadratik, bukan secara linear. Misalnya, jika konsentrasi HI di dalam reaktor turun menjadi setengah dari nilai sebelumnya pada suatu waktu, laju reaksi pada saat itu akan turun menjadi seperempat dari laju sebelumnya. Penurunan yang bersifat kuadratik inilah yang menjelaskan mengapa laju reaksi terus berkurang seiring waktu. Penjelasan I benar.\n\n2. Analisis Penjelasan II (Faktor-Faktor yang Memengaruhi Laju Reaksi)\n\nPenjelasan II menyatakan bahwa laju reaksi seharusnya konstan karena suhu dijaga konstan sehingga nilai k tidak berubah. Penjelasan ini keliru, karena laju reaksi (v) tidak hanya ditentukan oleh nilai k, melainkan juga oleh konsentrasi reaktan sesuai hukum laju v = k[HI]². Karena konsentrasi HI terus menurun sepanjang reaksi meskipun k tetap konstan, laju reaksi tetap akan terus berkurang seiring waktu. Penjelasan II salah.\n\n3. Analisis Penjelasan III (Pendekatan Teori Tumbukan terhadap Konsentrasi)\n\nMenurut teori tumbukan, laju reaksi ditentukan oleh frekuensi tumbukan efektif antarpartikel reaktan per satuan waktu. Ketika konsentrasi HI berkurang seiring waktu, jumlah molekul HI per satuan volume juga berkurang, sehingga frekuensi tumbukan total antarmolekul HI menurun. Penurunan frekuensi tumbukan ini menyebabkan penurunan peluang terjadinya tumbukan efektif, yaitu tumbukan dengan orientasi yang tepat dan energi kinetik yang melampaui energi aktivasi, sehingga laju reaksi ikut menurun. Penjelasan III benar.\n\n4. Analisis Penjelasan IV (Konsistensi terhadap Kondisi Eksperimen dan Suhu)\n\nPenjelasan IV menyatakan bahwa produk H₂ dan I₂ yang terbentuk menyerap energi dari reaktor sehingga menurunkan suhu sistem, yang kemudian menurunkan nilai k dan laju reaksi. Penjelasan ini bertentangan dengan premis dasar yang dinyatakan pada soal, yaitu bahwa suhu reaktor dijaga konstan sepanjang reaksi berlangsung. Karena suhu tetap konstan, nilai k juga tetap konstan, sehingga penurunan laju reaksi murni disebabkan oleh berkurangnya konsentrasi HI, bukan oleh perubahan suhu. Penjelasan IV salah.\n\n\n➤ KESIMPULAN\n\nPenjelasan yang benar adalah penjelasan I dan III. Dengan demikian, jawaban yang tepat adalah opsi C.\n\n\n➤ ANALISIS PER OPSI JAWABAN\n\n• Opsi A ── SALAH, karena menyertakan penjelasan II yang keliru dalam mengabaikan pengaruh penurunan konsentrasi terhadap laju reaksi.\n• Opsi B ── SALAH, karena menyertakan penjelasan II yang salah secara konsep hukum laju.\n• Opsi C ── BENAR, karena penjelasan I dan III secara konsep hukum laju dan teori tumbukan terbukti benar dan konsisten dengan kondisi reaksi yang berlangsung pada suhu konstan.\n• Opsi D ── SALAH, karena menyertakan penjelasan II yang salah secara konsep hukum laju.\n• Opsi E ── SALAH, karena menyertakan penjelasan IV yang tidak konsisten dengan kondisi suhu konstan pada stimulus soal.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh konsentrasi reaktan. Seiring berjalannya reaksi, reaktan dikonsumsi sehingga konsentrasinya terus menurun, menyebabkan penurunan frekuensi tumbukan efektif dan laju reaksi keseluruhan seiring berjalannya waktu."
  },
  {
    id: 29,
    text: "Perhatikan data percobaan reaksi H₂ dan SO₂ berikut:\n\n| Percobaan | [H₂] (mol/L) | [SO₂] (mol/L) | Waktu Reaksi (detik) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,10 | 0,40 | 36 |\n| 2 | 0,20 | 0,40 | 18 |\n| 3 | 0,40 | 0,40 | 9 |\n| 4 | 0,40 | 0,20 | 18 |\n| 5 | 0,40 | 0,10 | 36 |\n\nPernyataan yang benar mengenai reaksi H₂ dan SO₂ adalah ....",
    options: [
      {
        key: "A",
        text: "Orde reaksi terhadap H₂ adalah 2"
      },
      {
        key: "B",
        text: "Orde reaksi terhadap SO₂ adalah 2"
      },
      {
        key: "C",
        text: "Orde reaksi total adalah 4"
      },
      {
        key: "D",
        text: "Kecepatan reaksi menjadi 4 kali lipat jika [H₂] dan [SO₂] masing-masing dinaikkan 2 kali"
      },
      {
        key: "E",
        text: "Rumus laju reaksi adalah V = k[H₂]²[SO₂]²"
      }
    ],
    correctAnswer: "D",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: H₂ + SO₂ → produk (berdasarkan data pengaruh konsentrasi terhadap laju atau waktu reaksi)\n• Data Percobaan:\n  - Percobaan 1: [H₂] = 0,10 M, [SO₂] = 0,40 M, t = 36 det\n  - Percobaan 2: [H₂] = 0,20 M, [SO₂] = 0,40 M, t = 18 det\n  - Percobaan 3: [H₂] = 0,40 M, [SO₂] = 0,40 M, t = 9 det\n  - Percobaan 4: [H₂] = 0,40 M, [SO₂] = 0,20 M, t = 18 det\n  - Percobaan 5: [H₂] = 0,40 M, [SO₂] = 0,10 M, t = 36 det\n\n➤ DITANYA\nPernyataan yang benar mengenai reaksi tersebut.\n\n➤ DIJAWAB\n\n1. Hubungan antara Laju Reaksi (v) dan Waktu Reaksi (t)\nLaju reaksi (v) berbanding terbalik dengan waktu reaksi (t):\nv ∝ 1/t\n\n2. Penentuan Orde Reaksi terhadap H₂ (orde = x)\nBandingkan Percobaan 1 dan 2, saat [SO₂] konstan (0,40 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi H₂**\n[H₂]₂ / [H₂]₁ = 0,20 / 0,10 = 2\n*Artinya konsentrasi H₂ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nKarena laju reaksi (v) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nv₂ / v₁ = t₁ / t₂ = 36 / 18 = 2\n*Artinya laju reaksi meningkat 2 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap H₂ (x)**\n(2)ˣ = 2  =>  x = 1\n*Maka orde reaksi terhadap H₂ adalah 1.*\n\n3. Penentuan Orde Reaksi terhadap SO₂ (orde = y)\nBandingkan Percobaan 3 dan 4, saat [H₂] konstan (0,40 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi SO₂**\n[SO₂]₃ / [SO₂]₄ = 0,40 / 0,20 = 2\n*Artinya konsentrasi SO₂ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nKarena laju reaksi (v) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nv₃ / v₄ = t₄ / t₃ = 18 / 9 = 2\n*Artinya laju reaksi meningkat 2 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap SO₂ (y)**\n(2)ʸ = 2  =>  y = 1\n*Maka orde reaksi terhadap SO₂ adalah 1.*\n\n4. Orde Reaksi Total dan Persamaan Laju Reaksi\n• Orde Total = x + y = 1 + 1 = 2\n• Persamaan laju reaksi: v = k[H₂][SO₂]\n\n5. Analisis Efek Perubahan Konsentrasi (Pernyataan D)\nJika [H₂] and [SO₂] masing-masing dinaikkan 2 kali lipat:\nv_baru = k(2[H₂])(2[SO₂])\nv_baru = 4 × k[H₂][SO₂]\nv_baru = 4 × v_awal (Laju reaksi meningkat menjadi 4 kali lipat).\n\n➤ KESIMPULAN\nBerdasarkan hasil analisis, reaksi berorde total 2, sehingga jika konsentrasi H₂ dan SO₂ masing-masing dinaikkan dua kali lipat, laju reaksi akan meningkat menjadi 4 kali lipat. Jawaban yang tepat adalah opsi D.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (Orde H₂ adalah 2) ───────── SALAH, orde terhadap H₂ adalah 1.\n• Opsi B (Orde SO₂ adalah 2) ──────── SALAH, orde terhadap SO₂ adalah 1.\n• Opsi C (Orde total adalah 4) ─────── SALAH, orde total reaksi adalah 1 + 1 = 2.\n• Opsi D (Laju menjadi 4x lipat) ───── BENAR, sesuai dengan pembuktian di atas.\n• Opsi E (v = k[H₂]²[SO₂]²) ───────── SALAH, persamaan laju yang benar adalah v = k[H₂][SO₂].",
    supportingMaterial: "Laju reaksi berbanding terbalik dengan waktu reaksi (v = (1)(t)⁻¹). Dengan menganalisis hubungan perubahan konsentrasi dan waktu reaksi, diperoleh orde reaksi H₂ sebesar 1 dan SO₂ sebesar 1, sehingga orde totalnya adalah 2."
  },
  {
    id: 30,
    text: "Nitrogen oksida, NO, bereaksi dengan hidrogen membentuk dinitrogen oksida, N₂O dan uap air menurut persamaan: 2NO(g) + H₂(g) → N₂O(g) + H₂O(g). Pengaruh konsentrasi NO dan H₂ terhadap laju reaksi ditemukan sebagai berikut:\n\n| Percobaan | [NO] awal (M) | [H₂] awal (M) | Laju Reaksi Awal (M/det) |\n| :---: | :---: | :---: | :---: |\n| 1 | 6 | 2 | 2 |\n| 2 | 12 | 2 | 8 |\n| 3 | 6 | 4 | 4 |\n\nLaju reaksi yang terjadi jika konsentrasi NO = 2 M dan konsentrasi H₂ = 5 M adalah ... (M/det)",
    options: [
      {
        key: "A",
        text: "1/36"
      },
      {
        key: "B",
        text: "1/18"
      },
      {
        key: "C",
        text: "5/36"
      },
      {
        key: "D",
        text: "5/18"
      },
      {
        key: "E",
        text: "5/9"
      }
    ],
    correctAnswer: "E",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: 2NO(g) + H₂(g) → N₂O(g) + H₂O(g)\n• Data Percobaan:\n  - Percobaan 1: [NO] = 6 M, [H₂] = 2 M, v = 2 M/det\n  - Percobaan 2: [NO] = 12 M, [H₂] = 2 M, v = 8 M/det\n  - Percobaan 3: [NO] = 6 M, [H₂] = 4 M, v = 4 M/det\n\n➤ DITANYA\nLaju reaksi (v) jika [NO] = 2 M dan [H₂] = 5 M.\n\n➤ DIJAWAB\n\n1. Penentuan Orde Reaksi terhadap NO (orde = x)\nBandingkan Percobaan 1 dan 2, saat [H₂] konstan (2 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi NO**\n[NO]₂ / [NO]₁ = 12 / 6 = 2\n*Artinya konsentrasi NO dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₂ / v₁ = 8 / 2 = 4\n*Artinya laju reaksi meningkat 4 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap NO (x)**\n(2)ˣ = 4  =>  x = 2\n*Maka orde reaksi terhadap NO adalah 2.*\n\n2. Penentuan Orde Reaksi terhadap H₂ (orde = y)\nBandingkan Percobaan 1 dan 3, saat [NO] konstan (6 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi H₂**\n[H₂]₃ / [H₂]₁ = 4 / 2 = 2\n*Artinya konsentrasi H₂ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₃ / v₁ = 4 / 2 = 2\n*Artinya laju reaksi meningkat 2 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap H₂ (y)**\n(2)ʸ = 2  =>  y = 1\n*Maka orde reaksi terhadap H₂ adalah 1.*\n\n3. Persamaan Laju Reaksi\nv = k[NO]²[H₂]\n\n4. Penentuan Nilai Konstanta Laju Reaksi (k)\nGunakan data Percobaan 1:\nv₁ = k[NO]₁²[H₂]₁\n2 = k × (6)² × (2)\n2 = k × 36 × 2\n2 = 72k\nk = 2 / 72 = 1/36 M⁻²det⁻¹\n\n5. Penghitungan Laju Reaksi saat [NO] = 2 M dan [H₂] = 5 M\nv = k[NO]²[H₂]\nv = (1 / 36) × (2)² × 5\nv = (1 / 36) × 4 × 5\nv = 20 / 36 = 5/9 M/det\n\n➤ KESIMPULAN\nBerdasarkan perhitungan di atas, laju reaksi yang terjadi saat [NO] = 2 M dan [H₂] = 5 M adalah 5/9 M/det.\nDengan demikian, jawaban yang tepat adalah opsi E.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (1 per 36) ──── SALAH, merupakan nilai konstanta laju reaksi (k).\n• Opsi B (1 per 18) ──── SALAH, tidak sesuai dengan substitusi konsentrasi baru.\n• Opsi C (5 per 36) ──── SALAH, kemungkinan akibat kesalahan perhitungan pangkat [NO]².\n• Opsi D (5 per 18) ──── SALAH, kemungkinan akibat kesalahan penentuan orde reaksi H₂.\n• Opsi E (5 per 9) ───── BENAR, hasil perhitungan sistematis v = k[NO]²[H₂].",
    supportingMaterial: "Orde reaksi ditentukan dengan mengamati pengaruh variasi konsentrasi reaktan terhadap laju reaksi awal. Dengan mensubstitusikan nilai orde yang diperoleh ke dalam persamaan laju v = k[NO]²[H₂], nilai k dapat dihitung untuk memprediksi laju reaksi pada konsentrasi reaktan yang berbeda."
  },
  {
    id: 31,
    text: "Perhatikan data percobaan berikut:\n\n| [BrO₃⁻] Awal (mol/dm³) | [Br⁻] Awal (mol/dm³) | [H⁺] (mol/dm³) | Waktu Reaksi (detik) |\n| :---: | :---: | :---: | :---: |\n| 0,4 | 0,24 | 0,01 | 152 ± 6 |\n| 0,8 | 0,24 | 0,01 | 73 ± 4 |\n| 0,4 | 0,48 | 0,01 | 75 ± 3 |\n| 0,8 | 0,24 | 0,02 | 19 ± 4 |\n\nPersamaan laju reaksi untuk: BrO₃⁻(aq) + 5Br⁻(aq) + 6H⁺(aq) → 3Br₂(aq) + 3H₂O(l) adalah ....",
    options: [
      {
        key: "A",
        text: "v = k [BrO₃⁻][H⁺]²"
      },
      {
        key: "B",
        text: "v = k [Br⁻][H⁺]²"
      },
      {
        key: "C",
        text: "v = k [BrO₃⁻][Br⁻][H⁺]²"
      },
      {
        key: "D",
        text: "v = k [BrO₃⁻][Br⁻][H⁺]"
      },
      {
        key: "E",
        text: "v = k [BrO₃⁻][Br⁻]²[H⁺]"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: BrO₃⁻(aq) + 5Br⁻(aq) + 6H⁺(aq) → 3Br₂(aq) + 3H₂O(l)\n• Data Percobaan:\n  - Percobaan 1: [BrO₃⁻] = 0,4 mol/dm³, [Br⁻] = 0,24 mol/dm³, [H⁺] = 0,01 mol/dm³, t = 152 ± 6 det\n  - Percobaan 2: [BrO₃⁻] = 0,8 mol/dm³, [Br⁻] = 0,24 mol/dm³, [H⁺] = 0,01 mol/dm³, t = 73 ± 4 det\n  - Percobaan 3: [BrO₃⁻] = 0,4 mol/dm³, [Br⁻] = 0,48 mol/dm³, [H⁺] = 0,01 mol/dm³, t = 75 ± 3 det\n  - Percobaan 4: [BrO₃⁻] = 0,8 mol/dm³, [Br⁻] = 0,24 mol/dm³, [H⁺] = 0,02 mol/dm³, t = 19 ± 4 det\n\n➤ DITANYA\nPersamaan laju reaksi yang paling tepat.\n\n➤ DIJAWAB\n\n1. Hubungan Laju Reaksi (v) dan Waktu Reaksi (t)\nLaju reaksi (v) berbanding terbalik dengan waktu reaksi (t):\nv ∝ 1/t\n\n2. Penentuan Orde Reaksi terhadap BrO₃⁻ (orde = x)\nBandingkan Percobaan 1 and 2, saat [Br⁻] dan [H⁺] konstan (0,24 mol/dm³ dan 0,01 mol/dm³):\n\n**Langkah 1: Menentukan perubahan konsentrasi BrO₃⁻**\n[BrO₃⁻]₂ / [BrO₃⁻]₁ = 0,8 / 0,4 = 2\n*Artinya konsentrasi BrO₃⁻ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nKarena laju reaksi (v) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nv₂ / v₁ = t₁ / t₂ = 152 / 73 ≈ 2,08\n*Artinya laju reaksi meningkat sekitar 2,08 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap BrO₃⁻ (x)**\n(2)ˣ ≈ 2,08  =>  x = 1\n*Maka orde reaksi terhadap BrO₃⁻ adalah 1.*\n\n3. Penentuan Orde Reaksi terhadap Br⁻ (orde = y)\nBandingkan Percobaan 1 and 3, saat [BrO₃⁻] dan [H⁺] konstan (0,4 mol/dm³ dan 0,01 mol/dm³):\n\n**Langkah 1: Menentukan perubahan konsentrasi Br⁻**\n[Br⁻]₃ / [Br⁻]₁ = 0,48 / 0,24 = 2\n*Artinya konsentrasi Br⁻ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nKarena laju reaksi (v) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nv₃ / v₁ = t₁ / t₃ = 152 / 75 ≈ 2,03\n*Artinya laju reaksi meningkat sekitar 2,03 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap Br⁻ (y)**\n(2)ʸ ≈ 2,03  =>  y = 1\n*Maka orde reaksi terhadap Br⁻ adalah 1.*\n\n4. Penentuan Orde Reaksi terhadap H⁺ (orde = z)\nBandingkan Percobaan 2 and 4, saat [BrO₃⁻] dan [Br⁻] konstan (0,8 mol/dm³ dan 0,24 mol/dm³):\n\n**Langkah 1: Menentukan perubahan konsentrasi H⁺**\n[H⁺]₄ / [H⁺]₂ = 0,02 / 0,01 = 2\n*Artinya konsentrasi H⁺ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nKarena laju reaksi (v) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nv₄ / v₂ = t₂ / t₄ = 73 / 19 ≈ 3,84\n*Artinya laju reaksi meningkat sekitar 3,84 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap H⁺ (z)**\n(2)ᶻ ≈ 3,84  =>  z = 2\n*Maka orde reaksi terhadap H⁺ adalah 2 (karena 2² = 4, yang sangat dekat dengan 3,84).*\n\n5. Persamaan Laju Reaksi\nv = k[BrO₃⁻]ˣ[Br⁻]ʸ[H⁺]ᶻ\nv = k[BrO₃⁻][Br⁻][H⁺]²\n\n➤ KESIMPULAN\nBerdasarkan hasil analisis dan perhitungan orde masing-masing reaktan:\n• Orde terhadap BrO₃⁻ = 1\n• Orde terhadap Br⁻ = 1\n• Orde terhadap H⁺ = 2\nMaka, persamaan laju reaksinya adalah v = k[BrO₃⁻][Br⁻][H⁺]². Jawaban yang tepat adalah opsi C.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (v = k [BrO₃⁻][H⁺]²) ────────── SALAH, mengabaikan reaktan Br⁻ yang memiliki orde 1.\n• Opsi B (v = k [Br⁻][H⁺]²) ─────────── SALAH, mengabaikan reaktan BrO₃⁻ yang memiliki orde 1.\n• Opsi C (v = k [BrO₃⁻][Br⁻][H⁺]²) ───── BENAR, sesuai dengan hasil perhitungan semua orde reaksi.\n• Opsi D (v = k [BrO₃⁻][Br⁻][H⁺]) ────── SALAH, karena orde terhadap H⁺ yang benar adalah 2, bukan 1.\n• Opsi E (v = k [BrO₃⁻][Br⁻]²[H⁺]) ───── SALAH, karena orde terhadap Br⁻ adalah 1 dan H⁺ adalah 2.",
    supportingMaterial: "Persamaan laju reaksi diperoleh dengan menentukan orde reaksi masing-masing reaktan dari data eksperimen konsentrasi terhadap waktu atau laju reaksi."
  },
  {
    id: 32,
    text: "Hasil percobaan reaksi: 2NO(g) + 2H₂(g) → N₂(g) + 2H₂O(g)\nDiperoleh data sebagai berikut:\n\n| No. | (NO) M | (H₂) M | Laju Reaksi |\n| :---: | :---: | :---: | :---: |\n| 1. | 0,6 | 0,1 | 3,2 |\n| 2. | 0,6 | 0,3 | 9,6 |\n| 3. | 0,2 | 0,5 | 1,0 |\n| 4. | 0,4 | 0,5 | 4,0 |\n\nOrde reaksi untuk reaksi di atas adalah ....",
    options: [
      {
        key: "A",
        text: "1,0"
      },
      {
        key: "B",
        text: "1,5"
      },
      {
        key: "C",
        text: "2,0"
      },
      {
        key: "D",
        text: "2,5"
      },
      {
        key: "E",
        text: "3,0"
      }
    ],
    correctAnswer: "E",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: 2NO(g) + 2H₂(g) → N₂(g) + 2H₂O(g)\n• Data Percobaan:\n  - Percobaan 1: [NO] = 0,6 M, [H₂] = 0,1 M, v = 3,2\n  - Percobaan 2: [NO] = 0,6 M, [H₂] = 0,3 M, v = 9,6\n  - Percobaan 3: [NO] = 0,2 M, [H₂] = 0,5 M, v = 1,0\n  - Percobaan 4: [NO] = 0,4 M, [H₂] = 0,5 M, v = 4,0\n\n➤ DITANYA\nOrde reaksi total untuk reaksi di atas.\n\n➤ DIJAWAB\n\n1. Penentuan Orde Reaksi terhadap H₂ (orde = y)\nBandingkan Percobaan 1 and 2, saat [NO] konstan (0,6 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi H₂**\n[H₂]₂ / [H₂]₁ = 0,3 / 0,1 = 3\n*Artinya konsentrasi H₂ dinaikkan 3 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₂ / v₁ = 9,6 / 3,2 = 3\n*Artinya laju reaksi meningkat 3 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap H₂ (y)**\n(3)ʸ = 3  =>  y = 1\n*Maka orde reaksi terhadap H₂ adalah 1.*\n\n2. Penentuan Orde Reaksi terhadap NO (orde = x)\nBandingkan Percobaan 3 and 4, saat [H₂] konstan (0,5 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi NO**\n[NO]₄ / [NO]₃ = 0,4 / 0,2 = 2\n*Artinya konsentrasi NO dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₄ / v₃ = 4,0 / 1,0 = 4\n*Artinya laju reaksi meningkat 4 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap NO (x)**\n(2)ˣ = 4  =>  x = 2\n*Maka orde reaksi terhadap NO adalah 2.*\n\n3. Penentuan Orde Reaksi Total\nOrde reaksi total = x + y = 2 + 1 = 3,0\n\n➤ KESIMPULAN\nBerdasarkan hasil analisis, orde reaksi terhadap H₂ adalah 1 dan terhadap NO adalah 2. Maka, orde reaksi total adalah 2 + 1 = 3,0. Jawaban yang tepat adalah opsi E.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (1,0) ───────── SALAH, merupakan orde reaksi terhadap H₂.\n• Opsi B (1,5) ───────── SALAH, bukan nilai orde reaksi yang sesuai.\n• Opsi C (2,0) ───────── SALAH, merupakan orde reaksi terhadap NO.\n• Opsi D (2,5) ───────── SALAH, tidak sesuai dengan perhitungan jumlah orde.\n• Opsi E (3,0) ───────── BENAR, merupakan hasil penjumlahan orde reaksi NO (2) dan H₂ (1).",
    supportingMaterial: "Orde reaksi total reaksi ditentukan dengan menjumlahkan orde reaksi dari masing-masing reaktan yang terlibat."
  },
  {
    id: 33,
    text: "Data berikut diperoleh dari reaksi antara hidrogen dan nitrogen oksida pada suhu 700°C.\n2H₂(g) + 2NO(g) → 2H₂O(g) + N₂(g)\n\n| Percobaan | [H₂] | [NO] | Laju (M/det) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,0100 | 0,0250 | 2,4 x 10⁻⁶ |\n| 2 | 0,0050 | 0,0250 | 1,2 x 10⁻⁶ |\n| 3 | 0,0100 | 0,0125 | 0,6 x 10⁻⁶ |\n\nHukum atau rumus laju reaksinya adalah ...",
    options: [
      {
        key: "A",
        text: "V = k [H₂] [NO]"
      },
      {
        key: "B",
        text: "V = k [H₂]² [NO]"
      },
      {
        key: "C",
        text: "V = k [H₂] [NO]²"
      },
      {
        key: "D",
        text: "V = k [H₂]² [NO]²"
      },
      {
        key: "E",
        text: "V = k [H₂] [NO]³"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: 2H₂(g) + 2NO(g) → 2H₂O(g) + N₂(g) (pada suhu 700°C)\n• Data Percobaan:\n  - Percobaan 1: [H₂] = 0,0100 M, [NO] = 0,0250 M, v = 2,4 × 10⁻⁶ M/det\n  - Percobaan 2: [H₂] = 0,0050 M, [NO] = 0,0250 M, v = 1,2 × 10⁻⁶ M/det\n  - Percobaan 3: [H₂] = 0,0100 M, [NO] = 0,0125 M, v = 0,6 × 10⁻⁶ M/det\n\n➤ DITANYA\nHukum atau rumus laju reaksinya.\n\n➤ DIJAWAB\n\n1. Penentuan Orde Reaksi terhadap H₂ (orde = x)\nBandingkan Percobaan 1 and 2, saat [NO] konstan (0,0250 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi H₂**\n[H₂]₂ / [H₂]₁ = 0,0050 / 0,0100 = 0,5\n*Artinya konsentrasi H₂ diubah menjadi 0,5 kali semula.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₂ / v₁ = (1,2 × 10⁻⁶) / (2,4 × 10⁻⁶) = 0,5\n*Artinya laju reaksi diubah menjadi 0,5 kali semula.*\n\n**Langkah 3: Menentukan orde reaksi terhadap H₂ (x)**\n(0,5)ˣ = 0,5  =>  x = 1\n*Maka orde reaksi terhadap H₂ adalah 1.*\n\n2. Penentuan Orde Reaksi terhadap NO (orde = y)\nBandingkan Percobaan 1 and 3, saat [H₂] konstan (0,0100 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi NO**\n[NO]₃ / [NO]₁ = 0,0125 / 0,0250 = 0,5\n*Artinya konsentrasi NO diubah menjadi 0,5 kali semula.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nv₃ / v₁ = (0,6 × 10⁻⁶) / (2,4 × 10⁻⁶) = 0,25\n*Artinya laju reaksi diubah menjadi 0,25 kali semula.*\n\n**Langkah 3: Menentukan orde reaksi terhadap NO (y)**\n(0,5)ʸ = 0,25  =>  y = 2\n*Maka orde reaksi terhadap NO adalah 2.*\n\n3. Penyusunan Hukum atau Rumus Laju Reaksi\nHukum laju reaksi umum: v = k [H₂]ˣ [NO]ʸ\nSubstitusi nilai x = 1 dan y = 2:\nv = k [H₂] [NO]²\n\n➤ KESIMPULAN\nBerdasarkan analisis data percobaan, reaksi berorde 1 terhadap H₂ dan berorde 2 terhadap NO. Dengan demikian, rumus laju reaksinya adalah v = k [H₂] [NO]². Jawaban yang tepat adalah opsi C.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (V = k [H₂] [NO]) ───────── SALAH, karena orde reaksi terhadap NO terbukti bernilai 2, bukan 1.\n• Opsi B (V = k [H₂]² [NO]) ──────── SALAH, karena orde terhadap H₂ bernilai 1 dan NO bernilai 2 (terbalik).\n• Opsi C (V = k [H₂] [NO]²) ──────── BENAR, sesuai dengan hasil perhitungan orde masing-masing reaktan.\n• Opsi D (V = k [H₂]² [NO]²) ─────── SALAH, karena orde terhadap H₂ yang benar adalah 1.\n• Opsi E (V = k [H₂] [NO]³) ──────── SALAH, karena orde terhadap NO yang benar adalah 2, bukan 3.",
    supportingMaterial: "Rumus laju reaksi (hukum laju reaksi) ditentukan dengan mencari orde reaksi masing-masing reaktan dari data eksperimen konsentrasi terhadap laju reaksi."
  },
  {
    id: 34,
    text: "Reaksi: NO₂(g) + CO(g) → NO(g) + CO₂(g) adalah reaksi orde dua terhadap gas NO₂ dan orde nol terhadap gas CO. Perhatikan pernyataan berikut terkait reaksi tersebut:\n\nI. Persamaan laju reaksi untuk reaksi tersebut adalah v = k[NO₂] [CO]\nII. Reaksi akan menjadi 4 kali lebih cepat jika konsentrasi gas NO₂ dan gas CO dinaikkan menjadi 2 kali lebih besar.\nIII. Satuan tetapan laju (k) untuk reaksi tersebut adalah mol⁻¹ .L.detik⁻¹\nIV. Hubungan konsentrasi dan laju reaksi untuk masing-masing pereaksi adalah\n\n![Grafik Hubungan](https://roboguru-forum-cdn.ruangguru.com/440173c2-92e9-4d4d-ba63-fd9946dee0eb.png?convert=png)\n\nPernyataan yang benar adalah...",
    options: [
      {
        key: "A",
        text: "1 dan 2"
      },
      {
        key: "B",
        text: "1 dan 3"
      },
      {
        key: "C",
        text: "2 dan 3"
      },
      {
        key: "D",
        text: "3 dan 4"
      },
      {
        key: "E",
        text: "4 dan 1"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: NO₂(g) + CO(g) → NO(g) + CO₂(g)\n• Orde reaksi terhadap NO₂ = 2\n• Orde reaksi terhadap CO = 0\n\n➤ DITANYA\nPernyataan yang benar di antara I, II, III, dan IV.\n\n➤ DIJAWAB\n\n1. Analisis Pernyataan I (Persamaan Laju Reaksi)\nHukum laju reaksi umum untuk reaksi ini adalah:\nv = k [NO₂]ˣ [CO]ʸ\n\nKarena orde terhadap NO₂ adalah 2 (x = 2) dan terhadap CO adalah 0 (y = 0), maka persamaan laju reaksinya adalah:\nv = k [NO₂]² [CO]⁰  =>  v = k [NO₂]²\n\nPernyataan I menyatakan bahwa persamaan lajunya adalah v = k[NO₂][CO]. Ini adalah pernyataan yang salah.\n\n2. Analisis Pernyataan II (Pengaruh Konsentrasi terhadap Laju Reaksi)\nJika konsentrasi NO₂ dan CO masing-masing dinaikkan menjadi 2 kali lipat:\nv_baru = k (2[NO₂])² = 4 × k [NO₂]² = 4 × v_awal\n*Laju reaksi menjadi 4 kali lebih cepat.*\nKenaikan konsentrasi CO tidak memengaruhi laju karena ordenya adalah nol. Dengan demikian, Pernyataan II terbukti benar.\n\n3. Analisis Pernyataan III (Satuan Tetapan Laju k)\nKarena reaksi memiliki orde total 2 (2 + 0 = 2), maka konstanta laju k dihitung dengan rumus:\nk = v / [NO₂]²\n\nSatuan v adalah mol L⁻¹ s⁻¹ (atau M s⁻¹), sedangkan satuan [NO₂] adalah mol L⁻¹ (atau M).\nk = (mol L⁻¹ s⁻¹) / (mol L⁻¹)²\nSatuan k = L mol⁻¹ s⁻¹ (atau M⁻¹ s⁻¹)\n\nDengan demikian, Pernyataan III terbukti benar.\n\n4. Analisis Pernyataan IV (Hubungan Konsentrasi dan Laju Reaksi)\n• Orde reaksi terhadap NO₂ = 2, sehingga hubungan v terhadap [NO₂] berbentuk kurva parabolik (v sebanding dengan [NO₂]²), bukan garis lurus.\n• Orde reaksi terhadap CO = 0, sehingga hubungan v terhadap [CO] berbentuk garis lurus mendatar (horizontal), karena perubahan [CO] sama sekali tidak memengaruhi laju reaksi.\nOleh karena itu, Pernyataan IV terbukti salah.\n\n➤ KESIMPULAN\nPernyataan yang benar adalah pernyataan II dan III. Jawaban yang tepat adalah 2 dan 3 (opsi C).\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (1 dan 2) ── SALAH, karena pernyataan I terbukti salah.\n• Opsi B (1 dan 3) ── SALAH, karena pernyataan I terbukti salah.\n• Opsi C (2 dan 3) ── BENAR, karena kedua pernyataan tersebut terbukti benar secara teoritis.\n• Opsi D (3 dan 4) ── SALAH, karena pernyataan IV terbukti salah dari bentuk grafiknya.\n• Opsi E (4 dan 1) ── SALAH, karena pernyataan I dan IV sama-sama salah.",
    supportingMaterial: "Persamaan laju reaksi ditentukan oleh orde reaksi masing-masing pereaksi. Untuk reaksi orde total dua, laju reaksi berbanding lurus dengan kuadrat konsentrasi pereaksi berorde dua, dan satuan dari tetapan lajunya adalah mol⁻¹ . L . detik⁻¹."
  },
  {
    id: 35,
    text: "Percobaan kinetika reaksi: NO(g) + H₂(g) → produk, menghasilkan data sebagai berikut:\n\n| Percobaan | Konsentrasi Awal [NO] (M) | Konsentrasi Awal [H₂] (M) | Waktu Reaksi (s) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,4 | 0,01 | 150 |\n| 2 | 0,8 | 0,01 | 75 |\n| 3 | 1,2 | 0,01 | 50 |\n\nBerdasarkan data percobaan di atas, orde reaksi terhadap NO adalah ....",
    options: [
      {
        key: "A",
        text: "nol"
      },
      {
        key: "B",
        text: "setengah (+½)"
      },
      {
        key: "C",
        text: "negatif satu (–1)"
      },
      {
        key: "D",
        text: "satu (+1)"
      },
      {
        key: "E",
        text: "dua (+2)"
      }
    ],
    correctAnswer: "D",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: NO(g) + H₂(g) → produk\n• Data Percobaan:\n  - Percobaan 1: [NO] = 0,4 M, [H₂] = 0,01 M, t = 150 s\n  - Percobaan 2: [NO] = 0,8 M, [H₂] = 0,01 M, t = 75 s\n  - Percobaan 3: [NO] = 1,2 M, [H₂] = 0,01 M, t = 50 s\n\n➤ DITANYA\nOrde reaksi terhadap NO.\n\n➤ DIJAWAB\n\n1. Hubungan Laju Reaksi (v) dan Waktu Reaksi (t)\nLaju reaksi (v) berbanding terbalik dengan waktu reaksi (t):\nv ∝ 1/t\n\n2. Penentuan Orde Reaksi terhadap NO (orde = x)\nKita pilih data percobaan di mana konsentrasi H₂ dijaga konstan. Pada percobaan 1, 2, dan 3, konsentrasi H₂ konstan pada 0,01 M.\nBandingkan percobaan 1 and 2:\n\n**Langkah 1: Menentukan perubahan konsentrasi NO**\n[NO]₂ / [NO]₁ = 0,8 / 0,4 = 2\n*Artinya konsentrasi NO dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (v)**\nKarena laju reaksi (v) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nv₂ / v₁ = t₁ / t₂ = 150 / 75 = 2\n*Artinya laju reaksi meningkat 2 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap NO (x)**\n(2)ˣ = 2  =>  x = 1\n*Maka orde reaksi terhadap NO adalah 1.*\n\n**Verifikasi dengan membandingkan percobaan 1 dan 3:**\n• Perubahan konsentrasi: [NO]₃ / [NO]₁ = 1,2 / 0,4 = 3\n• Perubahan laju reaksi: v₃ / v₁ = t₁ / t₃ = 150 / 50 = 3\n• Hubungan orde: (3)ˣ = 3  =>  x = 1\n*Hasil ini memvalidasi secara konsisten bahwa orde reaksi terhadap NO adalah 1.*\n\n➤ KESIMPULAN\nBerdasarkan perhitungan, nilai orde reaksi terhadap NO adalah 1. Jawaban yang tepat adalah opsi D.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (nol) ── SALAH, jika orde nol, perubahan konsentrasi NO tidak akan mengubah waktu reaksi.\n• Opsi B (setengah (+½)) ── SALAH, tidak sesuai dengan hasil perhitungan matematika perbandingan laju.\n• Opsi C (negatif satu (–1)) ── SALAH, jika orde negatif, peningkatan konsentrasi justru akan melambatkan laju (waktu reaksi menjadi lebih lama).\n• Opsi D (satu (+1)) ── BENAR, peningkatan konsentrasi NO berbanding lurus dengan peningkatan laju (penurunan waktu reaksi) dengan faktor yang persis sama.\n• Opsi E (dua (+2)) ── SALAH, jika orde dua, kenaikan 2 kali lipat konsentrasi akan mempercepat reaksi 4 kali lipat, bukan 2 kali lipat.",
    supportingMaterial: "Orde reaksi dapat ditentukan dengan membandingkan laju reaksi atau waktu reaksi (v ∝ (1)(t)⁻¹) dari dua percobaan yang salah satu pereaksinya memiliki konsentrasi tetap."
  },
  {
    id: 36,
    text: "Pada temperatur 500 K, laju reaksi:\nNO₂(g) + CO(g) → NO(g) + CO₂(g)\ndisajikan dalam bentuk grafik berikut.\n\n![Grafik Reaksi](https://imgix3.ruangguru.com/assets/ruang_belajar/questions/q_sqwnzi9248.PNG)\n\nBerdasarkan grafik tersebut maka persamaan laju reaksinya adalah ...",
    options: [
      {
        key: "A",
        text: "r = k[NO₂]"
      },
      {
        key: "B",
        text: "r = k[NO₂]²"
      },
      {
        key: "C",
        text: "r = k[CO]"
      },
      {
        key: "D",
        text: "r = k[NO₂][CO]"
      },
      {
        key: "E",
        text: "r = k[NO₂][CO]⁻¹"
      }
    ],
    correctAnswer: "B",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: NO₂(g) + CO(g) → NO(g) + CO₂(g)\n• Grafik (berdasarkan gambar stimulus): Grafik hubungan laju reaksi terhadap NO₂ berbentuk kurva parabolik, sedangkan grafik hubungan laju reaksi terhadap CO berbentuk garis horizontal lurus mendatar.\n\n➤ DITANYA\nPersamaan laju reaksi berdasarkan grafik.\n\n➤ DIJAWAB\n\nBerdasarkan pengamatan bentuk grafik:\n1. Hubungan laju (r) terhadap konsentrasi CO adalah garis lurus horizontal mendatar. Ini berarti berapapun perubahan konsentrasi CO, laju reaksi tidak berubah. Dengan demikian, orde reaksi terhadap CO adalah 0.\n2. Hubungan laju (r) terhadap konsentrasi NO₂ adalah kurva parabolik melengkung ke atas. Ini menunjukkan hubungan kuadratik, di mana jika konsentrasi NO₂ dinaikkan, laju reaksi meningkat secara eksponensial (pangkat dua). Dengan demikian, orde reaksi terhadap NO₂ adalah 2.\n\nMenyusun persamaan laju:\nr = k [NO₂]² [CO]⁰\nKarena [CO]⁰ = 1, maka:\nr = k [NO₂]²\n\nSebagai catatan teoritis (verifikasi), secara eksperimen mekanisme reaksi tersebut di temperatur 500 K tahap penentu lajunya (tahap lambat) melibatkan tumbukan antara dua molekul NO₂:\nTahap 1: NO₂ + NO₂ → NO₃ + NO (lambat)\nTahap 2: NO₃ + CO → NO₂ + CO₂ (cepat)\nPersamaan laju hanya bergantung pada reaktan di tahap lambat, yaitu r = k [NO₂]².\n\n➤ KESIMPULAN\nPersamaan laju reaksinya adalah r = k[NO₂]². Jawaban yang tepat adalah opsi B.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (r = k[NO₂]) ── SALAH, ini menyatakan orde 1 terhadap NO₂, padahal grafiknya melengkung (parabola).\n• Opsi B (r = k[NO₂]²) ── BENAR, sesuai dengan bentuk grafik parabola untuk NO₂ (orde 2) dan garis mendatar untuk CO (orde 0).\n• Opsi C (r = k[CO]) ── SALAH, gas CO berorde nol sehingga seharusnya tidak masuk dalam persamaan laju.\n• Opsi D (r = k[NO₂][CO]) ── SALAH, ini mengasumsikan orde 1 untuk kedua pereaksi, bertentangan dengan visualisasi grafik.\n• Opsi E (r = k[NO₂][CO]⁻¹) ── SALAH, CO bukan berorde negatif dan hubungan NO₂ adalah kuadratik, bukan linier.",
    supportingMaterial: "Pada reaksi kompleks, persamaan laju ditentukan oleh tahap yang paling lambat (rate-determining step). Reaksi antara NO₂ dan CO adalah reaksi multi-tahap yang lajunya bergantung pada konsentrasi NO₂."
  },
  {
    id: 37,
    text: "Reaksi fasa gas: 2NO(g) + Br₂(g) → 2NOBr(g)\nDilakukan dalam wadah tertutup dengan konsentrasi awal reaktan yang berbeda-beda. Pada tabel di bawah ini, yang dimaksud dengan waktu reaksi (t) adalah waktu awal reaksi sampai hilangnya warna Br₂.\n\n| Percobaan | [NO]₀ (M) | [Br₂]₀ (M) | t (menit) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,10 | 0,05 | 4 |\n| 2 | 0,10 | 0,10 | 2 |\n| 3 | 0,20 | 0,05 | 1 |\n\nBerdasarkan data ini, persamaan laju reaksi tersebut adalah ....",
    options: [
      {
        key: "A",
        text: "r = k[NO]²"
      },
      {
        key: "B",
        text: "r = k[Br₂]"
      },
      {
        key: "C",
        text: "r = k[NO][Br₂]"
      },
      {
        key: "D",
        text: "r = k[NO][Br₂]²"
      },
      {
        key: "E",
        text: "r = k[NO]²[Br₂]"
      }
    ],
    correctAnswer: "E",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: 2NO(g) + Br₂(g) → 2NOBr(g)\n• Data Percobaan:\n  - Percobaan 1: [NO]₀ = 0,10 M, [Br₂]₀ = 0,05 M, t = 4 menit\n  - Percobaan 2: [NO]₀ = 0,10 M, [Br₂]₀ = 0,10 M, t = 2 menit\n  - Percobaan 3: [NO]₀ = 0,20 M, [Br₂]₀ = 0,05 M, t = 1 menit\n\n➤ DITANYA\nPersamaan laju reaksi.\n\n➤ DIJAWAB\n\nLaju reaksi (r) berbanding terbalik dengan waktu reaksi (t):\nr ∝ 1/t\n\n1. Menentukan Orde Reaksi terhadap Br₂ (misalkan y)\nBandingkan Percobaan 1 dan 2 (saat [NO] konstan pada 0,10 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi Br₂**\n[Br₂]₂ / [Br₂]₁ = 0,10 / 0,05 = 2\n*Artinya konsentrasi Br₂ dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (r)**\nKarena laju reaksi (r) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nr₂ / r₁ = t₁ / t₂ = 4 / 2 = 2\n*Artinya laju reaksi meningkat 2 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap Br₂ (y)**\n(2)ʸ = 2  =>  y = 1\n*Maka orde reaksi terhadap Br₂ adalah 1.*\n\n2. Menentukan Orde Reaksi terhadap NO (misalkan x)\nBandingkan Percobaan 1 dan 3 (saat [Br₂] konstan pada 0,05 M):\n\n**Langkah 1: Menentukan perubahan konsentrasi NO**\n[NO]₃ / [NO]₁ = 0,20 / 0,10 = 2\n*Artinya konsentrasi NO dinaikkan 2 kali lipat.*\n\n**Langkah 2: Menentukan perubahan laju reaksi (r)**\nKarena laju reaksi (r) berbanding terbalik dengan waktu reaksi (t), maka perbandingannya adalah:\nr₃ / r₁ = t₁ / t₃ = 4 / 1 = 4\n*Artinya laju reaksi meningkat 4 kali lipat.*\n\n**Langkah 3: Menentukan orde reaksi terhadap NO (x)**\n(2)ˣ = 4  =>  x = 2\n*Maka orde reaksi terhadap NO adalah 2.*\n\n3. Menyusun Persamaan Laju Reaksi\nBentuk umum: r = k [NO]ˣ [Br₂]ʸ\nSubstitusi nilai x = 2 dan y = 1:\nr = k [NO]² [Br₂]\n\n➤ KESIMPULAN\nBerdasarkan perhitungan orde reaksi secara eksperimen di atas, persamaan laju reaksinya adalah r = k[NO]²[Br₂]. Jawaban yang tepat adalah opsi E.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (r = k[NO]²) ── SALAH, karena mengabaikan keterlibatan orde reaksi terhadap Br₂ yang terbukti bernilai 1.\n• Opsi B (r = k[Br₂]) ── SALAH, karena mengabaikan keterlibatan orde reaksi terhadap NO yang terbukti bernilai 2.\n• Opsi C (r = k[NO][Br₂]) ── SALAH, karena orde NO seharusnya 2, bukan 1.\n• Opsi D (r = k[NO][Br₂]²) ── SALAH, orde terhadap NO dan Br₂ terbalik posisinya.\n• Opsi E (r = k[NO]²[Br₂]) ── BENAR, perumusan laju ini sesuai dengan hasil perhitungan nilai orde (2 untuk NO dan 1 untuk Br₂).",
    supportingMaterial: "Persamaan laju reaksi ditentukan dengan mencari orde masing-masing reaktan dari data eksperimen. Karena laju berbanding terbalik dengan waktu, digunakan perbandingan waktu: (C₂/C₁)ⁿ = t₁/t₂."
  },
  {
    id: 38,
    text: "Dalam wadah tertutup, penguraian sulfuril klorida (SO₂Cl₂) menurut reaksi:\nSO₂Cl₂(g) → SO₂(g) + Cl₂(g)\nMempunyai laju r = k[SO₂Cl₂]. Pernyataan yang benar untuk reaksi tersebut adalah ....",
    options: [
      {
        key: "A",
        text: "Laju reaksi (r) akan semakin cepat selama reaksi berlangsung"
      },
      {
        key: "B",
        text: "Laju reaksi (r) menjadi lebih cepat jika volume wadah diperbesar"
      },
      {
        key: "C",
        text: "Konsentrasi SO₂ akan bertambah dengan laju sebesar r"
      },
      {
        key: "D",
        text: "Konsentrasi SO₂Cl₂ akan bertambah dengan laju sebesar r"
      },
      {
        key: "E",
        text: "Satuan konstanta laju reaksi (k) adalah M⁻¹s⁻¹"
      }
    ],
    correctAnswer: "C",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: SO₂Cl₂(g) → SO₂(g) + Cl₂(g)\n• Persamaan laju reaksi: r = k[SO₂Cl₂]\n\n➤ DITANYA\nPernyataan yang benar mengenai reaksi tersebut dari kelima opsi yang tersedia.\n\n➤ DIJAWAB\n\nBerdasarkan persamaan laju reaksi r = k[SO₂Cl₂]¹, diketahui bahwa reaksi ini berorde 1 terhadap SO₂Cl₂.\n\nBerdasarkan stoikiometri reaksi (koefisien reaksi):\nLaju reaksi (r) dapat dinyatakan sebagai:\nr = -d[SO₂Cl₂]/dt = +d[SO₂]/dt = +d[Cl₂]/dt\n*(Tanda negatif menunjukkan pengurangan konsentrasi reaktan per satuan waktu, sedangkan tanda positif menunjukkan pertambahan konsentrasi produk per satuan waktu).*\n\nMari kita analisis parameter laju dan konsentrasi:\n\n1. **Pengaruh Waktu terhadap Laju Reaksi**\nSeiring berjalannya reaksi, reaktan SO₂Cl₂ terus dikonsumsi untuk menghasilkan produk, sehingga konsentrasi [SO₂Cl₂] akan terus berkurang seiring waktu. Berdasarkan persamaan r = k[SO₂Cl₂], karena laju reaksi sebanding dengan konsentrasi reaktan, maka laju reaksi (r) juga akan semakin melambat seiring waktu.\n\n2. **Pengaruh Perubahan Volume Wadah**\nMolaritas atau konsentrasi molar (M) didefinisikan sebagai:\nM = mol / Volume\nJika volume wadah diperbesar, maka penyebut pada rumus konsentrasi bertambah, menyebabkan konsentrasi gas (M) menurun secara proporsional. Penurunan konsentrasi reaktan ini akan mengakibatkan laju reaksi (r) menurun (melambat).\n\n3. **Laju Pembentukan Produk**\nKarena koefisien reaksi SO₂ sama persis dengan koefisien SO₂Cl₂ (perbandingan koefisien 1 : 1), maka laju pembentukan produk SO₂ akan tepat sama dengan besarnya laju reaksi keseluruhan (r).\n\n4. **Menentukan Satuan Konstanta Laju Reaksi (k)**\nBerdasarkan persamaan hukum laju:\nr = k [SO₂Cl₂]\nk = r / [SO₂Cl₂]\n\nSubstitusi satuan:\nk = (M s⁻¹) / M = s⁻¹ (atau det⁻¹)\n\n➤ KESIMPULAN\nPernyataan yang benar secara teoritis untuk reaksi tersebut adalah bahwa konsentrasi SO₂ (sebagai produk) akan bertambah dengan besaran laju sebesar r. Jawaban yang tepat adalah opsi C.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (Laju reaksi (r) akan semakin cepat selama reaksi berlangsung) ── SALAH, seiring berjalannya waktu konsentrasi reaktan berkurang sehingga laju akan semakin lambat.\n• Opsi B (Laju reaksi (r) menjadi lebih cepat jika volume wadah diperbesar) ── SALAH, memperbesar volume akan menurunkan konsentrasi molar, sehingga laju reaksi justru akan melambat.\n• Opsi C (Konsentrasi SO₂ akan bertambah dengan laju sebesar r) ── BENAR, karena koefisien SO₂ sama dengan reaktan SO₂Cl₂, sehingga laju pertambahannya sebanding dan bernilai r.\n• Opsi D (Konsentrasi SO₂Cl₂ akan bertambah dengan laju sebesar r) ── SALAH, SO₂Cl₂ adalah reaktan (pereaksi), sehingga seiring waktu konsentrasinya pasti berkurang, bukan bertambah.\n• Opsi E (Satuan konstanta laju reaksi (k) adalah M⁻¹s⁻¹) ── SALAH, untuk reaksi orde 1, satuan tetapan laju (k) yang tepat adalah s⁻¹, bukan M⁻¹ s⁻¹.",
    supportingMaterial: "Laju reaksi menyatakan besarnya pengurangan konsentrasi reaktan atau pertambahan konsentrasi produk tiap satuan waktu. Hubungan laju masing-masing zat berbanding lurus dengan koefisien reaksinya."
  },
  {
    id: 39,
    text: "Reaksi berikut merupakan reaksi orde 1 terhadap H₂O₂.\n2H₂O₂(aq) → 2H₂O(l) + O₂(g)\nJika laju awal penguraian H₂O₂, adalah 5,6 × 10⁻⁵ M/s maka laju reaksi pada saat [H₂O₂] tersisa 25% adalah ...",
    options: [
      {
        key: "A",
        text: "1,4 × 10⁻⁵"
      },
      {
        key: "B",
        text: "1,8 × 10⁻⁵"
      },
      {
        key: "C",
        text: "2,7 × 10⁻⁵"
      },
      {
        key: "D",
        text: "5,4 × 10⁻⁵"
      },
      {
        key: "E",
        text: "7,2 × 10⁻⁵"
      }
    ],
    correctAnswer: "A",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: 2H₂O₂(aq) → 2H₂O(l) + O₂(g)\n• Orde reaksi terhadap H₂O₂ = 1\n• Laju awal (v₁) = 5,6 × 10⁻⁵ M/s\n• Konsentrasi sisa ([H₂O₂]₂) = 25% dari konsentrasi awal = 0,25 [H₂O₂]₁\n\n➤ DITANYA\nLaju reaksi pada saat reaktan tersisa 25% (v₂).\n\n➤ DIJAWAB\n\nKarena reaksi berorde 1 terhadap H₂O₂, maka persamaan laju reaksinya adalah:\nv = k [H₂O₂]\n\nBerdasarkan persamaan tersebut, besarnya laju reaksi (v) berbanding lurus secara linear dengan konsentrasi reaktan [H₂O₂]. Kita dapat menyusun perbandingan matematis sebagai berikut:\n\nv₂ / v₁ = [H₂O₂]₂ / [H₂O₂]₁\nv₂ / (5,6 × 10⁻⁵) = (0,25 [H₂O₂]₁) / [H₂O₂]₁\nv₂ / (5,6 × 10⁻⁵) = 0,25\n\nMaka, nilai laju reaksi v₂ dapat dihitung:\nv₂ = 0,25 × 5,6 × 10⁻⁵ M/s\nv₂ = 1,4 × 10⁻⁵ M/s\n\n➤ KESIMPULAN\nLaju reaksi pada saat [H₂O₂] tersisa 25% adalah 1,4 × 10⁻⁵ M/s. Jawaban yang tepat adalah opsi A.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (1,4 × 10⁻⁵) ── BENAR, hasil ini didapat karena konsentrasi turun menjadi seperempat kalinya, sehingga laju reaksi pada orde 1 juga turun menjadi seperempat kalinya secara proporsional.\n• Opsi B (1,8 × 10⁻⁵) ── SALAH, nilai perhitungan kelipatan tidak tepat (bukan 0,25 kalinya).\n• Opsi C (2,7 × 10⁻⁵) ── SALAH, ini kira-kira separuh dari laju awal, yang berlaku jika sisa konsentrasi adalah 50%, bukan 25%.\n• Opsi D (5,4 × 10⁻⁵) ── SALAH, ini adalah nilai yang nyaris tidak berubah dari laju awalnya.\n• Opsi E (7,2 × 10⁻⁵) ── SALAH, laju reaksi pasti akan melambat seiring berkurangnya reaktan, tidak mungkin menjadi lebih cepat dari laju awalnya.",
    supportingMaterial: "Pada reaksi orde satu, laju reaksi berbanding lurus dengan konsentrasi reaktan pangkat satu (v = k[A]¹). Jika konsentrasi reaktan menjadi seperempat kalinya, maka laju reaksi juga akan menjadi seperempat kalinya."
  },
  {
    id: 40,
    text: "Diberikan data percobaan dari reaksi:\n2NO₂(g) → 2NO(g) + O₂(g)\n\n| Percobaan | [NO₂] awal (M) | Laju reaksi awal (M/s) |\n| :---: | :---: | :---: |\n| 1 | 0,01 | 7,1 × 10⁻⁵ |\n| 2 | 0,02 | 28,0 × 10⁻⁵ |\n\nHarga tetapan laju reaksi (k) berdasarkan data pada tabel adalah ....",
    options: [
      {
        key: "A",
        text: "0,01 L/mol.s"
      },
      {
        key: "B",
        text: "7,10 × 10⁻⁵ L/mol.s"
      },
      {
        key: "C",
        text: "1,4 × 10⁻² L/mol.s"
      },
      {
        key: "D",
        text: "0,71 L/mol.s"
      },
      {
        key: "E",
        text: "7,10 L/mol.s"
      }
    ],
    correctAnswer: "D",
    explanation: "=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: 2NO₂(g) → 2NO(g) + O₂(g)\n• Data Percobaan:\n  - Percobaan 1: [NO₂] awal = 0,01 M, Laju awal (v₁) = 7,1 × 10⁻⁵ M/s\n  - Percobaan 2: [NO₂] awal = 0,02 M, Laju awal (v₂) = 28,0 × 10⁻⁵ M/s\n\n➤ DITANYA\nHarga tetapan laju reaksi (k) beserta satuannya.\n\n➤ DIJAWAB\n\n1. Menentukan Orde Reaksi terhadap NO₂ (misalkan x)\nKita bandingkan data dari Percobaan 1 dan Percobaan 2 menggunakan perbandingan hukum laju:\n\nv₂ / v₁ = ([NO₂]₂ / [NO₂]₁)ˣ\n(28,0 × 10⁻⁵) / (7,1 × 10⁻⁵) = (0,02 / 0,01)ˣ\n3,94 ≈ (2)ˣ\n\nKarena 3,94 sangat mendekati nilai bulat 4, kita bulatkan secara empiris:\n4 = 2ˣ  =>  x = 2\n\nJadi, reaksi ini berorde 2 terhadap gas NO₂.\nPersamaan laju reaksi: v = k [NO₂]²\n\n2. Menghitung Harga Tetapan Laju Reaksi (k)\nKita dapat menggunakan data dari salah satu percobaan, misalnya Percobaan 1:\n\nv₁ = k [NO₂]₁²\n7,1 × 10⁻⁵ M/s = k × (0,01 M)²\n7,1 × 10⁻⁵ M/s = k × (10⁻⁴ M²)\n\nMaka, nilai k adalah:\nk = (7,1 × 10⁻⁵ M/s) / (10⁻⁴ M²)\nk = 7,1 × 10⁻¹ M⁻¹ s⁻¹\nk = 0,71 L mol⁻¹ s⁻¹\n\n*Catatan Satuan: Satuan M⁻¹ s⁻¹ setara secara dimensi dengan L mol⁻¹ s⁻¹.*\n\n➤ KESIMPULAN\nHarga tetapan laju reaksi (k) berdasarkan eksperimen adalah 0,71 L/mol.s. Jawaban yang tepat adalah opsi D.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A (0,01 L/mol.s) ── SALAH, ini adalah angka pengecoh yang diambil dari nilai konsentrasi awal pada percobaan 1, bukan nilai k.\n• Opsi B (7,10 × 10⁻⁵ L/mol.s) ── SALAH, ini adalah angka pengecoh yang diambil murni dari laju reaksi awal percobaan 1.\n• Opsi C (1,4 × 10⁻² L/mol.s) ── SALAH, hasil perhitungan k yang tidak tepat (indikasi kesalahan perpangkatan saat menghitung orde).\n• Opsi D (0,71 L/mol.s) ── BENAR, sesuai dengan hasil perhitungan pembagian eksponensial hukum laju reaksi berorde 2 secara cermat.\n• Opsi E (7,10 L/mol.s) ── SALAH, indikasi kurang teliti dalam proses pembagian pangkat eksponensial (10⁻⁵ dibagi 10⁻⁴ seharusnya menghasilkan 10⁻¹, bukan 10⁰).",
    supportingMaterial: "Untuk mencari konstanta laju reaksi (k), pertama-tama kita harus menentukan orde reaksinya. Kemudian substitusikan nilai konsentrasi dan laju reaksi dari salah satu percobaan ke dalam persamaan laju."
  }
];

export const GLOSSARY: GlossaryItem[] = [
  {
    "term": "Energi Kinetik",
    "definition": "Energi yang dimiliki oleh partikel karena gerakannya, di mana peningkatan suhu akan meningkatkan energi kinetik rata-rata partikel."
  },
  {
    "term": "Frekuensi Tumbukan",
    "definition": "Jumlah tumbukan yang terjadi antar partikel pereaksi per satuan waktu dalam suatu sistem."
  },
  {
    "term": "Energi Aktivasi (Ea)",
    "definition": "Energi ambang minimum yang harus melampaui agar tumbukan antar partikel menghasilkan reaksi kimia."
  },
  {
    "term": "Enzim",
    "definition": "Biokatalisator organik yang mempercepat reaksi kimia dalam makhluk hidup dengan sangat spesifik."
  },
  {
    "term": "HOTS",
    "definition": "Higher Order Thinking Skills (Kemampuan berpikir tingkat tinggi) yang mencakup analisis, evaluasi, dan kreasi."
  },
  {
    "term": "Inhibitor",
    "definition": "Zat yang bekerja sebaliknya dari katalis, yaitu memperlambat atau menghentikan laju reaksi."
  },
  {
    "term": "Katalis",
    "definition": "Zat yang mempercepat laju reaksi dengan menurunkan energi aktivasi tanpa ikut terkonsumsi secara permanen dalam reaksi."
  },
  {
    "term": "Katalis Heterogen",
    "definition": "Katalis yang berada dalam fase yang berbeda dengan reaktan (contoh: katalis padat dalam reaksi gas)."
  },
  {
    "term": "Katalis Homogen",
    "definition": "Katalis yang berada dalam fase yang sama dengan reaktan (contoh: gas dengan gas)."
  },
  {
    "term": "Kompleks Teraktivasi",
    "definition": "Keadaan transisi berenergi tinggi yang tidak stabil saat ikatan lama mulai putus dan ikatan baru mulai terbentuk."
  },
  {
    "term": "Konsentrasi",
    "definition": "Ukuran jumlah partikel zat dalam suatu volume pelarut. Semakin pekat konsentrasi, semakin sering peluang tumbukan."
  },
  {
    "term": "Konstanta Laju (k)",
    "definition": "Tetapan perbandingan spesifik untuk suatu reaksi pada suhu tertentu, menunjukkan kecepatan intrinsik reaksi."
  },
  {
    "term": "Laju Reaksi",
    "definition": "Perubahan konsentrasi reaktan atau produk per satuan waktu. Dinyatakan dalam M/s atau mol/L.detik."
  },
  {
    "term": "Luas Permukaan",
    "definition": "Total area bidang sentuh zat padat yang tersedia untuk bereaksi. Semakin halus partikel, semakin besar luas permukaannya."
  },
  {
    "term": "Molaritas (M)",
    "definition": "Satuan konsentrasi yang menyatakan jumlah mol zat terlarut dalam satu liter larutan."
  },
  {
    "term": "Orde Dua",
    "definition": "Kondisi di mana laju reaksi berubah secara kuadratik terhadap perubahan konsentrasi reaktan."
  },
  {
    "term": "Orde Nol",
    "definition": "Kondisi di mana laju reaksi konstan dan tidak dipengaruhi oleh perubahan konsentrasi reaktan."
  },
  {
    "term": "Orde Reaksi",
    "definition": "Bilangan pangkat yang menyatakan besarnya pengaruh konsentrasi reaktan terhadap laju reaksi."
  },
  {
    "term": "Orde Satu",
    "definition": "Kondisi di mana laju reaksi berubah secara linear (berbanding lurus) terhadap perubahan konsentrasi reaktan."
  },
  {
    "term": "Orientasi Tumbukan",
    "definition": "Arah atau posisi relatif partikel saat bertumbukan yang menentukan apakah tumbukan tersebut berhasil bereaksi atau tidak."
  },
  {
    "term": "Persamaan Laju Reaksi",
    "definition": "Hubungan matematis antara laju reaksi dengan konstanta laju (k) dan konsentrasi reaktan yang dipangkatkan ordenya."
  },
  {
    "term": "Suhu",
    "definition": "Ukuran energi kinetik rata-rata partikel. Kenaikan suhu meningkatkan kecepatan partikel sehingga tumbukan lebih energetik."
  },
  {
    "term": "Teori Tumbukan",
    "definition": "Teori yang menjelaskan mekanisme reaksi berdasarkan tumbukan antar partikel yang harus memiliki energi dan orientasi yang tepat."
  },
  {
    "term": "Tumbukan Efektif",
    "definition": "Tumbukan antar partikel yang menghasilkan pemutusan ikatan lama dan pembentukan ikatan baru karena memiliki energi ≥ Ea."
  },
  {
    "term": "Variabel Bebas",
    "definition": "Variabel yang sengaja diubah-ubah dalam eksperimen untuk melihat pengaruhnya (contoh: variasi suhu)."
  },
  {
    "term": "Variabel Kontrol",
    "definition": "Variabel yang dijaga tetap agar tidak mempengaruhi hasil eksperimen (contoh: volume larutan)."
  },
  {
    "term": "Variabel Terikat",
    "definition": "Variabel yang diukur sebagai hasil dari eksperimen (contoh: waktu reaksi atau laju reaksi)."
  }
];
