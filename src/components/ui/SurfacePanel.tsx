type SurfacePanelProps = {
  children: React.ReactNode;
  className?: string;
};

export function SurfacePanel({ children, className = "" }: SurfacePanelProps) {
  return <div className={`surface-panel ${className}`}>{children}</div>;
}
