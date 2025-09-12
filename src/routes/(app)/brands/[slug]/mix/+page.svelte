<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Select from '$lib/components/Form/Select/Select.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';
  import { getProductVerticals } from '$lib/stores/product.svelte';
  import { getMixByBrand, getMixCategories, getMixFamilies } from '$lib/services/mix';

  import MixCaption from './MixCaption.svelte';
  import MixCard from './MixCard.svelte';
  import { onMount } from 'svelte';
  import type { Mix } from '$lib/types/types';

  let slug = $derived(page.params.slug);
  let brand = $derived(getBrand(slug));
  let ids = $state(new Set());

  let families = $state([]);
  let mix = $state([] as Mix[]);
  let items = $derived(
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
              ean: mixItem?.ean ?? '',
              type: mixItem?.type ?? '',
              id: mixItem?.id ?? ''
            };
          })
          .filter(
            ({ type }) =>
              (launch && type === 1) ||
              (baseline && type === 2) ||
              (renovacao && type === 3) ||
              (os && type === 4)
          )
          .toSorted((a, b) => a.product.localeCompare(b.product))
      }))
      .toSorted((a, b) => a.order - b.order)
  );
  let verticals = $state([]);
  let launch = $state(true);
  let baseline = $state(true);
  let renovacao = $state(true);
  let os = $state(true);

  onMount(async () => {
    families = await getMixFamilies();
    mix = await getMixByBrand(brand?.id);
    console.log(mix);

    ids = filterItems();

    const mixVerticals = new Set(mix.map(({ vertical }) => vertical));
    verticals = getProductVerticals().filter(({ id }) => mixVerticals.has(id));
  });

  const categories = await getMixCategories();

  let verticalFilter = $state(0);
  let categoryFilter = $state(0);

  const filterItems = () => {
    // Filter items using filters and deduplicate by EAN
    const filtered = mix.filter((item) => {
      return (
        (verticalFilter === 0 || item.vertical === verticalFilter) &&
        (categoryFilter === 0 || item.category === categoryFilter)
      );
    });

    const eans = new Set();
    const dedup = filtered.filter(({ ean }) => {
      if (!eans.has(ean)) {
        eans.add(ean);
        return true;
      }
      return false;
    });

    return new Set(dedup.map(({ id }) => id));
  };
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
{#if verticals?.length > 1}
  <div
    class="bg-lux flex flex-col gap-2 px-10 py-6 text-center sm:flex-row sm:items-center sm:justify-center sm:py-8"
  >
    <!--
  Os campos VAREJO e CATEGORIA servirão para a filtragem
  (primeiro varejo e depois categoria). Uma vez filtrado,
  serão exibidos a Descrição do produto, EAN e a Classificação,
  agrupados por famílias.
  -->

    <Select
      class="font-essentielle-bold text-base md:max-w-96"
      type="normal"
      placeholder={verticals.find(({ id }) => verticalFilter === id)?.name ?? 'Selecione o Varejo'}
      items={verticals}
      onChange={({ id }) => {
        verticalFilter = id == verticalFilter ? 0 : id;
        categoryFilter = 0;
        ids = filterItems();
      }}
    ></Select>
    {#if verticalFilter}
      {@const _categories = new Set(
        mix.filter((p) => p.vertical == verticalFilter).map((p) => p.category)
      )}
      {@const filteredCategories = categories.filter(({ id }) => _categories.has(id))}
      {#if filteredCategories.length > 1}
        <Select
          class="font-essentielle-bold text-base md:max-w-96"
          type="normal"
          placeholder={categories.find(({ id }) => categoryFilter === id)?.name ??
            'Selecione a Categoria'}
          items={filteredCategories}
          onChange={({ id }) => {
            categoryFilter = id === categoryFilter ? 0 : id;
            ids = filterItems();
          }}
        ></Select>
      {/if}
    {/if}
  </div>
  <Divider></Divider>
{/if}

{#if items}
  {@const filteredItems = items
    .map((item) => ({ ...item, products: item.products.filter(({ id }) => ids.has(id)) }))
    .filter(({ products }) => !!products.length)}
  <MixCaption items={filteredItems} bind:launch bind:baseline bind:renovacao bind:os />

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
