import StatisticCard from "./smallComponents/StatisticCard";
import { Users, Award, BookOpen, Activity } from "lucide-react";

interface Stat {
  icon: React.ReactNode;
  number: number;
  title: string;
}

const stats: Stat[] = [
  { icon: <Users size={48} />, number: 450, title: "Elevi înscriși" },
  { icon: <Award size={48} />, number: 35, title: "Premii la concursuri" },
  { icon: <BookOpen size={48} />, number: 25, title: "Laboratoare și biblioteci" },
  { icon: <Activity size={48} />, number: 12, title: "Cluburi și activități" },
];

const Statistics: React.FC = () => {
  return (
<section className="py-16 bg-blue-50 ">
      <div className="container mx-auto px-6">
       <h1 className="text-5xl font-extrabold text-center text-blue-950 mb-12 drop-shadow-sm drop-shadow-blue-800">
    Statistici
    </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <StatisticCard key={idx} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
