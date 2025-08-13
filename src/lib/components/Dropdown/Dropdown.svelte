<script lang="ts">
  import { computePosition, flip, offset, shift, size } from '@floating-ui/dom';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fly } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Dropdown = SvelteHTMLElements['ul'] & {
    element: HTMLElement;
  };

  let { children, element, ...props }: Dropdown = $props();
  let dropdown: HTMLUListElement;
  let flippedClass = $state('shadow-lg rounded-tr-none rounded-tl-none');

  $effect(() => {
    if (dropdown) {
      computePosition(element, dropdown, {
        placement: 'bottom',
        middleware: [
          flip(),
          offset({
            mainAxis: -1
          }),
          shift(),
          size({
            apply({ availableWidth, availableHeight, elements }) {
              Object.assign(elements.floating.style, {
                maxWidth: `${Math.max(0, availableWidth)}px`,
                maxHeight: `${Math.max(0, availableHeight)}px`
              });
            }
          })
        ]
      }).then(({ x, y, middlewareData }) => {
        Object.assign(dropdown.style, {
          left: `${x}px`,
          top: `${y}px`
        });
        if (middlewareData.flip && middlewareData.flip?.overflows) {
          const role = element.dataset.select;
          if (role === 'true') {
            flippedClass = 'rounded-br-none rounded-bl-none';
          }
        }
      });
    }
  });

  const { base } = style();
</script>

<ul
  bind:this={dropdown}
  class={twMerge(base(), flippedClass, props.class?.toString()?.toString())}
  out:fly={{ y: -5 }}
>
  <li class="flex max-w-full flex-col gap-y-2 overflow-y-auto text-xs font-normal">
    {@render children?.()}
  </li>
</ul>
