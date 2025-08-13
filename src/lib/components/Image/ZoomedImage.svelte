<script lang="ts">
  import Spinner from '$lib/icons/Spinner.svelte';
  import AssetImage from './AssetImage.svelte';

  type Props = {
    id: string;
    alt: string;
  };

  let { id, alt } = $props();

  let div: HTMLDivElement;

  let loading = $state(true);

  function centerDivContent() {
    if (div) {
      div.scrollLeft = div.scrollWidth / 2 - div.clientWidth / 2;
      div.scrollTop = div.scrollHeight / 2 - div.clientHeight / 2;
    }
  }

  $effect(() => {
    centerDivContent();
  });
</script>

<div bind:this={div} class="flex-1 items-center justify-center overflow-scroll">
  {#if loading}
    <Spinner class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></Spinner>
  {/if}
  <div class="relative mx-auto h-max w-max">
    <AssetImage
      {id}
      {alt}
      imageClass="w-full object-none"
      size="max"
      onLoad={() => {
        loading = false;
        centerDivContent();
      }}
    ></AssetImage>
  </div>
</div>
