import { tv } from 'tailwind-variants';

export const style = tv({
  slots: {
    base: 'w-full flex flex-col rounded-full py-2 px-6 bg-white text-sm text-gray-dark placeholder:text-gray-dark relative font-essentielle-light'
  },
  variants: {
    open: {
      true: {
        base: 'rounded-xl shadow-lg'
      }
    },
    size: {
      sm: {
        base: 'py-4 px-6'
      }
    }
  }
});
