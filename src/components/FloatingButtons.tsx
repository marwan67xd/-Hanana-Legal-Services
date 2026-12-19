import { firmData } from '@/lib/data';
import { Phone, MessageCircle } from 'lucide-react';

// Floating quick-contact buttons — vertical stack on the right edge,
// centered on screen, visible on mobile only (md:hidden).
// Positioned mid-screen so they never overlap the cookie banner or footer.
// Server Component: no interactivity needed, just links.
export default function FloatingButtons() {
  const waNumber = firmData.contact.whatsapp.replace(/\+/g, '');

  return (
    <div className="fixed right-2 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2.5 md:hidden">
      {/* Click-to-call */}
      <a
        href={`tel:${firmData.contact.phone}`}
        aria-label="Call us"
        className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors"
      >
        <Phone className="w-5 h-5" />
      </a>
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${waNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
      {/* LINE */}
      <a
        href={`https://line.me/ti/p/${firmData.contact.line}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on LINE"
        className="w-11 h-11 rounded-full bg-[#06C755] text-white flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity text-xs font-bold"
      >
        LINE
      </a>
    </div>
  );
}
