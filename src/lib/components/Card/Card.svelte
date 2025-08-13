<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Card = SvelteHTMLElements['div'] & {
    header?: Snippet;
    content?: Snippet;
    onclick?: () => void;
    size?: 'sm';
  };

  let { children, header, size, content, onclick, ...props }: Card = $props();

  const { base } = style();
</script>

<div
  role="button"
  tabindex="0"
  {...props}
  class={twMerge(base({ size }), props.class?.toString())}
  {onclick}
>
  <div class="flex h-full flex-col">
    {@render header?.()}
    {@render content?.()}
  </div>
  {@render children?.()}
</div>
