<script lang="ts">
  import XMark from '$lib/icons/XMark.svelte';
  import type { ParamsType } from '$lib/types/types';
  import type { Snippet } from 'svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fade, type TransitionConfig } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import Breadcrumb from '../Breadcrumb/Breadcrumb.svelte';
  import { style } from './style';

  type TransitionFunc = (node: HTMLElement, params: ParamsType) => TransitionConfig;

  type Storyline = SvelteHTMLElements['div'] & {
    item?: any;
    items?: any[];
    header?: Snippet;
    duration?: number;
    transition?: TransitionFunc;
    closeButton?: boolean;
    onclose?: () => void;
    mode?: 'mobile' | 'desktop';
    headerClass?: string;
  };

  let {
    children,
    item = $bindable(),
    items = [],
    header,
    transition = fade,
    duration = 15000,
    onclose,
    mode = 'mobile',
    closeButton = true,
    headerClass = '',
    ...props
  }: Storyline = $props();

  const { base, header: headerStyle, story } = style();

  let itemsState = $state({
    index: 0
  });
  let storyline: HTMLElement;
  let interval: NodeJS.Timeout;
  let isTransitioning = false;

  async function nextSlide() {
    if (isTransitioning) return;
    isTransitioning = true;

    const itemsLength = items.length;
    if (itemsState.index < itemsLength - 1) {
      itemsState.index++;
    } else {
      itemsState.index = 0;
    }
    item = items[itemsState.index];

    // Pequeno delay para garantir que a transição complete
    await new Promise((resolve) => setTimeout(resolve, 150));
    isTransitioning = false;
  }

  async function selectSlide(index: number) {
    if (isTransitioning) return;
    isTransitioning = true;

    itemsState.index = index;
    item = items[index];

    await new Promise((resolve) => setTimeout(resolve, 150));
    isTransitioning = false;
  }

  async function prevSlide() {
    if (isTransitioning) return;
    isTransitioning = true;

    const itemsLength = items.length;
    if (itemsState.index > 0) {
      itemsState.index--;
    } else {
      itemsState.index = itemsLength - 1;
    }
    item = items[itemsState.index];

    await new Promise((resolve) => setTimeout(resolve, 150));
    isTransitioning = false;
  }

  function onClose() {
    if (onclose) {
      onclose();

      return;
    }
    return;
  }

  let width = $state(0);
</script>

<svelte:window bind:innerWidth={width} />

<div
  {...props}
  class={twMerge(base({ mode: width <= 800 ? 'mobile' : 'desktop' }), props.class?.toString())}
  bind:this={storyline}
