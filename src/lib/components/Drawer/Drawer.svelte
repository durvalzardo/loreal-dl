<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fly } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Drawer = SvelteHTMLElements['div'];

  let { children, ...props }: Drawer = $props();

  const {} = style();
</script>

<div {...props} transition:fly={{ x: -200 }} class={twMerge(style(), props.class?.toString())}>
  {@render children?.()}
</div>
