import { tv } from 'tailwind-variants';

export const style = tv({
  slots: {
    base: 'relative',
    constrols_buttons: 'w-2 h-2 bg-olive-deep/20 rounded-full'
  },
  variants: {
    selected: {
      true: {
        constrols_buttons: 'bg-olive-deep'
      }
    }
  }
});
