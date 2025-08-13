import { tv } from 'tailwind-variants';

export const style = tv({
  base: 'rounded-full font-essentielle-bold bg-white',
  variants: {
    size: {
      xs: 'py-1 px-3 text-xxs',
      sm: 'py-1 px-3 text-xs',
      md: 'py-1.5 px-3.5 text-sm',
      lg: 'py-2 px-4 text-base'
    }
  },
  defaultVariants: {
    size: 'sm'
  }
});
