import Link from 'next/link';
import { AiOutlineHome } from 'react-icons/ai';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="text-sm text-white mb-2" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-1">

        {/* FIX FOOLDAL */}
        <li>
          <Link href="/" className="flex items-center hover:text-green-400 transition-colors duration-300">
            <AiOutlineHome className="mr-1" size={16} />
          </Link>
        </li>
        {/* FIX FOOLDAL */}

        {/* ATADOTT ELERESI UTVONAL */}
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <span className="mx-1 text-white">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-green-400 transition-colors duration-300">
                {item.label}
              </Link>
            ) : (
              <span className="text-white">{item.label}</span>
            )}
          </li>
        ))}
        {/* ATADOTT ELERESI UTVONAL */}
      </ol>
    </nav>
  );
}