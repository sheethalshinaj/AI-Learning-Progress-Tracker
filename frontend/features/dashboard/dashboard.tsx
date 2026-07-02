import { BookOpen, CheckCircle, ClipboardList, Bot } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const summaryCards = [
  {
    title: "Learning Progress",
    value: "68%",
    description: "Overall completion rate",
    icon: BookOpen,
    color: "text-blue-600 bg-blue-100",
  },
  {
    title: "Courses Completed",
    value: "12",
    description: "Out of 18 enrolled",
    icon: CheckCircle,
    color: "text-green-600 bg-green-100",
  },
  {
    title: "Pending Assignments",
    value: "5",
    description: "Due this week",
    icon: ClipboardList,
    color: "text-orange-600 bg-orange-100",
  },
  {
    title: "AI Recommendations",
    value: "3",
    description: "New suggestions available",
    icon: Bot,
    color: "text-purple-600 bg-purple-100",
  },
];

export default function Dashboard() {
  const user = "Sheethu";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back, <span className="font-medium text-foreground">{user}</span>! Here&apos;s your learning overview.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{card.title}</span>
                <div className={`rounded-lg p-2 ${card.color}`}>
                  <card.icon className="h-4 w-4" />
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{card.value}</p>
              <CardDescription className="mt-1">
                {card.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
