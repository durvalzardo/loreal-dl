<script>
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Card from '$lib/components/Card/Card.svelte';
  import Table from '$lib/components/Table/Table.svelte';

  const headers = ['Produto', 'EAN'];

  let { item } = $props();
</script>

<div class="flex flex-col gap-y-2 py-6">
  <h2 class="font-essentielle-bold text-center text-xl">{item.name}</h2>
  <Card class="border-sand-muted max-h-44 overflow-clip border shadow-none sm:max-h-max">
    <AssetImage id={item.img} alt={item.name} />
  </Card>
  <Table {headers}>
    {#each item.products.toSorted((a, b) => a.type - b.type) as product}
      <tr class="text-gray-deep border-sand-muted font-essentielle-light border-b text-sm">
        <td class="py-2">{product.product}</td>
        <td class="py-2 text-right">{product.ean}</td>
        <td class="pl-1 text-right">
          {#if product.type === 1}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="10" cy="10" r="10" fill="#3D3D3D" />
              <path
                d="M8.4375 15.4688L9.21875 11.5625L6.09375 10.3906L11.5625 4.53125L10.7812 8.4375L13.9062 9.60938L8.4375 15.4688Z"
                fill="#fde047"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          {:else if product.type === 2}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="10" cy="10" r="10" fill="#3D3D3D" />
              <path
                d="M8.125 14.875H11.875"
                stroke="white"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10 13.375V10.75"
                stroke="white"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8.5 9.25L10 10.75L11.5 9.25"
                stroke="white"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M7.6891 11.8281C7.24266 11.481 6.88108 11.0368 6.63175 10.5292C6.38243 10.0216 6.25189 9.46397 6.25004 8.89845C6.24067 6.86408 7.8766 5.17189 9.91098 5.12502C10.6983 5.10635 11.4716 5.33605 12.121 5.78153C12.7705 6.22701 13.2632 6.86567 13.5293 7.60691C13.7954 8.34816 13.8214 9.15437 13.6035 9.91121C13.3857 10.668 12.9351 11.3371 12.3157 11.8235C12.1788 11.9292 12.068 12.0649 11.9916 12.2201C11.9153 12.3752 11.8754 12.5458 11.875 12.7188V13C11.875 13.0995 11.8355 13.1949 11.7652 13.2652C11.6949 13.3355 11.5995 13.375 11.5 13.375H8.50004C8.40058 13.375 8.3052 13.3355 8.23487 13.2652C8.16455 13.1949 8.12504 13.0995 8.12504 13V12.7188C8.12387 12.5471 8.08407 12.3779 8.00861 12.2238C7.93314 12.0696 7.82394 11.9344 7.6891 11.8281V11.8281Z"
                stroke="white"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          {:else}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="10" cy="10" r="10" fill="#3D3D3D" />
              <path
                d="M12.4062 8.6875L9.19609 11.75L7.59375 10.2188"
                stroke="white"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10 15.25C12.8995 15.25 15.25 12.8995 15.25 10C15.25 7.10051 12.8995 4.75 10 4.75C7.10051 4.75 4.75 7.10051 4.75 10C4.75 12.8995 7.10051 15.25 10 15.25Z"
                stroke="white"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          {/if}
        </td>
      </tr>
    {/each}
  </Table>
</div>
