import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { ageGroupData } from "@/data/demographicData";

const COLORS = [
  "hsl(215, 70%, 35%)",
  "hsl(195, 70%, 40%)",
  "hsl(160, 60%, 40%)",
  "hsl(35, 80%, 50%)",
  "hsl(280, 60%, 50%)",
];

export const AgeDistributionChart = () => {
  return (
    <Card className="print-section">
      <CardHeader>
        <CardTitle className="font-serif text-lg md:text-xl">Distribusi Kelompok Umur</CardTitle>
        <CardDescription>
          Distribusi penduduk berdasarkan kelompok umur (hasil estimasi)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] md:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ageGroupData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percentage }) => `${percentage}%`}
                labelLine={false}
              >
                {ageGroupData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number, name: string) => [`${value.toLocaleString("id-ID")} orang`, name]}
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend
                layout="vertical"
                align="right"
                verticalAlign="middle"
                formatter={(value: string) => (
                  <span className="text-sm text-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-muted-foreground mt-4 italic">
          Struktur umur menunjukkan dominasi kelompok usia muda dan usia produktif awal.
        </p>
      </CardContent>
    </Card>
  );
};