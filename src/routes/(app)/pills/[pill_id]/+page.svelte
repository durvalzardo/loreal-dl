<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import { content } from '$lib/stores/content.svelte';
  import Pill from '../components/pill.svelte';

  const searchPill = (pill_id: string) => {
    if (!pill_id) return null;
    if (pill_id.match(/^\d+$/)) {
      // Numeric
      const id = Number(pill_id);
      return content.data.find((pill) => pill.id === id);
    } else {
      // Slug
      return content.data.find(({ slug }) => slug === pill_id);
    }
  };

  const pill = $derived(searchPill(page.params.pill_id));

  const getOtherPills = () => {
    return {
      prev: content.data.filter((p) => p.format === 'post').find((p) => p.id < Number(pill?.id)),
      next: content.data.filter((p) => p.format === 'post').findLast((p) => p.id > Number(pill?.id))
    };
  };

  $inspect(getOtherPills());
</script>

<svelte:head>
  <title>Pílulas de Conteúdo</title>
  <meta name="description" content="Pílulas de Conteúdo" />
</svelte:head>

<Breadcrumb href="/pills" class="text-gray-deep bg-white">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar
</Breadcrumb>

{#key pill}
  <div class="gradient flex flex-col px-4 py-4 sm:items-center">
    <h1
      class="text-size-28 sm:text-h1-desktop font-royale self-center justify-self-center px-2 pb-4 text-center sm:pt-16 sm:pb-8"
    >
      {pill?.title}
    </h1>

    {#if pill?.hero}
      <div class="mb-6 pt-0">
        <div class="h-56 w-full overflow-clip rounded-[20px] bg-white sm:h-max">
          <AssetImage id={pill?.hero} alt={pill?.title} imageClass="sm:h-96 sm:w-full" />
        </div>
      </div>
    {/if}

    <div class="text-gray-muted px-7 text-sm leading-5 sm:max-w-4xl sm:p-0">
      <article class="pill_content">
        {@html pill?.content?.replaceAll(`(<img[^>]*)width=['"][^'"]+['"]([^>]*)`, '$1$2')}
      </article>
    </div>

    <h3
      class="font-essentielle-light text-gray-charcoal py-6 text-center text-sm sm:pb-8 sm:text-[32px]"
    >
      Ver também
    </h3>

    <div class="flex w-full max-w-6xl flex-col items-center justify-center gap-4 pb-6 sm:flex-row">
      {#if pill}
        {@const siblins = getOtherPills()}

        {#if siblins.prev}
          <Pill pill={siblins.prev}></Pill>
        {/if}
        {#if siblins.next}
          <Pill pill={siblins.next}></Pill>
        {/if}
      {/if}
    </div>
  </div>
{/key}
