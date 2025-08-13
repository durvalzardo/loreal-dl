<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Button from '$lib/components/Button/Button.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Zoomout from '$lib/icons/Zoomout.svelte';
  import { places } from '$lib/stores/places.svelte';
  import { flip } from 'svelte/animate';
  import { crossfade, scale } from 'svelte/transition';
  import Furniture from './components/Furniture.svelte';
  import type { Place } from '$lib/types/types';
  import { tick } from 'svelte';
  import ZoomedImage from '$lib/components/Image/ZoomedImage.svelte';

  const [send, receive] = crossfade({});

  let furniture: Place | null = $state(null);

  $effect(() => {
    if (page.url.searchParams.get('selected')) {
      selectFurniture(Number(page.url.searchParams.get('selected')));
      page.url.searchParams.delete('selected');
    }
  });

  let tabs = $state({
    currentTab: page.params.place_id,
    tabs: Object.values(
      places.data.reduce((acc, place) => {
        const { product_place } = place;
        const { name, id } = product_place;
        if (!acc[name]) {
          acc[name] = {
            id: `${id}`,
            name,
            items: []
          };
        }

        acc[name].items.push({
          id: place.id,
          title: place.title,
          description: place.description,
          image: place.image
        });

        return acc;
      }, {})
    ),
    select: (id: string) => {
      if (id === tabs.currentTab) return;
      tabs.currentTab = id;
      tabs.reorder();
    },
    reorder: () => {
      const selectedItem = tabs.tabs.find((item) => item.id === tabs.currentTab);
      if (selectedItem) {
        const remainingItems = tabs.tabs.filter((item) => item.id !== tabs.currentTab);
        tabs.tabs = [selectedItem, ...remainingItems];
      }
    }
  });

  function selectFurniture(id: number) {
    const tabsMap = new Map(tabs.tabs.map((tab) => [tab.id, tab]));
    const selected = tabsMap.get(tabs.currentTab);
    if (selected) {
      let selectedItem = selected.items.find((item) => item.id === id);
      if (selectedItem) {
        furniture = selectedItem;
      }
    }
  }
</script>

<svelte:head>
  <title>Móveis</title>
  <meta name="description" content="Móveis" />
</svelte:head>

<Breadcrumb href="/">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar
</Breadcrumb>

<h2 class="text-size-22 sm:text-h2-desktop bg-white py-4 text-center sm:py-10">Móveis</h2>
<Divider class="sm:hidden"></Divider>
<div class="gradient flex flex-col text-center sm:bg-white sm:bg-none">
  {#if furniture}
    <div>
      <h2 class="text-size-22 font-essentielle-bold pt-6 text-center">{furniture.name}</h2>

      <button
        id="furniture-image"
        class="group absolute top-0 left-0 h-full max-h-full w-full max-w-screen min-w-0 overflow-auto bg-white"
        onclick={async () => {
          let currentPlanogramId = furniture?.id;
          furniture = null;
          await tick();
          const element = document.getElementById(String(currentPlanogramId));
          element?.scrollIntoView({ block: 'center' });
        }}
      >
        <div class="relative flex h-full w-full flex-col">
          <Button
            title="Tirar o zoom"
            name="zoomout"
            variant="secondary"
            class="absolute top-3 right-3 z-10 flex items-center justify-center rounded-full p-0"
          >
            <Zoomout></Zoomout>
          </Button>
          <ZoomedImage id={furniture.image} alt={furniture.title}></ZoomedImage>
          <Divider></Divider>
          <div class="bg-sand-muted w-ful px-10 py-8">
            <div class="flex flex-col items-start text-sm">
              <h3 class="font-essentielle-bold text-xl">{furniture.title}</h3>
              <div>{@html furniture.description}</div>
            </div>
          </div>
        </div>
      </button>
    </div>
  {:else}
    <div
      class="no-scrollbar flex w-full items-center gap-x-2 overflow-x-auto p-4 sm:justify-center sm:py-10"
    >
      {#each tabs.tabs as tab (tab)}
        <div in:receive={{ key: tab }} out:send={{ key: tab }} animate:flip={{ duration: 600 }}>
          <Button
            title={tab.name}
            name={tab.name}
            class="min-w-max px-6"
            onclick={() => tabs.select(tab.id)}
            variant={tabs.currentTab === tab.id ? 'secondary' : 'primary'}>{tab.name}</Button
          >
        </div>
      {/each}
    </div>

    {#key tabs.currentTab}
      {#if tabs.currentTab}
        {@const items = tabs.tabs.find((item) => item.id === tabs.currentTab)?.items}
        {#if items}
          <div
            class="relative flex w-full flex-col gap-4 p-4 sm:max-w-6xl sm:p-0 md:grid md:grid-cols-2 md:justify-between md:gap-4 md:self-center"
          >
            {#each [...items].sort((a, b) => a.id - b.id) as item}
              <Furniture {item} onSelect={() => (furniture = item)} />
            {/each}
          </div>
        {/if}
      {/if}
    {/key}
  {/if}
</div>
