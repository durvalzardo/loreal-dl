<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fly } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Drawer = SvelteHTMLElements['div'];

  let { children, ...props }: Drawer = $props();

  const {} = style();
</script>

<!-- <div transition:fly class="fixed inset-0 z-50 w-full bg-black/50"></div> -->
<div {...props} transition:fly={{ x: -200 }} class={twMerge(style(), props.class?.toString())}>
  {@render children?.()}
</div>
