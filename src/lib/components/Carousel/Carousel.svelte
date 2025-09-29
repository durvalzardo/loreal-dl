<script lang="ts">
  import type { Banner, ParamsType } from '$lib/types/types';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fade, type TransitionConfig } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import CarouselControlButton from './CarouselControlButton.svelte';
  import { style } from './style';
  import AssetImage from '../Image/AssetImage.svelte';

  type TransitionFunc = (node: HTMLElement, params: ParamsType) => TransitionConfig;

  type Carousel = SvelteHTMLElements['div'] & {
    items?: Banner[];
    duration?: number;
    transition?: TransitionFunc;
  };

  let { children, items = [], transition = fade, duration = 3000, ...props }: Carousel = $props();
  const { base } = style();

  let itemsState = $state({
    index: 0
  });

  let carousel: HTMLElement;
  let interval: NodeJS.Timeout;

  function nextSlide() {
    clearInterval(interval);
    const itemsLength = items.length;
    if (itemsState.index < itemsLength - 1) {
      itemsState.index++;
    } else {
      itemsState.index = 0;
    }
    interval = setInterval(nextSlide, duration);
  }

  function loop(node: HTMLElement, duration: number) {
    carousel = node;

    interval = setInterval(nextSlide, duration);

    return {
      update: (newDuration: number) => {
        clearInterval(interval);
        interval = setInterval(() => {
          nextSlide();
        }, newDuration);
      },
      destroy: () => {
        clearInterval(interval);
      }
    };
  }
</script>

<div
  bind:this={carousel}
  {...props}
  class={twMerge('relative', base(), props.class?.toString())}
  use:loop={duration}
>
  {#if items.length > 0}
    {@const item = items[itemsState.index]}
    <div class="overflow-hidden">
      <!-- Repeated image to keep size constant -->
      <AssetImage
        id={item.image}
        alt={item.name}
        href={item.link}
        imageClass="sm:w-full sm:h-full sm:object-cover sm:object-bottom"
      ></AssetImage>
      {#key itemsState.index}
        <div transition:fade class="absolute top-0 z-10 w-full">
          <AssetImage
            id={item.image}
            alt={item.name}
            href={item.link}
            imageClass="sm:w-full sm:h-full sm:object-cover sm:object-bottom"
          ></AssetImage>
        </div>
      {/key}
    </div>

    <div class="flex items-center justify-center gap-x-2 pt-4">
      {#each items as item, index}
        <CarouselControlButton selected={index === itemsState.index} onclick={nextSlide}
        ></CarouselControlButton>
      {/each}
    </div>
  {/if}
</div>
