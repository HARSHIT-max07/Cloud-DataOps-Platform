import Card from "../ui/Card";

const activities = [
  {
    title: "Dataset Uploaded",
    description: "sales_data.csv",
    time: "2 min ago",
  },
  {
    title: "Pipeline Executed",
    description: "Sales ETL Pipeline",
    time: "10 min ago",
  },
  {
    title: "Validation Completed",
    description: "inventory.csv",
    time: "25 min ago",
  },
];

function RecentActivity() {
  return (
    <Card>
      <h2 className="mb-6 text-xl font-semibold text-white">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="border-b border-gray-800 pb-4 last:border-none"
          >
            <p className="font-medium text-white">
              {activity.title}
            </p>

            <p className="text-sm text-gray-400">
              {activity.description}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              {activity.time}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default RecentActivity;