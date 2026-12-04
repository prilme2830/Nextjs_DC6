export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="border-b border-white/10 px-8 py-3">
        <p className="text-sm uppercase tracking-wide text-gray-400">
          April Mae · Projects
        </p>
      </div>
      {children}
    </section>
  );
}