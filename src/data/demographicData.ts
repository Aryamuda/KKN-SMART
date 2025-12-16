export const summaryData = {
  jumlahKK: 349,
  jumlahPenduduk: 1162,
  rataRataAnggotaKK: 3.3,
  rataRataUmur: 28.1,
  medianUmur: 28.0,
  rentangUmur: { min: 1, max: 65 },
  rasioJenisKelamin: 0.86,
};

export const ageGroupData = [
  { name: "Anak (0-17)", value: 364, percentage: 31.3, color: "hsl(var(--chart-1))" },
  { name: "Dewasa Muda (18-30)", value: 309, percentage: 26.6, color: "hsl(var(--chart-2))" },
  { name: "Dewasa (31-45)", value: 239, percentage: 20.6, color: "hsl(var(--chart-3))" },
  { name: "Dewasa Tua (46-60)", value: 198, percentage: 17.0, color: "hsl(var(--chart-4))" },
  { name: "Lansia (>60)", value: 52, percentage: 4.5, color: "hsl(var(--chart-5))" },
];

export const genderData = [
  { name: "Perempuan", value: 624, percentage: 53.7, color: "hsl(var(--chart-1))" },
  { name: "Laki-laki", value: 538, percentage: 46.3, color: "hsl(var(--chart-2))" },
];

export const occupationData = [
  { name: "IRT", value: 229, percentage: 19.7 },
  { name: "Anak Kecil", value: 157, percentage: 13.5 },
  { name: "Pelajar", value: 145, percentage: 12.5 },
  { name: "Petani", value: 70, percentage: 6.0 },
  { name: "Perantau", value: 66, percentage: 5.7 },
  { name: "Siswa", value: 40, percentage: 3.4 },
  { name: "petani", value: 38, percentage: 3.3 },
  { name: "Serabutan", value: 31, percentage: 2.7 },
  { name: "Mahasiswa", value: 30, percentage: 2.6 },
  { name: "Buruh", value: 27, percentage: 2.3 },
  { name: "Perangkat Desa", value: 27, percentage: 2.3 },
  { name: "Toko", value: 23, percentage: 2.0 },
  { name: "Security", value: 20, percentage: 1.7 },
  { name: "Pegawai Swasta", value: 18, percentage: 1.5 },
  { name: "Dagang", value: 15, percentage: 1.3 },
];

export const educationData = [
  { name: "Belum Sekolah", value: 157, percentage: 13.5 },
  { name: "SD", value: 364, percentage: 31.3 },
  { name: "SMP", value: 217, percentage: 18.7 },
  { name: "SMA", value: 274, percentage: 23.6 },
  { name: "D3", value: 10, percentage: 0.9 },
  { name: "S1", value: 63, percentage: 5.4 },
  { name: "S2", value: 9, percentage: 0.8 },
];

export interface RTData {
  id: string;
  name: string;
  jumlahKK: number;
  jumlahPenduduk: number;
  rataRataAnggotaKK: number;
  rataRataUmur: number;
  lakilaki: number;
  perempuan: number;
  pekerjaanTerbanyak: { name: string; value: number }[];
}

export const rtData: RTData[] = [
  {
    id: "rt1",
    name: "RT 1",
    jumlahKK: 81,
    jumlahPenduduk: 216,
    rataRataAnggotaKK: 2.7,
    rataRataUmur: 29.1,
    lakilaki: 118,
    perempuan: 98,
    pekerjaanTerbanyak: [
      { name: "Anak Kecil", value: 54 },
      { name: "IRT", value: 46 },
      { name: "Mahasiswa", value: 30 },
    ],
  },
  {
    id: "rt2",
    name: "RT 2",
    jumlahKK: 93,
    jumlahPenduduk: 297,
    rataRataAnggotaKK: 3.2,
    rataRataUmur: 29.6,
    lakilaki: 137,
    perempuan: 160,
    pekerjaanTerbanyak: [
      { name: "IRT", value: 79 },
      { name: "Siswa", value: 40 },
      { name: "Anak Kecil", value: 34 },
    ],
  },
  {
    id: "rt3",
    name: "RT 3",
    jumlahKK: 86,
    jumlahPenduduk: 304,
    rataRataAnggotaKK: 3.5,
    rataRataUmur: 21.7,
    lakilaki: 130,
    perempuan: 174,
    pekerjaanTerbanyak: [
      { name: "Anak Kecil", value: 69 },
      { name: "Pelajar", value: 47 },
      { name: "IRT", value: 40 },
    ],
  },
  {
    id: "rt4",
    name: "RT 4",
    jumlahKK: 89,
    jumlahPenduduk: 345,
    rataRataAnggotaKK: 3.9,
    rataRataUmur: 31.7,
    lakilaki: 153,
    perempuan: 192,
    pekerjaanTerbanyak: [
      { name: "Pelajar", value: 88 },
      { name: "IRT", value: 64 },
      { name: "Petani", value: 53 },
    ],
  },
];

export const rtComparisonData = rtData.map((rt) => ({
  name: rt.name,
  "Jumlah KK": rt.jumlahKK,
  "Jumlah Penduduk": rt.jumlahPenduduk,
  "Rata-rata Umur": rt.rataRataUmur,
  "Laki-laki": rt.lakilaki,
  "Perempuan": rt.perempuan,
}));