import Card from "../ui/Card";

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-400">
          {title}
        </span>

        <div className="text-blue-400">
          <Icon size={24} />
        </div>
      </div>

      <h2 className="text-4xl font-bold text-white">
        {value}
      </h2>

      <p className="text-sm text-gray-500">
        {subtitle}
      </p>
    </Card>
  );
}

export default StatCard;