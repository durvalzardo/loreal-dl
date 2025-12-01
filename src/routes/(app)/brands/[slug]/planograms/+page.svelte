<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Button from '$lib/components/Button/Button.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Select from '$lib/components/Form/Select/Select.svelte';
  import ZoomedImage from '$lib/components/Image/ZoomedImage.svelte';
  import Zoomout from '$lib/icons/Zoomout.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';
  import { planograms } from '$lib/stores/planograms.svelte';
  import type { Planogram as PlanogramType } from '$lib/types/types';
  import { tick } from 'svelte';
  import { flip } from 'svelte/animate';
  import { crossfade } from 'svelte/transition';
  import Planogram from './components/Planogram.svelte';
  import { drawer } from '$lib/stores/Drawer/state.svelte';

  const [send, receive] = crossfade({});
  let slug = $derived(page.params.slug);
  const brand = $derived(getBrand(slug));
  const brandId = $derived(brand?.source ?? brand?.id);

  const types = [
    { id: 'share', name: 'Participação Mínima' },
    { id: 'planogram', name: 'Planogramas' },
    { id: 'images', name: 'Racional' }
  ];

  let planogram: PlanogramType | null = $state(null);

  const verticals = $derived(
    Object.values(
      planograms.data
        .filter((plg) => plg.brand.id === brand.id)
        .map(({ vertical }) => vertical)
        .reduce((acc, { id, name }) => {
          if (!acc[id]) {
            acc[id] = { id, name };
          }
          return acc;
        }, {})
    ).toSorted((a, b) => a.name.localeCompare(b.name))
  );

  const categories = $derived(
    planograms.data
      .filter(({ category }) => category)
      .filter(({ vertical }) => !verticalFilter || vertical?.id === verticalFilter)
      .map(({ category }) => category.title)
      .filter((item, index, self) => self.indexOf(item) === index)
      .sort((a, b) => a.localeCompare(b))
      .map((name) => ({ id: name, name }))
  );
  let categoryFilter = $state('');

  const vertical_ids = $derived(verticals.map(({ id }) => id));
  let verticalFilter = $state(0);

  let tabs = $state({
    currentTab: 'planogram',
    tabs: types
      .map((type) => ({
        ...type,
        items: planograms.data.filter(
          (planogram) =>
            planogram.type === type.id &&
            planogram.brand?.id === (type.id === 'share' ? brand?.id : brandId)
        )
      }))
      .filter(({ items }) => items.length > 0),
    select: (id: string) => {
      if (id === tabs.currentTab) return;
      tabs.currentTab = id;
      planogram = null;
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

  function selectPlanogram(id: number) {
    const tabsMap = new Map(tabs.tabs.map((tab) => [tab.id, tab]));
    const selected = tabsMap.get(tabs.currentTab);
    if (selected) {
      let selectedItem = selected.items.find((item) => item.id === id);
      if (selectedItem) {
        planogram = selectedItem;
      }
    }
  }

  afterNavigate(() => {
    let vertical = page.url.searchParams.get('vertical');
    const tab = page.url.searchParams.get('tab');
    if (tab) {
      tabs.currentTab = tab;
    }

    if (page.url.searchParams.get('selected')) {
      selectPlanogram(Number(page.url.searchParams.get('selected')));
    }

    if (vertical) {
      drawer.vertical = Number(vertical);
    }

    if (drawer?.vertical) {
      if (vertical_ids?.includes(drawer?.vertical)) {
        verticalFilter = drawer.vertical;
      }
      tabs.select(tabs.currentTab);
    }
  });
</script>

<svelte:head>
  <title>Planogramas</title>
  <meta name="description" content="Planogramas" />
</svelte:head>

<Breadcrumb href="/brands/{slug}">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Guia de execução / {brand?.name}
</Breadcrumb>
<h2 class="text-size-22 sm:text-h2-desktop py-6 text-center">
  Planogramas <strong class="font-essentielle-bold">{brand?.name}</strong>
</h2>
<Divider></Divider>
<div
  class="bg-lux flex flex-col gap-2 px-10 py-6 text-center sm:flex-row sm:items-center sm:justify-center sm:py-8"
>
  <Select
    class="font-essentielle-bold text-base md:max-w-96"
    type="normal"
    placeholder={verticalFilter
      ? verticals.find(({ id }) => id === verticalFilter)?.name
      : 'Selecione o Varejo'}
    items={verticals}
    onChange={({ id }) => {
      verticalFilter = verticalFilter === id ? 0 : id;
      tabs.select(tabs.currentTab);
    }}
  ></Select>
  {#if verticalFilter && categories.length > 1}
    <Select
      class="font-essentielle-bold text-base md:max-w-96"
      type="normal"
      placeholder={categoryFilter ? categoryFilter : 'Selecione a Categoria'}
      items={categories}
      onChange={({ id }) => {
        categoryFilter = categoryFilter === id ? '' : id;
        tabs.select(tabs.currentTab);
      }}
    ></Select>
  {/if}
</div>
<Divider></Divider>
{#if !drawer.indirect}
  <div
    class="no-scrollbar flex w-full items-center gap-x-2 overflow-x-auto p-4 sm:justify-center sm:py-10"
  >
    {#each tabs.tabs as tab (tab)}
      <div in:receive={{ key: tab }} out:send={{ key: tab }} animate:flip={{ duration: 600 }}>
        <Button
          title={tab.name}
          name={tab.name}
          class="min-w-max"
          onclick={() => tabs.select(tab.id)}
          variant={tabs.currentTab === tab.id ? 'secondary' : 'primary'}>{tab.name}</Button
        >
      </div>
    {/each}
  </div>
{/if}

{#if planogram}
  <div>
    <h2 class="text-size-22 font-essentielle-bold overflow-scroll pt-6 text-center">
      {planogram.name}
    </h2>
    <button
      class="group absolute top-0 left-0 h-full max-h-full w-full max-w-screen min-w-0 overflow-auto bg-white"
      onclick={async () => {
        let currentPlanogramId = planogram?.id;
        planogram = null;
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

        {#if planogram.type === 'images'}
          <ZoomedImage id={planogram.images[0]?.directus_files_id} alt={planogram.title}
          ></ZoomedImage>
        {:else}
          <ZoomedImage id={planogram.planograms[0]?.directus_files_id} alt={planogram.title}
          ></ZoomedImage>
        {/if}

        <Divider></Divider>
        <div class="bg-sand-muted w-ful px-10 py-8 sm:flex sm:items-center sm:justify-center">
          <div class="flex flex-col items-start text-sm sm:w-full sm:max-w-6xl">
            <h3 class="font-essentielle-bold text-xl">{planogram.title}</h3>
          </div>
        </div>
      </div>
    </button>
  </div>
{:else}
  <div
    class="font-essentielle-light text-gray-dark relative flex items-center justify-center p-4 px-2 pt-0 sm:p-0"
  >
    {#if ['images', 'planogram', 'share'].includes(tabs.currentTab)}
      {@const items = tabs.tabs
        .find((item) => item.id === tabs.currentTab)
        ?.items.filter(
          (item) =>
            (!verticalFilter || item.vertical.id === verticalFilter) &&
            (!categoryFilter || categoryFilter === item.category.title)
        )
        ?.sort((a, b) => (tabs.currentTab === 'share' ? a.title.localeCompare(b.title) : 0))}
      {#if items}
        <div
          class="relative flex w-full flex-col gap-4 p-2 sm:max-w-6xl sm:p-0 md:grid md:grid-cols-2 md:justify-between md:gap-4 md:self-center"
        >
          {#each items as item}
            {#key item}
              <Planogram {item} onSelect={() => (planogram = item)} />
            {/key}
          {/each}
        </div>
      {/if}
    {/if}
  </div>
{/if}
