<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Select from '$lib/components/Form/Select/Select.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';
  import { drawer } from '$lib/stores/Drawer/state.svelte';
  import {
    getProductChannels,
    getProductFamilies,
    getProductMix,
    getProductSizes,
    getProductVerticals
  } from '$lib/stores/product.svelte';

  import MixCaption from './MixCaption.svelte';
  import MixCard from './MixCard.svelte';
  import { afterNavigate } from '$app/navigation';

  let slug = $derived(page.params.slug);
  let brand = $derived(getBrand(slug));

  const families = getProductFamilies();
  const mix = $derived(getProductMix(brand?.id));
  const items = $derived(
    Object.values(
      mix.reduce((acc, cur) => {
        const { id, family, description } = cur;
        if (!acc[family]) {
          const _family = families.find(({ id }) => id === Number(family));
          acc[family] = {
            img: _family?.image ?? '',
            name: _family?.name ?? '',
            order: _family?.order ?? 99,
            products: {}
          };
        }

        acc[family].products[id] = description;

        return acc;
      }, {})
    )
      .map((fam) => ({
        ...fam,
        products: Object.entries(fam.products)
          .map(([id, product]) => {
            const mixItem = mix.find((item) => `${item.id}` === id);
            return {
              id,
              product,
              ean: mixItem?.EAN ?? '',
              type: mixItem?.type ?? '',
              id: mixItem?.id ?? ''
            };
          })
          .filter(
            ({ type }) => (sku && type === 1) || (inovacao && type === 2) || (ideal && type === 3)
          )
          .toSorted((a, b) => a.product.localeCompare(b.product))
      }))
      .toSorted((a, b) => a.order - b.order)
  );

  const mixSizes = $derived(new Set(mix.flatMap(({ sizes }) => sizes)));
  const mixVerticals = $derived(new Set(mix.map(({ vertical }) => vertical)));
  const channels = getProductChannels();
  const verticals = $derived(getProductVerticals().filter(({ id }) => mixVerticals.has(id)));
  const sizes = $derived(
    getProductSizes()
      .filter(({ id }) => mixSizes.has(id))
      .map(({ id, size }) => ({ id, name: size }))
      .toSorted((a, b) => a.name.localeCompare(b.name))
  );

  let channelFilter = $state(0);
  let sizeFilter = $state(0);
  let verticalFilter = $state(0);
  let sku = $state(true);
  let inovacao = $state(true);
  let ideal = $state(true);

  const filterItems = () => {
    // Filter items using filters and deduplicate by EAN
    const filtered = mix.filter((item) => {
      return (
        (channelFilter === 0 || item.channels.includes(channelFilter)) &&
        (sizeFilter === 0 || item.sizes.includes(sizeFilter)) &&
        (verticalFilter === 0 || item.vertical === verticalFilter)
      );
    });

    const eans = new Set();
    const dedup = filtered.filter(({ EAN }) => {
      if (!eans.has(EAN)) {
        eans.add(EAN);
        return true;
      }
      return false;
    });

    return new Set(dedup.map(({ id }) => id));
  };

  let ids = $state(filterItems());

  afterNavigate(() => {
    let vertical = page.url.searchParams.get('vertical');
    if (vertical) {
      drawer.vertical = Number(vertical);
    }

    if (drawer?.vertical) {
      verticalFilter = drawer.vertical;
    }
    ids = filterItems();
  });
</script>

<svelte:head>
  <title>Mix</title>
  <meta name="description" content="Mix" />
</svelte:head>

<Breadcrumb href="/brands/{slug}">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Guia de execução / {brand?.name}
</Breadcrumb>
<h2 class="text-size-22 sm:text-h2-desktop py-6 text-center">
  Mix <strong class="font-essentielle-bold">{brand?.name}</strong>
</h2>
<Divider></Divider>
<div
  class="bg-sand-muted flex flex-col gap-2 px-10 py-6 text-center sm:flex-row sm:items-center sm:justify-center sm:py-8"
>
  <Select
    class="font-essentielle-bold text-base md:max-w-96"
    type="normal"
    placeholder={verticals.find(({ id }) => verticalFilter === id)?.name ?? 'Selecione o Varejo'}
    items={verticals}
    onChange={({ id }) => {
      verticalFilter = id == verticalFilter ? 0 : id;
      channelFilter = 0;
      sizeFilter = 0;
      ids = filterItems();
    }}
  ></Select>
  {#if verticalFilter}
    {@const _channels = new Set(
      mix.filter((p) => p.vertical == verticalFilter).flatMap((p) => p.channels)
    )}
    {@const filteredChannels = channels.filter(({ id }) => _channels.has(id))}
    <Select
      class="font-essentielle-bold text-base md:max-w-96"
      type="normal"
      placeholder={channels.find(({ id }) => channelFilter === id)?.name ?? 'Selecione o Canal'}
      items={filteredChannels}
      onChange={({ id }) => {
        channelFilter = id === channelFilter ? 0 : id;
        sizeFilter = 0;
        ids = filterItems();
      }}
    ></Select>
    {#if channelFilter}
      {@const _sizes = new Set(
        mix
          .filter((p) => p.vertical == verticalFilter && p.channels.includes(channelFilter))
          .flatMap((p) => p.sizes)
      )}
      <!-- {@const filteredSizes = sizes.filter(({ id }) => _sizes.has(id))} -->
      <Select
        class="font-essentielle-bold text-base md:max-w-96"
        type="normal"
        placeholder={sizes.find(({ id }) => sizeFilter == id)?.name ?? 'Selecione o Tamanho'}
        items={sizes.filter(({ id }) => _sizes.has(id))}
        onChange={({ id }) => {
          sizeFilter = id == sizeFilter ? 0 : id;
          ids = filterItems();
        }}
      ></Select>
    {/if}
  {/if}
</div>
<Divider></Divider>

{#if items}
  {@const filteredItems = items
    .map((item) => ({ ...item, products: item.products.filter(({ id }) => ids.has(id)) }))
    .filter(({ products }) => !!products.length)}
  <MixCaption items={filteredItems} bind:sku bind:inovacao bind:ideal />

  <div
    class="relative w-full p-4 sm:max-w-6xl sm:p-0 md:grid md:grid-cols-2 md:justify-between md:gap-4 md:self-center"
  >
    {#each filteredItems as item}
      {#key item}
        <MixCard {item} />
      {/key}
    {/each}
  </div>
{/if}
