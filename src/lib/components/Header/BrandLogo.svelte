<script lang="ts">
  import type { Brand } from '$lib/types/types';
  import { twMerge } from 'tailwind-merge';
  import AssetImage from '../Image/AssetImage.svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';

  type Props = SvelteHTMLElements['div'] & {
    brand: Brand | undefined;
  };

  let { brand, ...rest }: Props = $props();
</script>

{#if brand}
  <AssetImage
    id={brand?.logo}
    alt={brand?.name}
    size="sm"
    class={twMerge('max-w-1/3', rest.class?.toString())}
  />
{/if}
