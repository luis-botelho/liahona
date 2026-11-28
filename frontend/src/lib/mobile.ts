/** Largura máxima em que o layout usa navegação inferior e casca mobile. */
export const MOBILE_BREAKPOINT = 760;

/** Ajuda a testar a regra sem depender de `window`. */
export function isMobileWidth(width: number | undefined): boolean {
  return typeof width === "number" && width > 0 && width <= MOBILE_BREAKPOINT;
}
