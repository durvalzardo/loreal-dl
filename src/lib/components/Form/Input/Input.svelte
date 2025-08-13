<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Input = SvelteHTMLElements['input'] & {};

  let { value = $bindable(), ...props }: Input = $props();
  const {} = style();
</script>

<input {...props} bind:value class={twMerge(style(), props.class?.toString())} />
