<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Storyline from '$lib/components/Storyline/Storyline.svelte';
  import { getContentPosts } from '$lib/services/content';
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
  let items = $state([]);
  let item = $state();

  onMount(async () => {
    if (!Object.hasOwn(sections, pageSection)) {
      error(404);
    }

    const content = await getContentPosts();
    post = content.find(({ category }) => category === section?.category_id);
    items = post?.files.map(({ id, directus_files_id }) => ({ id, url: directus_files_id }));
    item = items?.length ? items[0] : null;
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
