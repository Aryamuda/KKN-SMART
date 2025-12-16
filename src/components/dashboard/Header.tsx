import { Building2, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onPrint: () => void;
}

export const Header = ({ onPrint }: HeaderProps) => {
  return (
    <header className="bg-primary text-primary-foreground py-8 md:py-12 print:py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary-foreground/10 rounded-lg">
              <Building2 className="h-8 w-8 md:h-10 md:w-10" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-serif">
                Dashboard Profil Demografi Desa Gedung Harapan
              </h1>
              <p className="text-primary-foreground/80 mt-2 text-sm md:text-base max-w-2xl">
                Berbasis Analisis Bootstrap Resampling
              </p>
            </div>
          </div>
          
          <Button
            onClick={onPrint}
            variant="secondary"
            className="no-print flex items-center gap-2 self-start md:self-center"
          >
            <Printer className="h-4 w-4" />
            <span>Export PDF</span>
          </Button>
        </div>
        
        <div className="mt-6 p-4 bg-primary-foreground/10 rounded-lg border border-primary-foreground/20">
          <div className="flex items-start gap-2">
            <FileText className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-primary-foreground/90 italic">
              Seluruh data yang ditampilkan merupakan estimasi statistik hasil metode bootstrap 
              resampling dan bukan data sensus resmi penduduk.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
