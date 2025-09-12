<script>
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Card from '$lib/components/Card/Card.svelte';
  import Table from '$lib/components/Table/Table.svelte';
  import RocketLaunch from '$lib/icons/RocketLaunch.svelte';
  import Timeline from '$lib/icons/Timeline.svelte';
  import AutoRenew from '$lib/icons/AutoRenew.svelte';
  import MotionPhotosOn from '$lib/icons/MotionPhotosOn.svelte';

  const headers = ['Produto', ''];

  let { item } = $props();
</script>

<div class="flex flex-col gap-y-2 py-6">
  <h2 class="font-essentielle-bold text-center text-xl">{item.name}</h2>
  <Card class="border-sand-muted max-h-44 overflow-clip border shadow-none sm:max-h-max">
    <AssetImage id={item.img} alt={item.name} />
  </Card>
  <Table {headers}>
    {#each item.products.toSorted((a, b) => a.type - b.type) as product}
      <tr class="text-gray-charcoal border-sand-muted font-essentielle-light border-b text-sm">
        <td class="py-2 leading-4">
          {product.product}
          <span class="text-gray-muted text-xs"><br />{product.ean}</span>
        </td>
        <td class="hidden py-2 text-right sm:table-cell">{product.ean}</td>
        <td class="pl-1 text-right">
          <div class="bg-lux flex h-6 w-6 items-center justify-center rounded-full text-white">
            <div class="scale-75">
              {#if product.type === 1}
                <RocketLaunch />
              {:else if product.type === 2}
                <Timeline />
              {:else if product.type === 3}
                <AutoRenew />
              {:else}
                <MotionPhotosOn />
              {/if}
            </div>
          </div>
        </td>
      </tr>
    {/each}
  </Table>
</div>
