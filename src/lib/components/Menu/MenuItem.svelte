<script lang="ts">
  import Self from '$lib/components/Menu/MenuItem.svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import Accordion from '../Accordion/Accordion.svelte';

  type MenuItem = SvelteHTMLElements['button'] & {
    name?: string;
    items?: any[];
    url?: string;
    count?: number;
    showChevron?: false;
    chevron_enabled?: boolean;
    onnavigate?: (event: MouseEvent) => Promise<void>;
  };

  let {
    items,
    name,
    url,
    showChevron = false,
    chevron_enabled = false,
    count = 1,
    onnavigate,
    ...props
  }: MenuItem = $props();
</script>

{#snippet header()}
  {name}
{/snippet}

{#snippet content()}
  {#if items && items.length > 0}
    {#each items as item}
      <Self
        items={item.children}
        name={item.name}
        url={item.url}
        count={count + 1}
        {showChevron}
        {chevron_enabled}
        {onnavigate}
      ></Self>
    {/each}
  {/if}
{/snippet}

{#if url}
  <a
    href={url}
    class="text-size-22 w-full"
    onclick={async (e) => {
      if (onnavigate) {
        await onnavigate(e);
      }
    }}
  >
    <Accordion
      class={twMerge(
        'bg-sand-muted text-gray-dark border-sand-muted border-b',
        count === 0 && 'text-size-22',
        count > 0 && 'bg-ivory-light text-lg',
        count > 1 && 'bg-white text-lg',
        props.class?.toString()
      )}
      showChevron={!!!url || chevron_enabled}
      {header}
      {content}
      action="link"
    ></Accordion>
  </a>
{:else}
  <Accordion
    class={twMerge(
      'bg-sand-muted text-gray-dark border-sand-muted border-b',
      count === 0 && 'text-size-22',
      count > 0 && 'bg-ivory-light text-lg',
      count > 1 && 'bg-white text-xs',
      props.class?.toString()
    )}
    showChevron={!!!url || chevron_enabled}
    {header}
    {content}
  ></Accordion>
{/if}
