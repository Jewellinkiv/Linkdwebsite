export default function UsaDevelopmentBadge({ className = "" }: { className?: string }) {
  return <p className={`usa-development-badge ${className}`}><span className="usa-flag" aria-hidden="true" />100% developed and engineered in the USA by JewelLink LLC</p>;
}
