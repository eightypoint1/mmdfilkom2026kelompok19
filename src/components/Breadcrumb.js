import Link from 'next/link';

/**
 * @param {{ items: Array<{ label: string, href?: string }> }} props
 */
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-gray-300 bg-gray-100">
      <ol className="mx-auto flex max-w-container flex-wrap items-center gap-1 px-4 py-2 text-xs text-gray-600 sm:text-sm">
        <li>
          <Link href="/" className="hover:text-instansi-blue hover:underline">
            Beranda
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1">
            <span aria-hidden="true">/</span>
            {item.href && index !== items.length - 1 ? (
              <Link href={item.href} className="hover:text-instansi-blue hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-gray-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
