import { PillButton, SitePage } from '@/components/site-chrome';
import { BASE } from '@/lib/site';

export default function NotFound() {
  return (
    <SitePage title="Page not found | Binchoyaki">
      <div className="flex min-h-[85svh] flex-col justify-end px-5 pb-20 pt-48 md:px-10">
        <p className="label text-ash">Page not found</p>
        <h1 className="display mt-6 max-w-[12ch] text-[clamp(3.5rem,10vw,10rem)] text-white">The grill is elsewhere.</h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-white/80">This page doesn’t exist. Head back for the menu, hours, and reservations.</p>
        <div className="mt-10"><PillButton href={`${BASE}/`} tone="outline-light">Back to Binchoyaki</PillButton></div>
      </div>
    </SitePage>
  );
}
