<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Divider = SvelteHTMLElements['div'] & {};
  let { ...props }: Divider = $props();
  const {} = style();
</script>

<div class={twMerge(style(), props.class?.toString())}></div>
