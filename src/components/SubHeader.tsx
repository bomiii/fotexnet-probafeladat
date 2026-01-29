import Breadcrumbs from './Breadcrumbs';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface SubHeaderProps {
    title: string;
    breadcrumbs: BreadcrumbItem[];
}

export default function SubHeader({ title, breadcrumbs }: SubHeaderProps) {
    return (
        <div className="bg-gray-800 py-8 md:py-16">
            <div className="mx-auto max-w-6xl px-6">

                <Breadcrumbs items={breadcrumbs} />

                <h1 className="text-xl font-bold text-left text-white">
                    {title}
                </h1>
                
            </div>
        </div>
    );
}
