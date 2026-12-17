export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light' | 'outline-light';
export type ButtonSize = 'md' | 'lg' | 'sm';

const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 font-semibold tracking-[0.04em] transition-[background-color,color,border-color,box-shadow] duration-500 ease-[var(--ease-garden)] focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 select-none';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-rose text-white shadow-[0_1px_0_rgba(37,45,41,0.08)] hover:bg-rose-deep',
  secondary: 'border border-sumi/70 text-sumi hover:border-sumi hover:bg-sumi hover:text-washi',
  ghost: 'text-sumi hover:text-rose',
  light: 'bg-washi text-sumi hover:bg-white',
  'outline-light': 'border border-washi/70 text-washi hover:bg-washi hover:text-sumi',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm',
  md: 'min-h-12 px-6 text-[0.95rem]',
  lg: 'min-h-14 px-8 text-base',
};

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} rounded-[3px] ${extra}`.trim();
}
