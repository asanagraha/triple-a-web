const press = "transition-[transform,background-color,border-color,color,box-shadow] duration-200 active:scale-[0.97]";

export const buttonBase = `inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold ${press}`;

export const buttonPrimary = `${buttonBase} bg-navy text-white hover:bg-navy-soft hover:shadow-[0_10px_24px_-14px_rgba(15,37,55,0.7)]`;

export const buttonGold = `${buttonBase} bg-gold text-navy hover:bg-gold-soft hover:shadow-[0_10px_24px_-14px_rgba(181,148,73,0.8)]`;

export const buttonGoldSmall =
  "inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-xs font-semibold text-navy transition-[transform,background-color,box-shadow] duration-200 hover:bg-gold-soft active:scale-[0.97]";

export const buttonOutline = `${buttonBase} border border-navy/25 text-navy hover:border-navy hover:bg-white`;

export const buttonOutlineLight = `${buttonBase} border border-white/35 text-white hover:border-white/60 hover:bg-white/10`;

export const textLink =
  "inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:decoration-navy";

export const fieldLabel = "block text-sm font-medium text-navy";

export const fieldInput =
  "mt-1.5 w-full border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-navy/40 focus:border-gold focus:ring-2 focus:ring-gold/25";

export const fieldHint = "mt-1.5 text-xs leading-5 text-navy/60";

export const formError =
  "mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800";

export const formSuccess =
  "mt-4 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-900";

export const adminInput =
  "mt-1.5 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10";

export const adminLabel = "block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500";

export const adminButton =
  "inline-flex items-center justify-center gap-2 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-slate-700 active:scale-[0.97]";

export const adminButtonLight =
  "inline-flex items-center justify-center gap-2 border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-[transform,border-color,background-color] duration-200 hover:border-slate-500 active:scale-[0.97]";
