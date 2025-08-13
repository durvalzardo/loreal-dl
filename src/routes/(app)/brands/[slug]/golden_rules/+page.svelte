<script lang="ts">
  import BrandLogo from '$lib/components/Header/BrandLogo.svelte';
  import Storyline from '$lib/components/Storyline/Storyline.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';
  import { page } from '$app/state';
  import { assetURL } from '$lib/services/assets';
  import { fade } from 'svelte/transition';
  import Divider from '$lib/components/Divider/Divider.svelte';

  const brand = getBrand(page.params.slug);

  const golden_rules = brand?.golden_rules.map(({ id, directus_files_id }) => ({
    id,
    url: assetURL(directus_files_id)
  }));

  let item = $state<{ id: number; url: string } | undefined>(
    golden_rules?.length ? golden_rules[0] : undefined
  );
</script>

<svelte:head>
  <title>Regras de Ouro - {brand?.name}</title>
  <meta name="description" content="Regras de Ouro" />
</svelte:head>

<Storyline
  headerClass="pt-0"
  items={golden_rules}
  bind:item
  closeButton={false}
  onclose={() => history.back()}
>
  {#snippet header()}
    <div class="flex w-full flex-col items-center justify-center">
      <div class="relative flex w-full flex-col items-center justify-center">
        <div class="block max-w-1/3 sm:hidden">
          <BrandLogo {brand} />
        </div>
        <h1 class="text-size-22 text-gray-deep md:text-h2-desktop pb-6 md:pb-8">Regras de Ouro</h1>

        <div class="hidden w-full sm:block">
          <Divider></Divider>
        </div>
        <button
          title="Fechar"
          name="close"
          aria-label="Close"
          class="trasnform absolute bottom-7 left-4 sm:hidden"
          onclick={() => history.back()}
        >
          <svg
            width="12"
            height="22"
            viewBox="0 0 12 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 1L1 11L11 21"
              stroke="#3A3A3A"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  {/snippet}
  {#if item}
    <div class="flex h-full w-full flex-col items-center justify-center">
      {#key item.id}
        <div
          style="background-image: url('{item.url}?key=lg');"
          class="h-full w-full bg-cover bg-bottom md:aspect-square md:bg-contain md:bg-no-repeat"
        ></div>
      {/key}
    </div>
  {/if}
</Storyline>
