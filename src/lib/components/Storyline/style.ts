import { tv } from 'tailwind-variants';

export const style = tv({
  slots: {
    base: 'absolute h-dvh md:h-full w-full top-0 z-40 bg-white flex flex-col',
    header:
      'w-full pt-6 px-4 text-center flex items-start justify-between relative sm:justify-center',
    story: 'h-1 flex-1 bg-sand-light duration-200'
  },
  variants: {
    selected: {
      true: {
        story: 'bg-gray-dark'
      }
    },
    mode: {
      mobile: {
        base: 'absolute h-dvh w-full top-0 z-40 bg-white flex flex-col'
      },
      desktop: {
        base: 'static h-dvh w-full top-0 z-40 bg-white flex flex-col'
      }
    }
  }
});
