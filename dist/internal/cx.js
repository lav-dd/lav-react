/** 空のものを除いて、クラス名やidを空白でつなぐ */
export const cx = (...names) => names.filter(Boolean).join(" ") || undefined;
