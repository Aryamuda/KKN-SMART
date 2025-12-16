import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Home, Calendar, UserCheck } from "lucide-react";
import { RTData } from "@/data/demographicData";
import { cn } from "@/lib/utils";

interface RTCardProps {
  data: RTData;
  delay?: number;
}

export const RTCard = ({ data, delay = 0 }: RTCardProps) => {
  return (
    <Card 
      className={cn(
        "opacity-0 animate-fade-in print:opacity-100 print:animate-none",
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="pb-3">
        <CardTitle className="font-serif text-lg flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Home className="h-4 w-4 text-primary" />
          </div>
          {data.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">Jumlah KK</p>
            <p className="text-lg font-bold">{data.jumlahKK}</p>
          </div>
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">Penduduk</p>
            <p className="text-lg font-bold">{data.jumlahPenduduk}</p>
          </div>
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">Rata-rata/KK</p>
            <p className="text-lg font-bold">{data.rataRataAnggotaKK}</p>
          </div>
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">Rata-rata Umur</p>
            <p className="text-lg font-bold">{data.rataRataUmur} thn</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2 flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            Jenis Kelamin
          </p>
          <div className="flex gap-4 text-sm">
            <span>L: <strong>{data.lakilaki}</strong></span>
            <span>P: <strong>{data.perempuan}</strong></span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2 flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-muted-foreground" />
            Pekerjaan Terbanyak
          </p>
          <ul className="text-sm space-y-1">
            {data.pekerjaanTerbanyak.map((job, index) => (
              <li key={job.name} className="flex justify-between">
                <span className="text-muted-foreground">{index + 1}. {job.name}</span>
                <span className="font-medium">{job.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};