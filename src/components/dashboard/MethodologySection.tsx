import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, BookOpen, Info } from "lucide-react";

export const MethodologySection = () => {
  return (
    <section className="py-8 md:py-12 bg-muted/50 print-section">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold font-serif text-foreground mb-6">
          Metodologi dan Keterbatasan Data
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Metodologi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Data pada dashboard ini diperoleh melalui <strong className="text-foreground">metode bootstrap resampling</strong> berdasarkan 
                data sampel penduduk.
              </p>
              <p>
                Metode ini digunakan untuk menghasilkan estimasi distribusi populasi secara statistik 
                dengan melakukan pengambilan sampel berulang dari data asli.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Keterbatasan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-warning mt-1">•</span>
                  <span>Bukan data sensus resmi</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning mt-1">•</span>
                  <span>Bergantung pada kualitas data sampel</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning mt-1">•</span>
                  <span>Digunakan untuk keperluan akademik dan ilustratif</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-foreground">
                Dashboard ini disusun sebagai bagian dari kegiatan <strong>Kuliah Kerja Nyata (KKN)</strong> dan 
                bertujuan untuk memberikan gambaran umum kondisi demografi kampung secara statistik, 
                bukan sebagai dasar penetapan kebijakan resmi.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};