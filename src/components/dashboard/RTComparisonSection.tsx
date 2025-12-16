import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { rtData, rtComparisonData } from "@/data/demographicData";
import { RTCard } from "./RTCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const RTComparisonSection = () => {
  const populationData = rtComparisonData.map(rt => ({
    name: rt.name,
    "Jumlah KK": rt["Jumlah KK"],
    "Jumlah Penduduk": rt["Jumlah Penduduk"],
  }));

  const genderByRT = rtComparisonData.map(rt => ({
    name: rt.name,
    "Laki-laki": rt["Laki-laki"],
    "Perempuan": rt["Perempuan"],
  }));

  const ageByRT = rtComparisonData.map(rt => ({
    name: rt.name,
    "Rata-rata Umur": rt["Rata-rata Umur"],
  }));

  return (
    <section className="py-8 md:py-12 print-section print-break">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold font-serif text-foreground mb-6">
          Perbandingan antar RT
        </h2>

        <Tabs defaultValue="charts" className="space-y-6">
          <TabsList className="no-print">
            <TabsTrigger value="charts">Grafik Perbandingan</TabsTrigger>
            <TabsTrigger value="details">Detail per RT</TabsTrigger>
          </TabsList>

          <TabsContent value="charts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Population Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Jumlah KK & Penduduk</CardTitle>
                  <CardDescription>Perbandingan populasi antar RT</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={populationData}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="Jumlah KK" fill="hsl(215, 70%, 35%)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Jumlah Penduduk" fill="hsl(195, 70%, 40%)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Gender Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Komposisi Gender per RT</CardTitle>
                  <CardDescription>Perbandingan jenis kelamin antar RT</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={genderByRT}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="Laki-laki" fill="hsl(195, 70%, 40%)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Perempuan" fill="hsl(350, 65%, 50%)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Age Comparison */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Rata-rata Umur per RT</CardTitle>
                  <CardDescription>Perbandingan rata-rata umur penduduk antar RT</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ageByRT} layout="vertical">
                        <XAxis type="number" domain={[0, 40]} unit=" thn" />
                        <YAxis type="category" dataKey="name" width={50} />
                        <Tooltip
                          formatter={(value: number) => [`${value} tahun`, "Rata-rata Umur"]}
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="Rata-rata Umur" fill="hsl(160, 60%, 40%)" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rtData.map((rt, index) => (
                <RTCard key={rt.id} data={rt} delay={index * 100} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Print version - always show details */}
        <div className="hidden print:block mt-8">
          <h3 className="text-lg font-bold font-serif mb-4">Detail per RT</h3>
          <div className="grid grid-cols-2 gap-4">
            {rtData.map((rt) => (
              <RTCard key={rt.id} data={rt} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};