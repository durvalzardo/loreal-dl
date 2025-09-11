<script lang="ts">
  import { afterNavigate, goto } from '$app/navigation';
  import { page } from '$app/state';
  import Loreal from '$lib/icons/Loreal.svelte';
  import LorealDesktop from '$lib/icons/LorealDesktop.svelte';
  import LorealLight from '$lib/icons/LorealLight.svelte';
  import Menu from '$lib/icons/Menu.svelte';
  import Search from '$lib/icons/Search.svelte';
  import { drawer } from '$lib/stores/Drawer/state.svelte';
  import { onMount } from 'svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import SearchComponent from '../Search/Search.svelte';
  import { style } from './style';
  import { search } from '$lib/stores/search.svelte';
  import Notification from './Notification.svelte';
  import { slide } from 'svelte/transition';
  import { notification } from '$lib/stores/notifications.svelte';

  const { base } = style();

  type Drawer = SvelteHTMLElements['header'];
  let { children, ...props }: Drawer = $props();

  let y: number = $state(0);

  let stroke = $state(page.url.pathname === '/' ? 'white' : 'black');

  $effect(() => {
    stroke = page.url.pathname === '/' ? 'white' : 'black';
  });

  function handleScroll(event: UIEvent & { currentTarget: EventTarget & Window }) {
    if (page.url.pathname !== '/') return;
    if (event.target) {
      y = (event.target as HTMLElement).scrollTop;
    }
  }

  function openDrawer() {
    drawer.status = !drawer.status;
  }

  function openSearch() {
    search.status = !search.status;
  }

  function handleSearch(event: Event) {
    event.preventDefault();

    if (search.value) {
      search.status = false;
      goto(`/search?q=${search.value}`);
    }
  }

  onMount(() => {
    drawer.status = false;
  });

  afterNavigate(() => {
    search.status = false;
  });
</script>

<svelte:window onscrollcapture={handleScroll} />

<div>
  {#if notification.visible}
    <div transition:slide>
      <Notification href={notification.data.link}>{notification.data.text}</Notification>
    </div>
  {/if}
  <div class="relative">
    <header
      {...props}
      class={twMerge(
        base(),
        page.url.pathname === '/' && ' bg-black',
        page.url.pathname === '/xxx' && y > 10 && 'opacity-0',
        'sm:flex sm:items-center sm:justify-center'
      )}
    >
      <div class="flex w-full items-center justify-between px-6 sm:max-w-6xl">
        <div>
          {#if page.route.id?.startsWith('/(app)')}
            <button title="Abrir menu" name="menu" onclick={openDrawer}>
              <Menu {stroke}></Menu>
            </button>
          {/if}
        </div>

        <a href="/" title="Loreal">
          <span class="block md:hidden">
            {#if page.url.pathname === '/'}
              <img src="/loreal-white.png" width="122" alt="L'Oreal Luxe" />
            {:else}
              <img src="/loreal.png" width="122" alt="L'Oreal Luxe" />
            {/if}
          </span>
          <span class="hidden md:block">
            {#if page.url.pathname === '/'}
              <img src="/loreal-white.png" width="191" alt="L'Oreal Luxe" />
            {:else}
              <img src="/loreal-white.png" width="191" alt="L'Oreal Luxe" />
            {/if}
          </span>
        </a>

        <div class="relative flex items-center justify-end gap-4">
          {#if search.status}
            <form onsubmit={handleSearch} class="absolute right-0 hidden w-sm sm:block">
              <SearchComponent
                iconColor={stroke}
                variant={page.url.pathname === '/' ? 'dark' : 'light'}
                bind:value={search.value}
              />
            </form>
          {/if}

          <button
            title="Abrir busca"
            name="busca"
            class={twMerge('relative flex w-0', page.route.id?.startsWith('/(app)') && 'w-5')}
            onclick={openSearch}
          >
            {#if page.route.id?.startsWith('/(app)') && !search.status}
              <span class="absolute top-1/2 right-3 translate-x-1/2 -translate-y-1/2">
                <Search {stroke}></Search>
              </span>
            {/if}
          </button>
        </div>
      </div>
      {#if search.status}
        <form onsubmit={handleSearch} class="sm:hidden">
          <SearchComponent
            iconColor={stroke}
            class="mx-10"
            variant={page.url.pathname === '/' ? 'dark' : 'light'}
            bind:value={search.value}
          />
        </form>
      {/if}
    </header>
  </div>
</div>
