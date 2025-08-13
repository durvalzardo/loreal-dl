<script lang="ts">
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Button from '$lib/components/Button/Button.svelte';
  import Card from '$lib/components/Card/Card.svelte';
  import ZoomIn from '$lib/icons/ZoomIn.svelte';
  import type { Place } from '$lib/types/types';

  type Props = {
    item: Place;
    onSelect?: () => void;
  };

  let { item, onSelect }: Props = $props();
</script>

<Card id={String(item.id)} class="bg-sand-muted border-sand-muted h-max overflow-hidden border">
  {#snippet header()}
    <button class="group relative w-full rounded-br-2xl rounded-bl-2xl bg-white" onclick={onSelect}>
      <AssetImage
        id={item.image}
        alt={item.title}
        imageClass="h-48 sm:h-80 w-96 sm:w-full object-cover object-center"
      />
      <Button
        title="Zoom In"
        name="zoomin"
        variant="secondary"
        class="absolute right-3 bottom-3 flex items-center justify-center rounded-full p-0"
      >
        <ZoomIn></ZoomIn>
      </Button>
    </button>
  {/snippet}
  {#snippet content()}
    <div class="text-gray-dark font-essentielle flex flex-col items-start gap-y-3 p-5">
      <h3 class="font-essentielle-bold text-xl">{item.title}</h3>
      {#if item.description?.length}
        <span>{@html item.description}</span>
      {/if}
    </div>
  {/snippet}
</Card>
