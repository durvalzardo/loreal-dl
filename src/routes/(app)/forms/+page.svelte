<script lang="ts">
  import { goto, preloadData, pushState } from '$app/navigation';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Menu from '$lib/components/Menu/Menu.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';

  const menu = $derived([
    {
      id: 1,
      name: 'Formulário 1',
      url: `/forms`,
      children: [],
      visible: true
    },
    {
      id: 2,
      name: 'Formulário 2',
      url: `/forms`,
      children: [],
      visible: true
    }
  ]);

  const brand = false;

  async function onNavigate(event: MouseEvent) {
    event.preventDefault();

    function getLastWordFromURL(url: string) {
      const segments = url.split('/').filter((segment) => segment);
      return segments[segments.length - 1] || '';
    }

    const { href } = event.currentTarget as HTMLAnchorElement;

    const lastWord = getLastWordFromURL(href);
    const width = window.innerWidth;
    if (['new', 'portfolio', 'golden_rules'].includes(lastWord) && width <= 800) {
      const result = await preloadData(href);
      if (result.type === 'loaded' && result.status === 200) {
        pushState(href, { selected: result.data, id: lastWord });
      } else {
        goto(href);
      }
    } else {
      goto(href);
    }
  }
</script>

<svelte:head>
  <title>Manutenção</title>
  <meta name="description" content="Manutenção" />
</svelte:head>

<Breadcrumb href="/guide">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar
</Breadcrumb>

{#key brand?.id}
  <div class="flex w-full items-center justify-center bg-white">
    {#if brand}
      <AssetImage
        id={brand?.logo}
        alt={brand?.name}
        size="sm"
        class="flex w-1/2 items-center justify-center"
      />
    {/if}
  </div>
  <Divider class="hidden sm:block"></Divider>

  <div class="gradient flex flex-1 flex-col">
    <div
      class="sm:gradient flex w-full flex-1 flex-col sm:max-w-[500px] sm:justify-center sm:self-center sm:py-20"
    >
      <Menu items={menu} chevron_enabled={true} onnavigate={onNavigate}></Menu>
    </div>
  </div>
{/key}
