<script lang="ts">
  import Storyline from '$lib/components/Storyline/Storyline.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';
  import { assetURL } from '$lib/services/assets';
  import { page } from '$app/state';
  import BrandLogo from '$lib/components/Header/BrandLogo.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';

  const brand = getBrand(page.params.slug);
  const arrivals = brand?.arrivals.map(({ id, directus_files_id }) => ({
    id,
    url: assetURL(directus_files_id)
  }));

  let item = $state<{ id: number; url: string } | undefined>(
    arrivals?.length ? arrivals[0] : undefined
  );
</script>

<svelte:head>
  <title>Lançamentos - {brand?.name}</title>
  <meta name="description" content="Lançamentos" />
</svelte:head>

<Storyline items={arrivals} bind:item onclose={() => history.back()}>
  {#snippet header()}
    <div class="flex w-full flex-col items-center justify-center">
      <h1 class="text-size-22 md:text-h2-desktop md:pb-8">Lançamentos</h1>
      <div class="block max-w-1/3 sm:hidden">
        <BrandLogo {brand} />
      </div>
      <div class="hidden w-full sm:block">
        <Divider></Divider>
      </div>
    </div>
  {/snippet}
  <div class="flex h-full w-full flex-col items-center justify-center">
    {#if item}
      {#key item.id}
        <div
          style="background-image: url('{item.url}?key=lg');"
          class="h-full w-full bg-cover bg-bottom md:aspect-square md:bg-contain md:bg-no-repeat"
        ></div>
      {/key}
    {/if}
  </div>
</Storyline>
