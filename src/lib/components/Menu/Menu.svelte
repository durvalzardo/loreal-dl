<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import MenuItem from './MenuItem.svelte';
  import { style } from './style';

  type Menu = SvelteHTMLElements['div'] & {
    items?: any[];
    btnClass?: string;
    chevron_enabled?: boolean;
    onnavigate?: (event: MouseEvent) => Promise<void>;
  };

  let { items = [], btnClass = '', chevron_enabled, onnavigate, ...props }: Menu = $props();
  const { primary } = style();
</script>

{#if items && items?.filter(Boolean)?.length}
  {props.class}
  <div class={twMerge(primary(), props.class?.toString())}>
    {#each items.filter(Boolean) as { name, children, url, visible }}
      {#if visible !== false}
        <MenuItem
          {name}
          class={btnClass}
          items={children}
          {url}
          count={0}
          {chevron_enabled}
          {onnavigate}
        ></MenuItem>
      {/if}
    {/each}
  </div>
{/if}
