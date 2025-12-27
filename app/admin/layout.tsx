// Base admin layout - no auth check here
// Auth check is done in (dashboard)/layout.tsx
export default function AdminBaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
