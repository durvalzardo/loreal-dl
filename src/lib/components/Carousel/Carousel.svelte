<script lang="ts">
  import type { Banner, ParamsType } from '$lib/types/types';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { fade, type TransitionConfig } from 'svelte/transition';
  import { twMerge } from 'tailwind-merge';
  import Button from '../Button/Button.svelte';
  import Card from '../Card/Card.svelte';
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
  class={twMerge(base(), props.class?.toString())}
  use:loop={duration}
>
  {#if items.length > 0}
    {@const item = items[itemsState.index]}

    <Card class="overflow-hidden sm:h-[800px]">
      {#key itemsState.index}
        <div class="absolute top-0 z-10 h-full w-full" transition:transition={{}}></div>
        <div
          class="text-gray-dark absolute top-0 left-0 z-20 flex w-full flex-1 flex-col gap-y-2 p-5 sm:p-10"
          transition:transition={{}}
        >
          <h2 class="font-royale text-size-28 sm:text-h2-desktop">{item.name}</h2>
          {#if item.description}
            <p class="text-gray-deep sm:text-size-22 pb-4 text-sm">{@html item.description}</p>
          {/if}

          <Button
            href={item.link}
            title={item.button ?? 'Saiba como'}
            name="saiba_como"
            class="w-32 text-sm sm:w-max sm:px-6 sm:py-3 sm:text-[18px]"
            >{item.button ?? 'Saiba como'}</Button
          >
        </div>
        <div transition:fade class="absolute bottom-0 h-max w-full">
          <AssetImage
            id={item.image}
            alt={item.name}
            imageClass="sm:w-full sm:h-full sm:object-cover sm:object-bottom"
          ></AssetImage>
        </div>
      {/key}
    </Card>

    <div
      class="absolute inset-0 top-0 left-0 z-10 bg-linear-to-b from-white/80 from-20% to-transparent"
    ></div>
    <div class="flex items-center justify-center gap-x-2 pt-4">
      {#each items as item, index}
        <CarouselControlButton selected={index === itemsState.index} onclick={nextSlide}
        ></CarouselControlButton>
      {/each}
    </div>
  {/if}
</div>
