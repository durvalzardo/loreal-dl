<script lang="ts">
  import { goto, preloadData, pushState } from '$app/navigation';
  import Button from '$lib/components/Button/Button.svelte';
  import Select from '$lib/components/Form/Select/Select.svelte';
  import Menu from '$lib/components/Menu/Menu.svelte';
  import { drawer } from '$lib/stores/Drawer/state.svelte';
  import { brands } from '$lib/stores/brands.svelte';

  const menu = [
    drawer.menu.find(({ name }) => name === 'Categorias'),
    {
      id: 2,
      name: 'Prioridade por Canal',
      url: '/priority',
      children: []
    },
    {
      id: 3,
      name: 'Guia Promotor',
      url: '/store',
      children: []
    },

    {
      id: 4,
      name: 'Móveis',
      url: '/furniture',
      children: []
    },
    // {
    //   id: 5,
    //   name: 'Ecommerce',
    //   url: '/ecommerce',
    //   children: []
    // },
    {
      id: 6,
      name: 'Pílulas de Conteúdo',
      url: '/pills',
      children: []
    },
    {
      id: 7,
      name: 'Perguntas Frequentes',
      url: '/faq',
      children: []
    }
  ];

  async function onNavigate(event: MouseEvent) {
    drawer.status = false;
    event.preventDefault();

    function getLastWordFromURL(url: string) {
      const segments = url.split('/').filter((segment) => segment);
      return segments[segments.length - 1] || '';
    }

    const { href } = event.currentTarget as HTMLAnchorElement;

    const lastWord = getLastWordFromURL(href);
    if (['ecommerce'].includes(lastWord)) {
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

  const installApp = async () => {
    if (!drawer?.installApp) {
      return;
    }
    await drawer.installApp.prompt();
    drawer.installApp = null;
  };
</script>

<svelte:head>
  <title>Guia de Execução</title>
  <meta name="description" content="Guia de Execução" />
</svelte:head>

<section
  class="bg-sand-section flex h-56 w-full flex-col items-center justify-center bg-cover bg-no-repeat sm:h-80"
>
  <div class="flex w-full flex-col justify-center gap-y-6 px-10 sm:items-center">
    <h2
      class="font-royale sm:text-h2-desktop max-w-44 text-[38px] leading-10 sm:w-full sm:max-w-full sm:text-center sm:leading-normal"
    >
      Guia de execução
    </h2>
    <Select
      class="font-essentielle text-base sm:max-w-64"
      type="normal"
      placeholder="Selecione a Marca"
      items={brands.data}
      onChange={(item) => {
        goto(`/brands/${item.slug}`);
      }}
    ></Select>
  </div>
</section>
<div class="gradient flex-col items-center justify-center sm:flex sm:py-20">
  <Menu
    class="self-center justify-self-center sm:max-w-[500px]"
    items={menu}
    onnavigate={onNavigate}
  />

  {#if drawer.installApp}
    <div class="m-6 sm:hidden">
      <Button class="px-4" variant="secondary" onclick={async () => await installApp()}
        >Instalar App</Button
      >
    </div>
  {/if}
</div>
