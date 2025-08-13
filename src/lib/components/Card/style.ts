import { tv } from 'tailwind-variants';

export const style = tv({
  slots: {
    base: 'relative bg-white shadow-lg flex flex-col h-80 w-full rounded-2xl rounded-[18px]',
    content: 'flex-1',
    footer: ''
  },
  variants: {
    size: {
      sm: {
        base: 'max-w-3xs min-w-3xs'
      }
    }
  }
});
