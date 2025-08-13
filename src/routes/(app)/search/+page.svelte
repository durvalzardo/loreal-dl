<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Furniture from '../furniture/[place_id]/components/Furniture.svelte';
  import MixCard from '../brands/[slug]/mix/MixCard.svelte';
  import Planogram from '../brands/[slug]/planograms/components/Planogram.svelte';
  import Plv from '../brands/[slug]/plv/plv.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Pesquisa - {page.url.searchParams.get('q')}</title>
  <meta name="description" content="Pesquisa por {page.url.searchParams.get('q')}" />
</svelte:head>

<Breadcrumb href="/">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar
</Breadcrumb>

<h1 class="text-size-22 sm:text-h2-desktop bg-white py-6 text-center sm:pb-4">
  Resultado da Busca
</h1>

<Divider></Divider>

<span
  class="font-essentielle-bold text-size-22 sm:text-h3-desktop mx-6 py-6 text-center sm:mx-0 sm:bg-white"
>
  “<span class=" break-all">{page.url.searchParams.get('q')}</span>”
</span>

<div class="flex flex-col items-center sm:bg-white">
  <div
    class="relative flex w-full flex-col gap-4 p-4 sm:max-w-6xl sm:p-0 md:grid md:grid-cols-2 md:justify-between md:gap-4 md:self-center"
  >
    {#each data.results.entries() as [key, value]}
      {#if value.length > 0}
        <!-- <h2 class="text-size-22 font-essentielle-bold text-center">{key}</h2> -->

        {#each value as item}
          {#if key === 'Móveis'}
            <a href="/furniture/{item.product_place.id}?selected={item.id}">
              <Furniture {item} />
            </a>
          {:else if key === 'Planogramas'}
            <a href="/brands/{item.brand.slug}/planograms?selected={item.id}&tab={item.type}">
              <Planogram {item} />
            </a>
          {:else if key === 'PLV'}
            <a href="/brands/{getBrand(item.brand)?.slug}/plv?selected={item.id}">
              <Plv {item} />
            </a>
          {:else if key === 'MIX'}
            <a href="/brands/{getBrand(item.brand)?.slug}/mix">
              <MixCard {item} />
            </a>
          {/if}
        {/each}
      {/if}
    {/each}
  </div>
</div>
