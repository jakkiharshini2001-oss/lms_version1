const DashboardPlaceholder = ({ title, desc }: { title: string; desc: string }) => (
  <div className="space-y-6">
    <div>
      <h1 className="font-display text-3xl font-extrabold">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </div>
    <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center shadow-card">
      <p className="font-display text-lg font-semibold">Nothing here yet</p>
      <p className="mt-1 text-sm text-muted-foreground">This section is part of the prototype demo.</p>
    </div>
  </div>
);

export default DashboardPlaceholder;
