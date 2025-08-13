<script lang="ts">
  import { goto, preloadData, pushState } from '$app/navigation';
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Dialog from '$lib/components/Drawer/Dialog.svelte';
  import Menu from '$lib/components/Menu/Menu.svelte';
  import GoldenRulesPage from './golden_rules/+page.svelte';
  import NewPage from './new/+page.svelte';
  import PortfolioPage from './portfolio/+page.svelte';
  import { getBrand } from '$lib/stores/brands.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import { plv } from '$lib/stores/plv.svelte';
  import { mix } from '$lib/stores/product.svelte';
  import { planograms } from '$lib/stores/planograms.svelte';
  import { drawer } from '$lib/stores/Drawer/state.svelte';

  const brand = $derived(getBrand(page.params.slug));

  const menu = $derived(
    [
      {
        id: 1,
        name: 'Lançamentos',
        url: `/brands/${brand?.slug}/new`,
        children: [],
        visible: brand?.arrivals?.length > 0
      },
      {
        id: 2,
        name: 'Portfólio',
        url: `/brands/${brand.slug}/portfolio`,
        children: [],
        visible: brand?.pillars?.length > 0
      },
      {
        id: 3,
        name: 'Regras de Ouro',
        url: `/brands/${brand.slug}/golden_rules`,
        children: [],
        visible: brand?.golden_rules?.length > 0
      },
      {
        id: 4,
        name: 'PLV',
        url: `/brands/${brand.slug}/plv`,
        children: [],
        visible: plv.data.filter((item) => item.brand === brand.id).length > 0
      },
      {
        id: 5,
        name: 'Mix',
        url: `/brands/${brand.slug}/mix`,
        children: [],
        visible: mix.data.filter((item) => item.brand === brand.id).length > 0
      },
      {
        id: 6,
        name: 'Planogramas',
        url: `/brands/${brand.slug}/planograms`,
        children: [],
        visible:
          planograms.data.filter(
            (item) => item.brand.id === brand.id || item.brand.id === brand?.source
          ).length > 0
      }
    ].filter((item) => !(drawer.indirect && item.name === 'Portfólio'))
  );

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
  <title>Marcas - {brand?.name}</title>
  <meta name="description" content="Marcas" />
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

  <Dialog open={!!page.state.selected}>
    {#if page.state.selected}
      {#if page.state.id === 'new'}
        <NewPage></NewPage>
      {/if}
      {#if page.state.id === 'portfolio'}
        <PortfolioPage></PortfolioPage>
      {/if}
      {#if page.state.id === 'golden_rules'}
        <GoldenRulesPage></GoldenRulesPage>
      {/if}
    {/if}
  </Dialog>
{/key}
