<script lang="ts">
  import { goto } from '$app/navigation';
  import Card from '$lib/components/Card/Card.svelte';
  import AssetImage from '$lib/components/Image/AssetImage.svelte';

  let { pill } = $props();
</script>

<Card
  class="border-sand-muted relative h-max max-w-96 min-w-64 cursor-pointer overflow-hidden border bg-transparent shadow-none sm:h-full sm:w-[450px]"
  onclick={() => goto(`/pills/${pill.slug}`)}
>
  <!-- <Badge class="text-xxs absolute top-3 left-3 sm:text-xs"
  >INOVAÇÃO EM PDV - {pill.id}</Badge
> -->
  {#snippet header()}
    <div class="w-full">
      {#key pill.hero}
        <AssetImage
          id={pill.hero}
          alt={pill.title}
          imageClass="h-64 w-96 sm:w-full object-cover object-center"
        ></AssetImage>
      {/key}
    </div>
  {/snippet}
  {#snippet content()}
    <div class="text-gray-deep flex flex-col gap-y-3 border-t p-4 sm:p-6">
      <h3 class="text-size-22 sm:text-h3-desktop leading-6 sm:leading-10">{pill.title}</h3>

      <div class="line-clamp-3 text-sm">{@html pill.content?.replace(/<[^>]+>/g, '')}</div>

      <a
        href="/pills/{pill.slug}"
        class="text-gray-deep flex items-center gap-x-2 text-sm sm:text-lg"
        >Ver conteúdo <svg
          width="6"
          height="10"
          viewBox="0 0 6 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 1L5 5L1 9"
            stroke="#473E18"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </a>
    </div>
  {/snippet}
</Card>
