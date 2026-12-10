export default function PageShell({
  children,
  className = "",
  tight = false,
  ...props
}) {
  // tight: for pages whose first element carries its own large internal padding
  const pt = tight ? "pt-2 sm:pt-3" : "pt-6 sm:pt-8 lg:pt-10";
  return (
    <section {...props} className={`${pt} pb-12 md:pb-16 ${className}`}>
      {children}
    </section>
  );
}
