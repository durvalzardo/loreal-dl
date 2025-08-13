<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type ControlButton = SvelteHTMLElements['button'] & {
    selected?: boolean;
  };

  let { children, selected, ...props }: ControlButton = $props();
  const { constrols_buttons } = style();
</script>

<button {...props} class={twMerge(constrols_buttons({ selected }), props.class?.toString())}>
  {@render children?.()}
</button>
