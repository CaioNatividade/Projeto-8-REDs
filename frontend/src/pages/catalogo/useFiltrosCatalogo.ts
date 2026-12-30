import { useSearchParams } from 'react-router';
import { TIPOS_MIDIA, type FiltrosRecurso } from '@/types/recurso';

/** Os filtros vivem na URL: a busca pode ser compartilhada e o voltar funciona. */
export function useFiltrosCatalogo() {
  const [parametros, setParametros] = useSearchParams();

  const filtros: FiltrosRecurso = {
    habilidade: parametros.get('habilidade') || undefined,
    disciplina: parametros.get('disciplina') || undefined,
    ano: parametros.get('ano') || undefined,
    // A API recusa valores desconhecidos, então uma URL inválida é ignorada.
    midia: TIPOS_MIDIA.find((tipo) => tipo === parametros.get('midia')),
  };

  function alterar(campo: keyof FiltrosRecurso, valor: string | undefined) {
    setParametros((atuais) => {
      const novos = new URLSearchParams(atuais);
      if (valor) novos.set(campo, valor);
      else novos.delete(campo);
      return novos;
    });
  }

  return {
    filtros,
    ativos: Object.values(filtros).filter(Boolean).length,
    alterar,
    limpar: () => setParametros({}),
  };
}
