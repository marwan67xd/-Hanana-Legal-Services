import { Link } from '@/i18n/navigation';

// Shown when a page calls notFound() (e.g. unknown service or blog slug).
export default function NotFound() {
  return (
    <section className="pt-40 pb-24 text-center">
      <div className="container mx-auto px-4">
        <h1 className="text-6xl font-bold text-primary-dark mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">
          Sorry, the page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
