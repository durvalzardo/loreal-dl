<script lang="ts">
  import AutoRenew from '$lib/icons/AutoRenew.svelte';
  import MotionPhotosOn from '$lib/icons/MotionPhotosOn.svelte';
  import RocketLaunch from '$lib/icons/RocketLaunch.svelte';
  import Timeline from '$lib/icons/Timeline.svelte';

  let {
    items,
    launch = $bindable(true),
    baseline = $bindable(true),
    renovacao = $bindable(true),
    os = $bindable(true)
  } = $props();

  const btnClass =
    'text-xxs flex items-center gap-1 rounded-full ring ring-lux px-1 py-0.5 sm:text-sm md:px-6';
  const getProductsLength = (type: 1 | 2 | 3 | 4) => {
    return items.reduce(
      (acc, item) => acc + item.products.filter((product) => product.type === type).length,
      0
    );
  };

  const numLaunch = $derived(getProductsLength(1));
  const numBaseline = $derived(getProductsLength(2));
  const numRenovacao = $derived(getProductsLength(3));
  const numOs = $derived(getProductsLength(4));
  const hasSpace = $derived(!(numLaunch && numBaseline && numRenovacao && numOs));
</script>

<div class="flex justify-center gap-1 px-4 pt-4 text-xs sm:gap-2 md:justify-center md:gap-x-6">
  <button class={btnClass} class:filtered={launch && numLaunch} onclick={() => (launch = !launch)}>
    <div class="scale-75 sm:scale-100"><RocketLaunch /></div>
    Launch
    <div class="border-sand-muted rounded border p-[1.5px]">{numLaunch}</div>
  </button>

  <button class={btnClass} class:filtered={baseline} onclick={() => (baseline = !baseline)}>
    <div class="scale-75 sm:scale-100"><Timeline /></div>
    {#if hasSpace}
      Baseline
    {:else}
      <span class="sm:hidden"> Base. </span>
      <span class="hidden sm:inline"> Baseline </span>
    {/if}
    <div class="border-sand-muted rounded border p-[1.5px]">{numBaseline}</div>
  </button>

  <button class={btnClass} class:filtered={renovacao} onclick={() => (renovacao = !renovacao)}>
    <div class="scale-75 sm:scale-100"><AutoRenew /></div>
    {#if hasSpace}
      Renovação
    {:else}
      <span class="sm:hidden"> Renov. </span>
      <span class="hidden sm:inline"> Renovação </span>
    {/if}
    <div class="border-sand-muted rounded border p-[1.5px]">{numRenovacao}</div>
  </button>

  <button class={btnClass} class:filtered={os} onclick={() => (os = !os)}>
    <div class="scale-75 sm:scale-100"><MotionPhotosOn /></div>
    OS
    <div class="border-sand-muted rounded border p-[1.5px]">{numOs}</div>
  </button>
</div>
