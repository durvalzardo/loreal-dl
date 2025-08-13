import { tv } from 'tailwind-variants';

export const style = tv({
  slots: {
    wrapper: 'w-full',
    base: 'w-full flex flex-col px-8 py-4 text-size-22',
    chevron: 'transform duration-200'
  },
  variants: {
    border: {
      true: {
        wrapper: 'border-b border-gray-dark/10'
      }
    },
    orientation: {
      left: {
        chevron: 'rotate-180'
      },
      right: {
        chevron: 'rotate-0'
      },
      up: {
        chevron: 'rotate-270'
      },
      down: {
        chevron: 'rotate-90'
      }
    },
    open: {
      true: {
        chevron: ''
      },
      false: {
        chevron: ''
      }
    }
  },
  compoundVariants: [
    {
      orientation: 'right',
      open: true,
      class: {
        chevron: '-rotate-90'
      }
    },
    {
      orientation: 'up',
      open: true,
      class: {
        chevron: ''
      }
    },
    {
      orientation: 'down',
      open: true,
      class: {
        chevron: '-rotate-90'
      }
    },
    {
      orientation: 'left',
      open: true,
      class: {
        chevron: '-rotate-90'
      }
    }
  ]
});
