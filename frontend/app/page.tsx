import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/features/dashboard/dashboard";

export default function Home() {
  return (
    <AppLayout>
      <Dashboard />
    </AppLayout>
  );
}