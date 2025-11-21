<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Select from '$lib/components/Form/Select/Select.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Storyline from '$lib/components/Storyline/Storyline.svelte';
  import { getContentPosts } from '$lib/services/content';
  import { getVisuals } from '$lib/services/visuals';
  import { brandStore } from '$lib/stores/brands.svelte';
  import type { Category } from '$lib/types/types';
  import { error } from '@sveltejs/kit';
  import { onMount } from 'svelte';

  const sections = {
    cycle: {
      category_id: 3,
      title: 'Orientações de Ciclo'
    },
    rules: {
      category_id: 9,
      title: 'Regras de Ouro'
    },
    visuals: {
      category_id: 10,
      title: 'Visuais'
    }
  };

  const pageSection = $derived(page.params.section);
  const section = $derived(sections[pageSection]);
  const title = $derived(section?.title);

  let post = $state();

  let brandFilter = $state(0);
  let categoryFilter = $state(0);

  let brands_arr: number[] = $state([]);
  let categories: { id: number; name: string }[] | null = $state(null);
  let items: { id: number; category?: Category; url: string }[] = $state([]);
  let item = $state();

  const filterItems = async () => {
    const images = await getVisuals();
    items = images
      .filter(
        ({ brand, category }) =>
          (!brandFilter || brandFilter === brand) &&
          (!categoryFilter || categoryFilter === category?.id)
      )
      .map(({ id, image, category }) => ({ id, category, url: image }));

    item = items?.length ? items[0] : null;

    categories = Object.entries(
      Object.fromEntries(
        images
          .filter(({ brand, category }) => (!brandFilter || brandFilter === brand) && !!category)
          .map(({ category }) => [category.id, category.title])
      )
    ).map(([id, name]) => ({ id: Number(id), name }));
  };

  onMount(async () => {
    if (!Object.hasOwn(sections, pageSection)) {
      error(404);
    }

    if (pageSection === 'visuals') {
      const images = await getVisuals();
      items = images.map(({ id, category, image }) => ({ id, category, url: image }));
      item = items?.length ? items[0] : null;
      brands_arr = images.filter(({ brand }) => brand).map(({ brand }) => brand);
      await filterItems();
    } else {
      const content = await getContentPosts();
      post = content.find(({ category }) => category === section?.category_id);
      items = post?.files.map(({ id, directus_files_id }) => ({ id, url: directus_files_id }));
      item = items?.length ? items[0] : null;
      categories = null;
      brands_arr = [];
    }
  });
</script>

<svelte:head>
  <title>L'Oreal - {title}</title>
  <meta name="description" content={title} />
</svelte:head>

<Storyline {items} bind:item onclose={() => goto('/')}>
  {#snippet header()}
    <div class="flex w-full flex-col items-center justify-center gap-y-4">
      <h1 class="text-size-22 md:text-h2-desktop font-essentielle-light pb-5 md:pb-2">
        {title}
      </h1>
      {#if brands_arr.length}
        <div
          class="bg-lux mb-6 flex w-full flex-col gap-2 px-10 py-6 text-center sm:mb-8 sm:flex-row sm:items-center sm:justify-center sm:py-8"
        >
          <Select
            class="font-essentielle-bold text-base md:max-w-96"
            type="normal"
            placeholder={$brandStore.find(({ id }) => brandFilter === id)?.name ??
              'Selecione a Marca'}
            items={$brandStore.filter(({ id }) => brands_arr.includes(id))}
            onChange={async ({ id }) => {
              brandFilter = id == brandFilter ? 0 : id;
              categoryFilter = 0;
              await filterItems();
            }}
          ></Select>
          {#if brandFilter && categories?.length > 1}
            <Select
              class="font-essentielle-bold text-base md:max-w-96"
              type="normal"
              placeholder={(categories.length &&
                categories.find(({ id }) => id == categoryFilter)?.name) ||
                'Selecione a Categoria'}
              items={categories}
              onChange={async ({ id }) => {
                categoryFilter = id == categoryFilter ? 0 : id;
                await filterItems();
              }}
            ></Select>
          {/if}
        </div>
      {/if}
      <div class="hidden w-full sm:block">
        <Divider></Divider>
      </div>
    </div>
  {/snippet}
  {#key item?.id}
    <div class="flex flex-col items-center justify-center">
      <AssetImage
        id={item?.url}
        alt={post?.title}
        imageClass="object-cover w-full h-full md:max-h-[1000px] object-bottom"
      />
    </div>
  {/key}
</Storyline>
