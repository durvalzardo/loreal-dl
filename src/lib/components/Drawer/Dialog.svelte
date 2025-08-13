<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fly } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';

  type Dialog = SvelteHTMLElements['div'] & {
    open?: boolean;
  };

  let { children, open = $bindable(), ...props }: Dialog = $props();
</script>

{#if open}
  <div
    {...props}
    in:fly={{ y: 200 }}
    out:fly={{ y: 200 }}
    class={twMerge('absolute inset-0 z-40', props.class?.toString())}
  >
    {@render children?.()}
  </div>
{/if}
