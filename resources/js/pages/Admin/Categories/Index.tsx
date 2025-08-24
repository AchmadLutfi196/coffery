import { Head, Link, useForm } from '@inertiajs/react';

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    is_active: boolean;
    menu_items_count: number;
}

interface Props {
    categories: Category[];
}

export default function AdminCategoriesIndex({ categories }: Props) {
    const { delete: destroy } = useForm();

    const handleDelete = (category: Category) => {
        if (confirm(`Are you sure you want to delete category "${category.name}"?`)) {
            destroy(`/admin/categories/${category.id}`);
        }
    };

    return (
        <>
            <Head title="Categories - Admin" />
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <header className="bg-white shadow-sm">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-amber-600">
                                Arapa Cafe - Admin
                            </h1>
                            <div className="flex items-center space-x-4">
                                <Link href="/" className="text-amber-600 hover:text-amber-700">
                                    View Site
                                </Link>
                                <Link 
                                    href="/logout" 
                                    method="post" 
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                                >
                                    Logout
                                </Link>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-4 py-8">
                    {/* Navigation */}
                    <nav className="mb-8">
                        <div className="flex space-x-4">
                            <Link 
                                href="/admin/dashboard"
                                className="bg-white text-amber-600 border border-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50"
                            >
                                Dashboard
                            </Link>
                            <Link 
                                href="/admin/orders"
                                className="bg-white text-amber-600 border border-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50"
                            >
                                Orders
                            </Link>
                            <Link 
                                href="/admin/categories"
                                className="bg-amber-600 text-white px-4 py-2 rounded-lg"
                            >
                                Categories
                            </Link>
                            <Link 
                                href="/admin/menu-items"
                                className="bg-white text-amber-600 border border-amber-600 px-4 py-2 rounded-lg hover:bg-amber-50"
                            >
                                Menu Items
                            </Link>
                        </div>
                    </nav>

                    {/* Page Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-3xl font-bold text-gray-900">Categories</h2>
                        <Link 
                            href="/admin/categories/create"
                            className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg"
                        >
                            Add Category
                        </Link>
                    </div>

                    {/* Categories Table */}
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Description
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Menu Items
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {categories.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                                            No categories found. 
                                            <Link 
                                                href="/admin/categories/create"
                                                className="text-amber-600 hover:text-amber-700 ml-1"
                                            >
                                                Create one now
                                            </Link>
                                        </td>
                                    </tr>
                                ) : (
                                    categories.map(category => (
                                        <tr key={category.id}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-medium text-gray-900">
                                                    {category.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {category.slug}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900">
                                                    {category.description || '-'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                                    {category.menu_items_count} items
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                    category.is_active
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {category.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-2">
                                                    <Link 
                                                        href={`/admin/categories/${category.id}`}
                                                        className="text-blue-600 hover:text-blue-900"
                                                    >
                                                        View
                                                    </Link>
                                                    <Link 
                                                        href={`/admin/categories/${category.id}/edit`}
                                                        className="text-amber-600 hover:text-amber-900"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(category)}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}
