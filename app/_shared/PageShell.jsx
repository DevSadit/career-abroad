export default function PageShell({ children, className = "", ...props }) {
  return (
    <section
      {...props}
      className={`pt-6 sm:pt-8 lg:pt-10 pb-12 md:pb-16 ${className}`}
    >
      {children}
    </section>
  );
}
