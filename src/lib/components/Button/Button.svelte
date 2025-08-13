<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';
  import Spinner from '$lib/icons/Spinner.svelte';

  type Button = SvelteHTMLElements['button'] & {
    href?: string;
    loading?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'primary' | 'secondary';
  };

  let {
    children,
    href,
    size = 'md',
    loading = false,
    variant = 'primary',
    ...props
  }: Button = $props();

  const {} = style();
</script>

{#if href}
  <a
    {...props}
    {href}
    class={twMerge('text-center', style({ size, variant, loading }), props.class?.toString())}
  >
    {#if loading}
      <Spinner></Spinner>
    {:else}
      {@render children?.()}
    {/if}
  </a>
{:else}
  <button {...props} class={twMerge(style({ size, variant, loading }), props.class?.toString())}>
    {#if loading}
      <span class="flex items-center justify-center">
        <svg
          class="h-4 w-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </span>
    {:else}
      {@render children?.()}
    {/if}
  </button>
{/if}
