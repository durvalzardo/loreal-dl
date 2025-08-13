<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Badge = SvelteHTMLElements['button'] & {
    size?: 'sm' | 'md' | 'lg' | 'xs';
  };

  let { children, value, size = 'sm', ...props }: Badge = $props();

  const {} = style();
</script>

<button {...props} class={twMerge(style({ size }), props.class?.toString())}>
  {#if value}
    {value}
  {:else}
    {@render children?.()}
  {/if}
</button>
