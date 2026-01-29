import Link from 'next/link';

interface MenuItem {
  label: string;
  href?: string;
}

const menuItems: MenuItem[] = [
  { label: 'Rólunk' },
  { label: 'Katalógus' },
  { label: 'Szerzők' },
  { label: 'Előadók', href: '/artists' },
  { label: 'Kapcsolat' },
];

interface MenuProps {
  isMobile?: boolean;
  onClickLink?: () => void;
}

export default function Menu({ isMobile = false, onClickLink }: MenuProps) {
  return (
    <nav className={isMobile ? 'flex flex-col space-y-4 px-4 py-6' : 'flex space-x-6'}>

      {menuItems.map((item) => {
        const isAvailable = !!item.href;
        return (
          <Link
            key={item.label}
            href={item.href ?? '#'}
            className={`
              font-bold
              ${isAvailable
                ? 'text-gray-800 hover:text-green-400 transition-colors duration-300 cursor-pointer'
                : 'text-gray-500 cursor-default'
              }
            `}
            onClick={onClickLink}
          >
            {item.label}
          </Link>
        );
      })}
      
    </nav>
  );
}
