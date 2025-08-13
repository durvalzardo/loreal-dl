<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte';
  import Card from '$lib/components/Card/Card.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import ZoomIn from '$lib/icons/ZoomIn.svelte';
  import type { PLV } from '$lib/types/types';

  type Props = {
    item: PLV;
    onSelect: (id: number) => void;
  };

  let { item, onSelect = () => {} }: Props = $props();
</script>

<Card
  id={String(item.id)}
  class="bg-sand-muted border-sand-muted h-max overflow-hidden border shadow-none"
>
  {#snippet header()}
    <button
      class="group relative w-full rounded-br-2xl rounded-bl-2xl bg-white"
      onclick={() => onSelect(item.id)}
    >
      <AssetImage
        id={item.image}
        alt={item.title}
        imageClass="h-48 w-96 sm:w-full object-cover object-center"
      ></AssetImage>
      <Button
        title="Zoom Out"
        name="zoomout"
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
      <div class="text-sm">
        {@html item.description}
      </div>
    </div>
  {/snippet}
</Card>
