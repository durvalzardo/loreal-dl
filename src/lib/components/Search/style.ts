import { tv } from 'tailwind-variants';

export const style = tv({
  base: 'flex items-center justify-between border border-white rounded-full py-2.5 pl-11 pr-6 gap-x-2',
  slots: {
    input:
      'w-full font-essentielle m-0 border-none bg-transparent p-0 text-sm text-white ring-transparent outline-none hover:border-none hover:ring-transparent hover:outline-none focus:border-none focus:ring-transparent focus:outline-none'
  },
  variants: {
    mode: {
      dark: {
        base: 'border-white',
        input: 'text-white'
      },
      light: {
        base: 'border-black',
        input: 'text-black'
      }
    }
  }
});
