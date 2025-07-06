import { useEffect, useState } from 'react';

export function useQueryParam(key) {
  const [value, setValue] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setValue(params.get(key));
    }
  }, [key]);

  return value;
}