import { useEffect } from 'react';
import { BASE } from '@/lib/site';

export default function Story() {
  const destination = BASE + '/#chefs';
  useEffect(() => { window.location.replace(destination); }, [destination]);
  return <main className="rail py-12"><a className="text-link" href={destination}>Read the Binchoyaki story</a></main>;
}
