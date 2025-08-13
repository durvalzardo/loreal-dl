<script lang="ts">
  import AssetImage from '$lib/components/Image/AssetImage.svelte';
  import Button from '$lib/components/Button/Button.svelte';
  import Card from '$lib/components/Card/Card.svelte';
  import Carousel from '$lib/components/Carousel/Carousel.svelte';
  import Select from '$lib/components/Form/Select/Select.svelte';
  import { fade } from 'svelte/transition';
  import { goto } from '$app/navigation';

  import { banners } from '$lib/stores/banners.svelte.js';
  import { getLastPost } from '$lib/stores/content.svelte.js';
  import { search } from '$lib/stores/search.svelte.js';

  const { data } = $props();
  const { brands } = data;

  let header = banners.data.find((banner) => banner.position === 'header');
  let carrousel = banners.data.filter((banner) => banner.position === 'carrousel');

  const post = getLastPost();
</script>

<svelte:head>
  <title>Página Inicial</title>
  <meta name="description" content="Página Inicial" />
  <link rel="manifest" href="/manifest.json" />
</svelte:head>

<div>
  <section class="relative w-full bg-gray-800 bg-cover bg-no-repeat">
    {#if header}
      <AssetImage id={header.image} alt={header.name} imageClass="object-cover w-full md:h-[580px]"
      ></AssetImage>
      {#if !search.status}
        <div
          transition:fade
          class="absolute bottom-6 flex max-w-80 flex-col gap-y-3 px-6 text-lg sm:flex sm:max-w-full sm:items-center sm:justify-center"
        >
          <div class="flex max-w-6xl flex-col sm:mb-10">
            <div>
              <h2
                class="font-royale text-size-22 sm:text-h2-desktop leading-8 text-white sm:leading-14"
              >
                {header.name}
              </h2>
            </div>
            <Button
              href={header.link}
              title={header.description}
              name="see_more"
              class="my-2 max-w-48 text-sm sm:py-3 sm:text-[18px]"
              >{header.button ?? 'Veja mais'}</Button
            >
          </div>
        </div>
      {/if}
    {/if}
  </section>

  <section
    class="bg-sand-section flex h-56 w-full flex-col items-center justify-center bg-cover bg-no-repeat sm:h-80"
  >
    <div class="flex w-full flex-col items-center justify-center gap-y-6 px-10">
      <h2
        class="font-royale sm:text-h2-desktop max-w-44 text-center text-4xl sm:max-w-full sm:text-start"
      >
        <a href="/guide" data-sveltekit-preload-data="tap"> Guia de execução</a>
      </h2>
      <Select
        id="label"
        name="label"
        class="font-essentielle text-base sm:max-w-96 sm:px-6 sm:py-4"
        type="normal"
        placeholder="Selecione a Marca"
        items={brands}
        onChange={(item) => {
          goto(`/brands/${item.slug}`);
        }}
      ></Select>
    </div>
  </section>

  <section class="bg-white px-6 py-8 sm:mx-auto sm:max-w-5xl">
    <Carousel
      items={carrousel}
      transition={(node) => fade(node, { duration: 1000 })}
      duration={4000}
    ></Carousel>
  </section>
  <section class="gradient flex flex-col items-center gap-y-5 px-6 py-8 sm:gap-y-0">
    <h2
      class="text-size-28 font-royale text-gray-dark sm:text-h2-desktop max-w-44 text-center sm:max-w-full sm:pb-5"
    >
      Pílulas de Conteúdo
    </h2>
    <Card
      class="border-brown/20 relative h-max overflow-hidden border bg-transparent shadow-none sm:max-w-md"
    >
      {#snippet header()}
        {#if post?.hero}
          <div class="h-52 w-full overflow-clip">
            <AssetImage id={post.hero} alt={post.title} imageClass="w-full object-cover" />
          </div>
        {/if}
      {/snippet}
      {#snippet content()}
        <div class="text-gray-dark flex flex-col gap-y-3 border-t p-4 sm:p-6 sm:pt-3">
          <div class="flex flex-col gap-y-3">
            <h3 class="text-size-22">
              {post?.title}
            </h3>
            <p class="line-clamp-3 text-sm leading-5">
              {@html post?.content?.replace(/<[^>]+>/g, '')}
            </p>
          </div>
          <a href="/pills/{post.slug}" class="text-olive-deep flex items-center gap-x-2 text-sm"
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
    <a href="/pills">
      <Button
        title="Ver mais pilulas"
        name="see_more"
        class="w-32 self-center sm:mt-8 sm:w-max sm:px-6 sm:py-3 sm:text-[18px]"
        >Ver mais pílulas</Button
      ></a
    >
  </section>
</div>
