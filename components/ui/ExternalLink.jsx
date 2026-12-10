/**
 * Anchor that always opens in a new tab with the safe rel attributes.
 * Pass aria-label="... (opens in new tab)" where screen-reader labelling is needed.
 */
export default function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
