import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { educationData } from "@/data/demographicData";

const COLORS = [
  "hsl(215, 70%, 35%)",
  "hsl(215, 60%, 45%)",
  "hsl(195, 70%, 40%)",
  "hsl(195, 60%, 50%)",
  "hsl(160, 60%, 40%)",
  "hsl(35, 80%, 50%)",
  "hsl(280, 60%, 50%)",
];

export const EducationChart = () => {
  return (
    <Card className="print-section">
      <CardHeader>
        <CardTitle className="font-serif text-lg md:text-xl">Distribusi Tingkat Pendidikan</CardTitle>
        <CardDescription>
          Tingkat pendidikan penduduk berdasarkan hasil estimasi
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] md:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={educationData} margin={{ left: -10, right: 30, top: 10, bottom: 10 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(value) => value.toLocaleString("id-ID")} />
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
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {educationData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-muted-foreground mt-4 italic">
          Tingkat pendidikan didominasi oleh pendidikan dasar dan menengah.
        </p>
      </CardContent>
    </Card>
  );
};