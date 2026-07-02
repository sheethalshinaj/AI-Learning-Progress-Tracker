export default function AppHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      <h1 className="text-xl font-semibold">
        AI Learning Platform
      </h1>

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">
          Welcome, Sheethu
        </span>
      </div>
    </header>
  );
}