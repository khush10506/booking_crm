import { useEffect, useState } from 'react';

const SRC = 'https://checkout.razorpay.com/v1/checkout.js';

export function useRazorpay() {
  const [ready, setReady] = useState(typeof window !== 'undefined' && !!window.Razorpay);
  useEffect(() => {
    if (ready) return;
    if (document.querySelector(`script[src="${SRC}"]`)) {
      const t = setInterval(() => {
        if (window.Razorpay) {
          setReady(true);
          clearInterval(t);
        }
      }, 200);
      return () => clearInterval(t);
    }
    const s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.onload = () => setReady(true);
    document.body.appendChild(s);
  }, [ready]);
  return ready;
}
