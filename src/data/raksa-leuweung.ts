import { Droplets, Mountain, Sprout, TreePine, type LucideIcon } from "lucide-react";

export const LEUWEUNG = {
  kutipan: "Leuweung ruksak, cai beak, manusa balangsak.",
  artiKutipan: "Hutan rusak, air habis, manusia sengsara — pepatah Sunda tentang hulu.",
  alasan: [
    { Icon: Droplets, judul: "Menjaga mata air", isi: "Akar pohon menahan air hujan agar meresap dan mengalir pelan ke Cimanuk." },
    { Icon: Mountain, judul: "Menahan longsor", isi: "Tutupan pohon di lereng mengikat tanah saat musim hujan." },
    { Icon: Sprout, judul: "Ekonomi petani", isi: "Pohon buah penaung memberi hasil tanpa membuka lahan baru." },
  ] as { Icon: LucideIcon; judul: string; isi: string }[],
  bibit: [
    { nama: "Rasamala", latin: "Altingia excelsa", peran: "Pohon asli hutan pegunungan Jawa Barat, tajuk tinggi peneduh hulu." },
    { nama: "Puspa", latin: "Schima wallichii", peran: "Tahan lahan kritis dan membantu memulihkan tanah terbuka." },
    { nama: "Alpukat", latin: "Persea americana", peran: "Pohon buah penaung yang dirawat petani dan memberi hasil panen." },
  ],
  alur: [
    { judul: "Kumpul & arahan", isi: "Perkenalan lokasi, keselamatan, dan cara tanam bersama pendamping petani." },
    { judul: "Gali & tanam", isi: "Lubang tanam, bibit, dan ajir bambu dipasang berkelompok." },
    { judul: "Tandai & data", isi: "Titik pohon dicatat dan diberi tanda adopsi untuk pemantauan." },
    { judul: "Rawat bersama", isi: "Petani lokal merawat bibit; kabar pertumbuhan dibagikan ke mitra." },
  ],
  bawa: ["Sepatu yang nyaman untuk tanah lereng", "Topi, jas hujan, dan baju ganti", "Botol minum isi ulang", "Bekal tanpa kemasan sekali pakai"],
  jalur: [
    { Icon: TreePine, judul: "Relawan tanam", isi: "Ikut turun langsung di kegiatan penanaman berikutnya." },
    { Icon: Sprout, judul: "Adopsi pohon", isi: "Perorangan, keluarga, atau kelas mengadopsi pohon dengan tanda nama." },
    { Icon: Mountain, judul: "Mitra & CSR", isi: "Perusahaan atau komunitas mendukung satu kawasan tanam bersama." },
  ] as { Icon: LucideIcon; judul: string; isi: string }[],
};
