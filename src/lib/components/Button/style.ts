import { tv } from 'tailwind-variants';

export const style = tv({
  base: 'disabled:opacity-50 border duration-200 border-gray-dark disabled:pointer-events-none disabled:cursor-not-allowed rounded-full font-normal hover:bg-gray-dark hover:text-white cursor-pointer',
  variants: {
    size: {
      sm: 'text-xs py-1 px-2',
      md: 'text-sm py-2 px-3',
      lg: 'text-base py-3 px-4'
    },
    variant: {
      primary: 'bg-white text-gray-dark hover:bg-gray-dark hover:text-white',
      secondary: 'bg-gray-dark text-white hover:bg-black'
    },
    loading: {
      true: 'opacity-50 pointer-events-none cursor-not-allowed'
    }
  },
  defaultVariants: {
    size: 'md'
  }
});
