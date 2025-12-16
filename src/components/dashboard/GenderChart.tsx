import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { genderData } from "@/data/demographicData";

const COLORS = ["hsl(215, 70%, 35%)", "hsl(195, 70%, 40%)"];

export const GenderChart = () => {
  return (
    <Card className="print-section">
      <CardHeader>
        <CardTitle className="font-serif text-lg md:text-xl">Komposisi Jenis Kelamin</CardTitle>
        <CardDescription>
          Distribusi penduduk berdasarkan jenis kelamin
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] md:h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={genderData} layout="vertical" margin={{ left: 20, right: 30 }}>
              <XAxis type="number" tickFormatter={(value) => value.toLocaleString("id-ID")} />
              <YAxis type="category" dataKey="name" width={100} />
              <Tooltip
                formatter={(value: number) => [`${value.toLocaleString("id-ID")} orang`, "Jumlah"]}
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {genderData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 justify-center">
          {genderData.map((item, index) => (
            <div key={item.name} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: COLORS[index] }}
              />
              <span className="text-sm">
                {item.name}: <strong>{item.value.toLocaleString("id-ID")}</strong> ({item.percentage}%)
              </span>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-4 italic">
          Komposisi jenis kelamin menunjukkan jumlah perempuan sedikit lebih besar dibandingkan laki-laki.
        </p>
      </CardContent>
    </Card>
  );
};