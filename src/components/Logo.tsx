/** Logo oficial (extraído do Instagram) usado como máscara: assume a cor do texto. */
export function Logo({ className = "", label = "Aloha Beach Sports" }: { className?: string; label?: string }) {
  return <span className={`logo ${className}`} role="img" aria-label={label} />;
}
