import { Colors } from '@/constants/theme';

/** O app tem um tema só (escuro). Mantido como hook pra poder voltar a ter claro/escuro sem mexer nas telas. */
export function useTheme() {
  return Colors.dark;
}
