interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  color?: string;
}

export default function StatCard({
  title,
  value,
  description,
  icon,
  color = "text-blue-400",
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#151923] p-5 transition-all duration-300 hover:border-white/20 hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-400">
          {title}
        </p>

        <div className={`rounded-xl bg-white/5 p-3 ${color}`}>
          {icon}
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-3xl font-bold tracking-tight text-white">
          {value}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}