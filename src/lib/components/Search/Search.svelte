<script lang="ts">
  import SearchIcon from '$lib/icons/SearchForInput.svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fly } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Search = SvelteHTMLElements['div'] & {
    value?: string;
    variant?: 'dark' | 'light';
    iconColor?: string;
  };
  let { value = $bindable(), variant = 'dark', iconColor = 'white', ...props }: Search = $props();
  const { base, input } = style();
</script>

<div transition:fly {...props} class={twMerge(base({ mode: variant }), props.class?.toString())}>
  <input type="text" class={input({ mode: variant })} bind:value />
  <SearchIcon stroke={iconColor}></SearchIcon>
</div>
