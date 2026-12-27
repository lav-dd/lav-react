/** 空のものを除いて、クラス名やidを空白でつなぐ */
export const cx = (...names: (string | null | undefined | false)[]) =>
  names.filter(Boolean).join(" ") || undefined;
