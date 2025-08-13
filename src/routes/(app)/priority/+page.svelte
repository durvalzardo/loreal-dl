<script lang="ts">
  import Divider from '$lib/components/Divider/Divider.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Storyline from '$lib/components/Storyline/Storyline.svelte';
  import { content } from '$lib/stores/content.svelte';

  // hardcoded for now
  const post = content.data.find(({ category }) => category === 3);

  const items = post?.files.map(({ id, directus_files_id }) => ({ id, url: directus_files_id }));
  let item = $state(items?.length ? items[0] : null);
</script>

<svelte:head>
  <title>Apresentação - Prioridade por Canal</title>
  <meta name="description" content="Prioridade por Canal" />
</svelte:head>

<Storyline {items} bind:item onclose={() => history.back()}>
  {#snippet header()}
    <div class="flex w-full flex-col items-center justify-center gap-y-4">
      <h1 class="text-size-22 md:text-h2-desktop font-essentielle-light pb-5 md:pb-2">
        Prioridade por Canal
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
