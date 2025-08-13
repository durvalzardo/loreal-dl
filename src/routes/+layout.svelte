<script lang="ts">
  import { browser } from '$app/environment';
  import { afterNavigate, goto, preloadData, pushState } from '$app/navigation';
  import { page } from '$app/state';
  import Button from '$lib/components/Button/Button.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Dialog from '$lib/components/Drawer/Dialog.svelte';
  import Drawer from '$lib/components/Drawer/Drawer.svelte';
  import Header from '$lib/components/Header/Header.svelte';
  import Menu from '$lib/components/Menu/Menu.svelte';
  import { usePageTracking } from '$lib/hooks/usePageTracking';
  import Arrow from '$lib/icons/Arrow.svelte';
  import XMark from '$lib/icons/XMark.svelte';
  import { drawer } from '$lib/stores/Drawer/state.svelte';
  import { fly } from 'svelte/transition';
  import '../app.css';
  import Ecommerce from './(app)/ecommerce/+page.svelte';
  import Priority from './(app)/priority/+page.svelte';
  import Store from './(app)/store/+page.svelte';

  let { children } = $props();

  usePageTracking();

  const menu = $derived(drawer.menu.filter((item) => drawer.indirect || item.url !== '/places'));

  function closeDrawer() {
    drawer.status = !drawer.status;
  }

  async function onNavigate(event: MouseEvent) {
    drawer.status = false;
    event.preventDefault();

    function getLastWordFromURL(url: string) {
      const segments = url.split('/').filter((segment) => segment);
      return segments[segments.length - 1] || '';
    }

    const { href } = event.currentTarget as HTMLAnchorElement;

    const lastWord = getLastWordFromURL(href);
    const width = window.innerWidth;
    if (['ecommerce', 'priority', 'store'].includes(lastWord) && width <= 800) {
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

  async function detectSWUpdate() {
    const registration = await navigator.serviceWorker.ready;
    registration.addEventListener('updatefound', () => {
      const newSW = registration.installing;
      newSW?.addEventListener('statechange', () => {
        if (newSW.state === 'installed') {
          if (
            confirm(
              'Nova atualização disponível, recarregue o aplicativo para aplicar as atualizações!'
            )
          ) {
            newSW.postMessage({ type: 'UPDATE' });
            window.location.reload();
          }
        }
      });
    });
  }

  async function triggerPrompt() {
    if (!drawer?.installApp) return;
    const res = await drawer.installApp?.prompt();
    if (res.outcome === 'dismissed') return;
    cancelPrompt();
  }

  async function cancelPrompt() {
    drawer.appBanner.outcome = 'dismissed';
    drawer.appBanner.state = false;
  }

  if (browser) {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      if (drawer.appBanner.outcome !== 'dismissed') {
        drawer.appBanner.state = true;
      }
      drawer.installApp = event;
    });
  }

  $effect(() => {
    detectSWUpdate();
  });

  afterNavigate(() => {
    drawer.status = false;
    const header = document.getElementById('header');
    if (header) {
      header.scrollIntoView({ behavior: 'smooth' });
    }
  });
</script>

{#if drawer.appBanner.state}
  <div
    transition:fly={{ y: 100 }}
    class="absolute bottom-0 z-50 flex w-full flex-col rounded-tl-lg rounded-tr-lg border bg-white p-6 pt-0 shadow"
  >
    <div class="flex items-center justify-between pt-4">
      <img src="/pwa-192x192.png" class="h-16 w-16 object-cover" alt="Loreal" />
      <button class="scale-75" onclick={cancelPrompt}><XMark /></button>
    </div>
    <h2 class="text-size-22 font-essentielle-bold py-2 leading-6">
      Gostaria de instalar o aplicativo?
    </h2>
    <p class="font-essentielle-light pb-4 text-sm">
      Ao instalar nosso aplicativo, você poderá acessá-lo offline e aproveitar suas funcionalidades
      sem precisar estar conectado à internet, além de receber atualizações periódicas.
    </p>
    <div class="flex w-full items-center justify-end gap-3">
      <Button class="px-4" onclick={cancelPrompt}>Agora não</Button>
      <Button class="px-4" variant="secondary" onclick={triggerPrompt}>Quero instalar!</Button>
    </div>
  </div>
{/if}

<Dialog class="z-50" open={['ecommerce', 'priority', 'store'].includes(page.state.id)}>
  {#if page.state.selected}
    {#if page.state.id === 'ecommerce'}
      <Ecommerce></Ecommerce>
    {/if}
    {#if page.state.id === 'priority'}
      <Priority></Priority>
    {/if}
    {#if page.state.id === 'store'}
      <Store></Store>
    {/if}
  {/if}
</Dialog>

<div class="font-essentielle flex h-dvh max-h-screen flex-col overflow-auto">
  {#if drawer.status}
    <Drawer class="shadow-lg sm:max-w-96">
      <header class="flex items-center justify-between p-6 py-8">
        <button title="Fechar menu" name="menu" onclick={closeDrawer}>
          <XMark></XMark>
        </button>
        <a href="/logout" class="flex items-center gap-x-1 text-sm"> <Arrow></Arrow> Sair</a>
      </header>
      <Menu items={menu} onnavigate={onNavigate} />
      {#if drawer.installApp}
        <div class="m-6 sm:hidden">
          <Button class="px-4" variant="secondary" onclick={async () => await triggerPrompt()}
            >Instalar App</Button
          >
        </div>
      {/if}
    </Drawer>
  {/if}
  <Header id="header"></Header>

  <main class="flex flex-1 flex-col">
    {@render children()}
  </main>
  <div>
    <Divider></Divider>
  </div>
  <div class="sm:flex sm:w-full sm:items-center sm:justify-center">
    <footer
      class="flex flex-col items-center gap-y-4 bg-white p-6 sm:w-6xl sm:flex-row sm:justify-between sm:px-0 sm:py-8"
    >
      <div
        class="font-gray-dark flex w-full items-center justify-center gap-x-3 text-sm font-normal"
      >
        <a href="/">Politica de Privacidade</a>
        <span class="bg-sand-light h-4 w-[1px]"></span>
        <a href="/">Termos de Uso</a>
      </div>
    </footer>
  </div>
</div>
