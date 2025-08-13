<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Button from '$lib/components/Button/Button.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Zoomout from '$lib/icons/Zoomout.svelte';
  import { twMerge } from 'tailwind-merge';
  import { getBrand } from '$lib/stores/brands.svelte';
  import { plv as plvStore } from '$lib/stores/plv.svelte';
  import type { PLV } from '$lib/types/types';
  import Plv from './plv.svelte';
  import { tick } from 'svelte';
  import ZoomedImage from '$lib/components/Image/ZoomedImage.svelte';

  let brand = $state(getBrand(page.params.slug));

  let plv: PLV | null = $state(null);

  let plvState = $state({
    images: plvStore?.data?.filter((item) => item.brand === brand?.id && item.type === 'images'),
    texts: plvStore?.data?.filter((item) => item.brand === brand?.id && item.type === 'text')
  });
  let tab: 'orientations' | 'materials' = $state(
    plvState.images.length ? 'materials' : 'orientations'
  );

  function switchTab(value: typeof tab) {
    tab = value;
  }

  function selectPLV(value: number) {
    const selected = plvState.images.find((item) => item.id === value);
    if (selected) {
      plv = selected;
    }
  }

  $effect(() => {
    if (page.url.searchParams.get('selected')) {
      selectPLV(Number(page.url.searchParams.get('selected')));
    }
  });
</script>

<svelte:head>
  <title>PLV</title>
  <meta name="description" content="PLV" />
</svelte:head>

<Breadcrumb href="/brands/{page.params.slug}">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Guia de execução / {brand?.name}
</Breadcrumb>
<h2 class="text-size-22 sm:text-h2-desktop py-6 text-center sm:py-10">
  PLV <strong class="font-essentielle-bold">{brand?.name}</strong>
</h2>
<Divider></Divider>
<div class="relative flex h-full w-full flex-1 flex-col sm:items-center sm:justify-center">
  {#if plv}
    <div>
      <h2 class="text-size-22 font-essentielle-bold pt-6 text-center">{plv.title}</h2>
      <button
        class="group fixed top-0 left-0 h-full max-h-full w-full max-w-screen min-w-0 overflow-auto bg-white"
        onclick={async () => {
          let currentPlvId = plv?.id;
          plv = null;
          await tick();
          const element = document.getElementById(String(currentPlvId));
          element?.scrollIntoView({ block: 'center' });
        }}
      >
        <div class="relative flex h-full w-full flex-col">
          <Button
            title="Zoom out"
            name="zoomout"
            variant="secondary"
            class="absolute top-3 right-3 z-10 flex items-center justify-center rounded-full p-0"
          >
            <Zoomout></Zoomout>
          </Button>
          <ZoomedImage id={plv.image} alt={plv.title}></ZoomedImage>
          <Divider></Divider>
          <div class="bg-sand-muted w-ful px-10 py-8">
            <h3 class="font-essentielle-bold pb-2 text-xl">{plv.title}</h3>
            <div>
              {@html plv.description}
            </div>
          </div>
        </div>
      </button>
    </div>
  {:else}
    <div class="flex items-center justify-center gap-x-2 py-6 sm:py-10">
      {#if plvState.texts.length}
        <Button
          title="Orientações"
          name="orientations"
          class="px-4"
          variant={tab === 'orientations' ? 'secondary' : 'primary'}
          onclick={() => switchTab('orientations')}>Orientações</Button
        >
      {/if}
      {#if plvState.images.length}
        <Button
          title="Materiais"
          name="materials"
          class="px-4"
          variant={tab === 'materials' ? 'secondary' : 'primary'}
          onclick={() => switchTab('materials')}>Materiais</Button
        >
      {/if}
    </div>
    <div
      class={twMerge(
        'flex w-full flex-col items-center justify-center gap-y-6 p-6 pt-0 pb-14',
        tab !== 'orientations' &&
          'relative w-full p-4 sm:max-w-6xl sm:p-0 md:grid md:grid-cols-2 md:justify-between md:gap-4 md:self-center',
        tab === 'orientations' &&
          'pt-6 sm:flex sm:max-w-[500px] sm:flex-col sm:self-center sm:justify-self-center'
      )}
    >
      {#if tab === 'orientations'}
        {#each plvState.texts as item}
          <div
            class="text-gray-deep plv_orientation flex flex-col gap-y-3 pb-4 leading-4 sm:gap-y-4 sm:text-lg"
          >
            <h3 class="font-essentielle-bold text-xl sm:text-3xl">{item.title}</h3>

            {@html item.description}
          </div>
        {/each}
      {:else}
        {#each plvState.images as item}
          <Plv {item} onSelect={selectPLV} />
        {/each}
      {/if}
    </div>
  {/if}
</div>
