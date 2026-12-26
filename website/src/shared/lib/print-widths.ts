// Kept separate from ./oxfmt so that client code can import it without bundling oxfmt
export const printWidths = [40, 60, 80, 100] as const;
export type PrintWidth = (typeof printWidths)[number];
