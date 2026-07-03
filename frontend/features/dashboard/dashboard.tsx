import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  const stats = [
    {
      title: "Learning Progress",
      value: "72%",
      description: "Overall completion",
    },
    {
      title: "Courses Completed",
      value: "12",
      description: "Completed courses",
    },
    {
      title: "Pending Assignments",
      value: "4",
      description: "Need attention",
    },
    {
      title: "AI Recommendations",
      value: "7",
      description: "New suggestions",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to the AI Learning Platform
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader>
              <CardTitle className="text-base">
                {stat.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {stat.value}
              </div>

              <p className="mt-2 text-sm text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}