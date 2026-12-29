import { useEffect, useState } from 'react';

export function useDebounce<T>(valor: T, atraso = 300) {
  const [atrasado, setAtrasado] = useState(valor);

  useEffect(() => {
    const id = setTimeout(() => setAtrasado(valor), atraso);
    return () => clearTimeout(id);
  }, [valor, atraso]);

  return atrasado;
}