>
  <Breadcrumb onclick={() => history.back()} class="hidden cursor-pointer sm:flex sm:px-0">
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    Voltar
  </Breadcrumb>
  <div class={twMerge(headerStyle(), headerClass)}>
    {#if closeButton}
      <button title="Fechar" name="close" class="absolute top-6 pt-1 sm:hidden" onclick={onClose}>
        <XMark></XMark>
      </button>
    {/if}

    {#if header}
      {@render header()}
    {/if}
  </div>

  <div class="flex w-full items-center gap-x-1 sm:hidden">
    {#each items as item, index}
      <button
        title="Próxima história"
        name="next"
        aria-label="Next story"
        class={story({ selected: itemsState.index === index })}
        onclick={() => selectSlide(index)}
      ></button>
    {/each}
  </div>
  <div
    class="relative flex-1 sm:flex sm:w-full sm:max-w-6xl sm:items-center sm:justify-between sm:gap-x-10 sm:self-center"
  >
    {#if items.length > 1}
      <button
        title="História anterior"
        name="previous"
        aria-label="Previous story"
        disabled={itemsState.index === 0}
        class="sm:bg-sand-muted absolute top-0 left-0 z-10 h-full w-20 cursor-pointer bg-transparent sm:static sm:flex sm:h-14 sm:min-h-14 sm:w-14 sm:min-w-14 sm:items-center sm:justify-center sm:rounded-full"
        onclick={prevSlide}
      >
        <span
          class="absolute bottom-1/2 left-0 flex items-center self-end justify-self-end pl-3 sm:hidden"
        >
          {#if itemsState.index > 0}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="12" transform="rotate(-180 12 12)" fill="#3D3D3D" />
              <path
                d="M6.29289 11.2929C5.90237 11.6834 5.90237 12.3166 6.29289 12.7071L12.6569 19.0711C13.0474 19.4616 13.6805 19.4616 14.0711 19.0711C14.4616 18.6805 14.4616 18.0474 14.0711 17.6569L8.41421 12L14.0711 6.34315C14.4616 5.95262 14.4616 5.31946 14.0711 4.92893C13.6805 4.53841 13.0474 4.53841 12.6569 4.92893L6.29289 11.2929ZM8 11L7 11L7 13L8 13L8 11Z"
                fill="white"
              />
            </svg>
          {/if}
        </span>
        <span class="hidden sm:block">
          <svg
            width="15"
            height="28"
            viewBox="0 0 15 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.6667 26.3333L0.999999 13.6667L13.6667 1"
              stroke="#473E18"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </button>
    {/if}

    {@render children?.()}

    {#if items.length > 1}
      <button
        title="Próxima história"
        name="next"
        aria-label="Next story"
        disabled={itemsState.index === items.length - 1}
        class="sm:bg-sand-muted absolute top-0 right-0 z-10 h-full w-20 cursor-pointer bg-transparent sm:static sm:flex sm:h-14 sm:min-h-14 sm:w-14 sm:min-w-14 sm:items-center sm:justify-center sm:rounded-full"
        onclick={nextSlide}
      >
        <span
          class="absolute right-0 bottom-1/2 flex items-center self-end justify-self-end pr-3 sm:hidden"
        >
          {#if itemsState.index < items.length - 1}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="12" fill="#3D3D3D" />
              <path
                d="M17.7071 12.7071C18.0976 12.3166 18.0976 11.6834 17.7071 11.2929L11.3431 4.92893C10.9526 4.53841 10.3195 4.53841 9.92893 4.92893C9.53841 5.31946 9.53841 5.95262 9.92893 6.34315L15.5858 12L9.92893 17.6569C9.53841 18.0474 9.53841 18.6805 9.92893 19.0711C10.3195 19.4616 10.9526 19.4616 11.3431 19.0711L17.7071 12.7071ZM16 13L17 13L17 11L16 11L16 13Z"
                fill="white"
              />
            </svg>
          {/if}
        </span>
        <span class="hidden sm:block">
          <svg
            width="15"
            height="28"
            viewBox="0 0 15 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.999838 26.3333L13.6665 13.6667L0.999837 1"
              stroke="#473E18"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </button>
    {/if}
  </div>
  {#if items.length > 1}
    <div class="hidden items-center justify-center gap-x-3 pt-4 pb-8 sm:flex">
      <button
        title="Página Anterior"
        name="previous"
        aria-label="Previous Page"
        onclick={() => prevSlide()}
      >
        <svg
          width="10"
          height="18"
          viewBox="0 0 10 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 17L1 9L9 1"
            stroke="#473E18"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div
        class="no-scrollbar flex max-w-44 items-center gap-x-2 overflow-x-scroll text-sm sm:max-w-full"
      >
        {#each items as item, index}
          <button
            id={String(index)}
            title="Página {index}"
            name={String(index)}
            onclick={() => selectSlide(index)}
            class={twMerge(
              'flex h-9 w-9 items-center justify-center rounded-full p-4 duration-200',
              index !== itemsState.index ? 'bg-transparent' : 'bg-sand-muted font-essentielle-bold'
            )}
          >
            {index + 1}
          </button>
        {/each}
      </div>

      <button
        title="Página Seguinte"
        name="next"
        aria-label="Next Page"
        onclick={() => nextSlide()}
      >
        <svg
          width="10"
          height="18"
          viewBox="0 0 10 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 17L9 9L1 1"
            stroke="#473E18"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
  {/if}
</div>
