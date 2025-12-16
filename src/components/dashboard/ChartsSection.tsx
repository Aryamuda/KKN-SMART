import { AgeDistributionChart } from "./AgeDistributionChart";
import { GenderChart } from "./GenderChart";
import { OccupationChart } from "./OccupationChart";
import { EducationChart } from "./EducationChart";

export const ChartsSection = () => {
  return (
    <section className="py-8 md:py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold font-serif text-foreground mb-6">
          Visualisasi Data
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AgeDistributionChart />
          <GenderChart />
          <OccupationChart />
          <EducationChart />
        </div>
      </div>
    </section>
  );
};