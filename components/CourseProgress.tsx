// Presentational progress bar. Data comes from the server (Supabase).
export default function CourseProgress({
  completed,
  total,
  color,
  theme = "dark",
}: {
  completed: number;
  total: number;
  color: string;
  theme?: "dark" | "light";
}) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const label = theme === "dark" ? "text-white/70" : "text-muted";
  const value = theme === "dark" ? "text-white" : "text-night";
  const track = theme === "dark" ? "bg-white/10" : "bg-night/10";

  return (
    <div>
      <div className={`flex items-center justify-between text-sm ${label}`}>
        <span>Your progress</span>
        <span className={`font-medium ${value}`}>
          {completed} / {total} lessons
        </span>
      </div>
      <div className={`mt-2 h-2 w-full overflow-hidden rounded-full ${track}`}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
