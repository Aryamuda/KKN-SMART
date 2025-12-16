import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { occupationData } from "@/data/demographicData";

export const OccupationChart = () => {
  return (
    <Card className="print-section">
      <CardHeader>
        <CardTitle className="font-serif text-lg md:text-xl">Distribusi Pekerjaan (15 Teratas)</CardTitle>
        <CardDescription>
          Distribusi pekerjaan penduduk berdasarkan hasil estimasi
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] md:h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={occupationData} 
              layout="vertical" 
              margin={{ left: 10, right: 30, top: 10, bottom: 10 }}
            >
              <XAxis type="number" tickFormatter={(value) => value.toLocaleString("id-ID")} />
              <YAxis 
                type="category" 
                dataKey="name" 
                width={110}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value: number, _, props) => [
                  `${value.toLocaleString("id-ID")} orang (${props.payload.percentage}%)`,
                  "Jumlah"
                ]}
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar 
                dataKey="value" 
                fill="hsl(215, 70%, 35%)" 
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-muted-foreground mt-4 italic">
          Kategori pekerjaan ditampilkan sebagaimana tercatat dalam data tanpa normalisasi istilah.
        </p>
      </CardContent>
    </Card>
  );
};