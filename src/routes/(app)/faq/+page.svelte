<script lang="ts">
  import Accordion from '$lib/components/Accordion/Accordion.svelte';
  import { getFaq } from '$lib/stores/faq.svelte';

  const faq = getFaq();
</script>

<svelte:head>
  <title>Perguntas e Respostas</title>
  <meta name="description" content="Perguntas e respostas" />
</svelte:head>

<h1
  class="text-size-28 font-royale sm:text-h1-desktop max-w-44 self-center justify-self-center pt-8 pb-6 text-center leading-8 font-normal break-words sm:max-w-full sm:py-10 sm:pt-20"
>
  Perguntas Frequentes
</h1>

<div class="font-royale flex flex-col sm:max-w-6xl md:w-full md:self-center md:justify-self-center">
  {#each faq as qa}
    <Accordion
      title={qa.question}
      chevron="down"
      border
      class="px-6 pt-4 pb-2 text-left text-xl sm:py-6 sm:text-2xl md:px-0"
    >
      {#snippet header()}
        {qa.question}
      {/snippet}
      {#snippet content()}
        <p class="text-gray-dark/60 font-essentielle px-6 pb-4 text-justify text-sm md:px-0">
          {@html qa.answer}
        </p>
      {/snippet}
    </Accordion>
  {/each}
</div>
