import { GraduationCap } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-8 print:py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-6 w-6" />
            <div>
              <p className="font-semibold">Kuliah Kerja Nyata (KKN)</p>
              <p className="text-sm text-primary-foreground/80">
                Dashboard Profil Demografi Desa
              </p>
            </div>
          </div>
          
          <p className="text-sm text-primary-foreground/70">
            © {currentYear} — Data berbasis analisis bootstrap resampling
          </p>
        </div>
      </div>
    </footer>
  );
};