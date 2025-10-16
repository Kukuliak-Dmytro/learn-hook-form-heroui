import { Card, CardHeader, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Link } from "@/shared/config/navigation";

/**
 * Architecture Comparison Demo Page
 * 
 * This page helps you compare two different data fetching approaches:
 * 1. TanStack Query + SSR Prefetching
 * 2. Pure Server Components with Props
 */
export default function ArchitectureDemoPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Data Fetching Architecture Comparison
                    </h1>
                    <p className="text-lg text-gray-600 mb-12">
                        Compare two different approaches to data fetching in Next.js App Router
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        {/* TanStack Query Approach */}
                        <Card className="shadow-xl border-2 border-purple-200">
                            <CardHeader className="pb-3 bg-purple-50">
                                <div className="w-full">
                                    <h2 className="text-2xl font-bold text-purple-900">
                                        TanStack Query + SSR
                                    </h2>
                                    <p className="text-sm text-purple-600 mt-2">
                                        /posts
                                    </p>
                                </div>
                            </CardHeader>
                            <CardBody className="pt-6">
                                <h3 className="font-semibold text-gray-900 mb-3">Architecture:</h3>
                                <ul className="space-y-2 mb-6">
                                    <li className="text-sm text-gray-700">• Server prefetches via Drizzle ORM</li>
                                    <li className="text-sm text-gray-700">• Populates TanStack Query cache</li>
                                    <li className="text-sm text-gray-700">• Client reads from cache instantly</li>
                                    <li className="text-sm text-gray-700">• Can refetch without page reload</li>
                                </ul>

                                <h3 className="font-semibold text-gray-900 mb-3">Best For:</h3>
                                <ul className="space-y-2 mb-6">
                                    <li className="text-sm text-gray-700">✅ Interactive applications</li>
                                    <li className="text-sm text-gray-700">✅ Frequent mutations</li>
                                    <li className="text-sm text-gray-700">✅ Optimistic updates</li>
                                    <li className="text-sm text-gray-700">✅ Real-time-ish data</li>
                                </ul>

                                <h3 className="font-semibold text-gray-900 mb-3">Trade-offs:</h3>
                                <ul className="space-y-2 mb-6">
                                    <li className="text-sm text-gray-700">⚠️ +13kb bundle size</li>
                                    <li className="text-sm text-gray-700">⚠️ More complex setup</li>
                                    <li className="text-sm text-gray-700">⚠️ Cache invalidation logic</li>
                                </ul>

                                <Link href="/posts" className="w-full block">
                                    <Button color="secondary" variant="shadow" className="w-full">
                                        View Demo →
                                    </Button>
                                </Link>
                            </CardBody>
                        </Card>

                        {/* Server Props Approach */}
                        <Card className="shadow-xl border-2 border-blue-200">
                            <CardHeader className="pb-3 bg-blue-50">
                                <div className="w-full">
                                    <h2 className="text-2xl font-bold text-blue-900">
                                        Server Components + Props
                                    </h2>
                                    <p className="text-sm text-blue-600 mt-2">
                                        /posts-props
                                    </p>
                                </div>
                            </CardHeader>
                            <CardBody className="pt-6">
                                <h3 className="font-semibold text-gray-900 mb-3">Architecture:</h3>
                                <ul className="space-y-2 mb-6">
                                    <li className="text-sm text-gray-700">• Server fetches directly via ORM</li>
                                    <li className="text-sm text-gray-700">• Renders with fresh data each time</li>
                                    <li className="text-sm text-gray-700">• No client-side data fetching</li>
                                    <li className="text-sm text-gray-700">• Page reload for updates</li>
                                </ul>

                                <h3 className="font-semibold text-gray-900 mb-3">Best For:</h3>
                                <ul className="space-y-2 mb-6">
                                    <li className="text-sm text-gray-700">✅ Content-heavy sites</li>
                                    <li className="text-sm text-gray-700">✅ Read-only data</li>
                                    <li className="text-sm text-gray-700">✅ SEO-critical pages</li>
                                    <li className="text-sm text-gray-700">✅ Minimal JS requirement</li>
                                </ul>

                                <h3 className="font-semibold text-gray-900 mb-3">Trade-offs:</h3>
                                <ul className="space-y-2 mb-6">
                                    <li className="text-sm text-gray-700">⚠️ No client refetching</li>
                                    <li className="text-sm text-gray-700">⚠️ No optimistic updates</li>
                                    <li className="text-sm text-gray-700">⚠️ New fetch on each nav</li>
                                </ul>

                                <Link href="/posts-props" className="w-full block">
                                    <Button color="primary" variant="shadow" className="w-full">
                                        View Demo →
                                    </Button>
                                </Link>
                            </CardBody>
                        </Card>
                    </div>

                    {/* Comparison Table */}
                    <Card className="shadow-xl">
                        <CardHeader>
                            <h2 className="text-2xl font-bold text-gray-900">Quick Comparison</h2>
                        </CardHeader>
                        <CardBody>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b-2 border-gray-200">
                                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Feature</th>
                                            <th className="text-left py-3 px-4 font-semibold text-purple-900">TanStack Query</th>
                                            <th className="text-left py-3 px-4 font-semibold text-blue-900">Server Props</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">Client Refetching</td>
                                            <td className="py-3 px-4 text-green-600">✅ Yes</td>
                                            <td className="py-3 px-4 text-red-600">❌ No</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">Optimistic Updates</td>
                                            <td className="py-3 px-4 text-green-600">✅ Built-in</td>
                                            <td className="py-3 px-4 text-red-600">❌ Manual</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">Bundle Size</td>
                                            <td className="py-3 px-4 text-yellow-600">⚠️ +13kb</td>
                                            <td className="py-3 px-4 text-green-600">✅ 0kb</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">Complexity</td>
                                            <td className="py-3 px-4 text-yellow-600">⚠️ Higher</td>
                                            <td className="py-3 px-4 text-green-600">✅ Lower</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">SEO</td>
                                            <td className="py-3 px-4 text-green-600">✅ Excellent</td>
                                            <td className="py-3 px-4 text-green-600">✅ Excellent</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">Cache Management</td>
                                            <td className="py-3 px-4 text-green-600">✅ Powerful</td>
                                            <td className="py-3 px-4 text-gray-500">➖ N/A</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 px-4 text-gray-700">Always Fresh Data</td>
                                            <td className="py-3 px-4 text-yellow-600">⚠️ Configurable</td>
                                            <td className="py-3 px-4 text-green-600">✅ Every nav</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </CardBody>
                    </Card>

                    <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                        <h3 className="font-bold text-gray-900 mb-2">📚 Full Documentation</h3>
                        <p className="text-gray-700 mb-4">
                            For a comprehensive comparison including performance metrics, code examples, 
                            and architectural decisions, see:
                        </p>
                        <code className="block bg-gray-800 text-green-400 p-3 rounded font-mono text-sm">
                            ARCHITECTURE_COMPARISON.md
                        </code>
                    </div>
                </div>
            </div>
        </div>
    );
}


