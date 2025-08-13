<script lang="ts">
  import ChevronLeft from '$lib/icons/ChevronLeft.svelte';
  import type { Snippet } from 'svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { slide } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Accordion = SvelteHTMLElements['button'] & {
    header?: Snippet;
    content?: Snippet;
    items?: any[];
    count?: number;
    chevron?: 'left' | 'right' | 'up' | 'down';
    border?: true;
    showChevron?: boolean;
    chevron_enabled?: boolean;
    action?: 'link' | 'button';
  };

  let {
    header,
    content,
    chevron: chevronOrientation = 'right',
    showChevron = true,
    chevron_enabled = false,
    border,
    action = 'button',
    ...props
  }: Accordion = $props();
  const { wrapper, base, chevron } = style();

  let open = $state(false);

  function openAccordion() {
    open = !open;
  }
</script>

<div class={wrapper({ border })}>
  <button {...props} class={twMerge(base(), props.class?.toString())} onclick={openAccordion}>
    <div class="flex w-full items-center justify-between">
      {@render header?.()}
      {#if showChevron || chevron_enabled}
        {#if action === 'link'}
          <ChevronLeft></ChevronLeft>
        {:else}
          <span class={twMerge(chevron({ open, orientation: chevronOrientation }))}>
            <ChevronLeft></ChevronLeft>
          </span>
        {/if}
      {/if}
    </div>
  </button>
  {#if open}
    <div transition:slide class="w-full">
      {@render content?.()}
    </div>
  {/if}
</div>
