import { useEffect } from 'react';
import { BASE } from '@/lib/site';

export default function Menu() {
  const destination = BASE + '/#menu';
  useEffect(() => { window.location.replace(destination); }, [destination]);
  return <main className="rail py-12"><a className="text-link" href={destination}>Open the Binchoyaki menu</a></main>;
}
