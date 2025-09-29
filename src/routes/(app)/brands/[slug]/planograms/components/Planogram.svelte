<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte';
  import Card from '$lib/components/Card/Card.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Table from '$lib/components/Table/Table.svelte';
  import ZoomIn from '$lib/icons/ZoomIn.svelte';
  import type { Planogram } from '$lib/types/types';

  type Props = {
    item: Planogram;
    onSelect?: () => void;
  };

  let { item, onSelect }: Props = $props();

  const parseShareData = (shareString: string) => {
    if (!shareString) return [];
    return shareString.split('\n').map((line) => {
      const match = line.match(/^(\D*)[,;]\s*(\d+,?\d+)%$/);
      if (!match) return '';
      const [_, region, percentage] = match;
      return { region, percentage };
    });
  };

  const shareData = $derived(parseShareData(item.share || ''));
</script>

{#if ['images', 'planogram'].includes(item.type)}
  <Card id={String(item.id)} class="bg-sand-muted border-sand-muted h-max overflow-hidden border">
    {#snippet header()}
      <button
        class="group relative w-full rounded-br-2xl rounded-bl-2xl bg-white md:h-full"
        onclick={onSelect}
      >
        {#if item.type === 'images'}
          <AssetImage
            id={item.images[0]?.directus_files_id}
            alt={item.title}
            imageClass="h-80 w-full object-cover"
          />
        {:else}
          <AssetImage
            id={item.planograms[0]?.directus_files_id}
            alt={item.title}
            imageClass="h-80 w-full object-contain"
          />
        {/if}
        <Button
          title="ZoomIn"
          name="zoomin"
          variant="secondary"
          class="absolute right-3 bottom-3 flex items-center justify-center rounded-full p-0"
        >
          <ZoomIn></ZoomIn>
        </Button>
      </button>
    {/snippet}
    {#snippet content()}
      <div class="text-gray-dark flex flex-col gap-y-3 p-5">
        <h3 class="font-essentielle-bold text-xl">{item.title}</h3>
      </div>
    {/snippet}
  </Card>
{/if}

{#if item.type === 'share'}
  <div class="flex w-full flex-col items-center">
    <h3 class="font-essentielle-bold pt-6 text-xl">{item.title}</h3>
    <Table
      headers={['Região', 'Porcentagem']}
      class="sm:self-center sm:justify-self-center md:w-96"
    >
      {#each shareData as { region, percentage }}
        <tr class="border-b">
          <td class="py-2">{region}</td>
          <td class="py-2 text-center">{percentage}%</td>
        </tr>
      {/each}
    </Table>
  </div>
{/if}
