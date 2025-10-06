import Link from 'next/link';

export default function SentryDemoNav() {
    return (
        <nav className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-semibold text-gray-900">
                            Sentry Learning Demo
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/sentry-example-page"
                            className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Basic Example
                        </Link>
                        <Link
                            href="/sentry-form-demo"
                            className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Form Integration
                        </Link>
                        <Link
                            href="https://dmytro-uz.sentry.io/issues/?project=4510141603709008"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            View in Sentry
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
