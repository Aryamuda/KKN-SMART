import { useCallback } from "react";
import { Header } from "@/components/dashboard/Header";
import { SummarySection } from "@/components/dashboard/SummarySection";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { RTComparisonSection } from "@/components/dashboard/RTComparisonSection";
import { MethodologySection } from "@/components/dashboard/MethodologySection";
import { Footer } from "@/components/dashboard/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <>
      <Helmet>
        <title>Dashboard Profil Demografi Desa | Analisis Bootstrap Resampling</title>
        <meta 
          name="description" 
          content="Dashboard profil demografi desa berbasis analisis bootstrap resampling. Menampilkan data estimasi penduduk, distribusi umur, pekerjaan, dan pendidikan." 
        />
        <meta name="keywords" content="demografi, desa, KKN, bootstrap resampling, statistik penduduk" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header onPrint={handlePrint} />
        <main>
          <SummarySection />
          <ChartsSection />
          <RTComparisonSection />
          <MethodologySection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;