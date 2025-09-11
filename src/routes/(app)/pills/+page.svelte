<script lang="ts">
  import { content } from '$lib/stores/content.svelte';
  import { twMerge } from 'tailwind-merge';
  import Pill from './components/pill.svelte';

  const state = $state({
    items: content.data
      .filter((item) => ![2, 3, 9, 10].includes(item.category))
      .sort((a, b) => {
        const dateA = new Date(a.date_created);
        const dateB = new Date(b.date_created);

        return dateB.getTime() - dateA.getTime();
      }),
    currentPage: 1,
    itemsPerPage: 5,

    sliceItems: () => {
      const start = (state.currentPage - 1) * state.itemsPerPage;
      const end = start + state.itemsPerPage;

      return state.items.slice(start, end);
    },

    getTotalPages: () => {
      return Math.ceil(state.items.length / state.itemsPerPage);
    },

    selectPage: (event: MouseEvent, index: number) => {
      state.currentPage = index;
      const element = event.target as HTMLButtonElement;
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },

    nextPage: () => {
      if (state.currentPage < state.getTotalPages()) {
        state.currentPage++;
        const element = document.getElementById(String(state.currentPage));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    },

    prevPage: () => {
      if (state.currentPage > 1) {
        state.currentPage--;
        const element = document.getElementById(String(state.currentPage));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  });
</script>

<svelte:head>
  <title>Pílulas de Conteúdo</title>
  <meta name="description" content="Pílulas de Conteúdo" />
</svelte:head>

<div class="gradient flex flex-col">
  <h1
    class="text-size-28 font-royale sm:text-h1-desktop w-44 self-center justify-self-center pt-8 pb-6 text-center sm:flex sm:w-full sm:items-center sm:justify-center sm:pt-20"
  >
    Pílulas de Conteúdo
  </h1>
  <!-- <div class="flex flex-col items-center justify-center p-4 pt-0 sm:hidden">
    <div class="h-44 w-full rounded-2xl bg-white md:w-96"></div>
  </div>
  <div class="hidden flex-col items-center justify-center p-4 sm:flex sm:pb-8">
    <Card
      class="border-sand-muted relative min-w-64 cursor-pointer overflow-hidden border bg-transparent shadow-none sm:w-[450px]"
      onclick={() => goto(`/pills/1`)}
    >
      <Badge class="text-xxs absolute top-3 left-3 sm:text-xs">INOVAÇÃO EM PDV</Badge>
      {#snippet header()}
        <div class="h-52 w-full"></div>
      {/snippet}
      {#snippet content()}
        <div class="text-gray-deep flex flex-col gap-y-3 border-t p-4 sm:p-6">
          <h3 class="text-size-22 sm:text-h3-desktop">Título da Pílula</h3>
          <p class="text-gray-muted text-sm leading-5 sm:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
          <a href="/pills/1" class="text-gray-deep flex items-center gap-x-2 text-sm sm:text-lg"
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
  </div> -->

  <!-- <h2
    class="font-essentielle-light text-gray-dark sm:text-h3-desktop w-full self-center justify-self-center text-center text-sm"
  >
    Categorias
  </h2>

  <div class="no-scrollbar flex w-full items-center gap-x-2 overflow-x-auto p-4 sm:justify-center">
    {#each categories as category}
      <Card size="sm" class="max-h-44 border shadow-none"></Card>
    {/each}
  </div> -->
  <h2
    class="font-essentielle-light text-gray-dark sm:text-h3-desktop hidden w-full self-center justify-self-center text-center text-sm sm:block sm:py-6"
  >
    Ver tudo
  </h2>
  <div class="flex flex-col gap-y-4 p-4">
    <div
      class="flex flex-col items-center gap-y-4 md:grid md:w-full md:max-w-max md:gap-4 md:self-center md:justify-self-center lg:grid-cols-2"
    >
      {#each state.sliceItems() as pill}
        <Pill {pill}></Pill>
      {/each}
    </div>

    {#if state.getTotalPages() > 1}
      <div class="flex items-center justify-center gap-x-3 pt-4 pb-8">
        <button
          title="Página Anterior"
          name="previous"
          aria-label="Previous Page"
          onclick={state.prevPage}
        >
          <svg
            width="10"
            height="18"
            viewBox="0 0 10 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 17L1 9L9 1"
              stroke="#473E18"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <div
          class="no-scrollbar flex max-w-44 items-center gap-x-2 overflow-x-scroll text-sm sm:max-w-full"
        >
          {#each Array.from({ length: state.getTotalPages() }, (_, index) => index + 1) as index}
            <button
              id={String(index)}
              title="Página {index}"
              name={String(index)}
              onclick={(event) => state.selectPage(event, index)}
              class={twMerge(
                'flex h-9 w-9 items-center justify-center rounded-full p-4 duration-200',
                index !== state.currentPage
                  ? 'bg-transparent'
                  : 'bg-sand-muted font-essentielle-bold'
              )}
            >
              {index}
            </button>
          {/each}
        </div>

        <button title="Página Seguinte" name="next" aria-label="Next Page" onclick={state.nextPage}>
          <svg
            width="10"
            height="18"
            viewBox="0 0 10 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 17L9 9L1 1"
              stroke="#473E18"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    {/if}
  </div>
</div>
