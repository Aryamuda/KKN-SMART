import { Users, Home, UserCheck, Calendar, TrendingUp, Scale } from "lucide-react";
import { StatCard } from "./StatCard";
import { summaryData } from "@/data/demographicData";

export const SummarySection = () => {
  const stats = [
    {
      title: "Jumlah Kepala Keluarga",
      value: summaryData.jumlahKK.toLocaleString("id-ID"),
      subtitle: "KK",
      icon: Home,
    },
    {
      title: "Jumlah Penduduk",
      value: summaryData.jumlahPenduduk.toLocaleString("id-ID"),
      subtitle: "orang (estimasi)",
      icon: Users,
    },
    {
      title: "Rata-rata Anggota/KK",
      value: summaryData.rataRataAnggotaKK.toFixed(1),
      subtitle: "orang per KK",
      icon: UserCheck,
    },
    {
      title: "Rata-rata Umur",
      value: `${summaryData.rataRataUmur.toFixed(1)} tahun`,
      subtitle: `Median: ${summaryData.medianUmur.toFixed(1)} tahun`,
      icon: Calendar,
    },
    {
      title: "Rentang Umur",
      value: `${summaryData.rentangUmur.min} - ${summaryData.rentangUmur.max}`,
      subtitle: "tahun",
      icon: TrendingUp,
    },
    {
      title: "Rasio Jenis Kelamin",
      value: `${summaryData.rasioJenisKelamin} : 1`,
      subtitle: "Laki-laki : Perempuan",
      icon: Scale,
    },
  ];

  return (
    <section className="py-8 md:py-12 print-section">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold font-serif text-foreground mb-6">
          Ringkasan Umum
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.title}
              {...stat}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};