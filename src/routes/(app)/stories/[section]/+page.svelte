<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Storyline from '$lib/components/Storyline/Storyline.svelte';
  import { content } from '$lib/stores/content.svelte';
  import { error } from '@sveltejs/kit';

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

  let pageSection = $derived(page.params.section);
  let section = $derived(sections[pageSection]);
  let title = $derived(section?.title);
  let post = $derived(content.data.find(({ category }) => category === section?.category_id));
  let items = $derived(
    post?.files.map(({ id, directus_files_id }) => ({ id, url: directus_files_id }))
  );

  let item = $state(items?.length ? items[0] : null);

  afterNavigate(() => {
    if (!Object.hasOwn(sections, pageSection)) {
      error(404);
    }
  });
</script>

<svelte:head>
  <title>L'Oreal - {title}</title>
  <meta name="description" content={title} />
</svelte:head>

<Storyline {items} bind:item onclose={() => history.back()}>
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
