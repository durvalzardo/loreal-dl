<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import { getForms } from '$lib/services/forms';
  import type { Form } from '$lib/types/types';
  import { error } from '@sveltejs/kit';
  import { onMount } from 'svelte';

  let href: string | undefined = $state('');
  let height = $state('595px');

  const onResize = () => {
    const el = document.getElementById('formframe');
    if (el) {
      height = `${Math.floor(window.innerHeight - el.getBoundingClientRect().top)}px`;
    }
  };

  onMount(async () => {
    href = await getForms().then(
      (forms: Form[]) => forms.find(({ id }) => id === page.params.id)?.link
    );

    if (!href) {
      error(404, 'Formulário não encontrado');
    }

    onResize();
  });
</script>

<Breadcrumb href="/forms" class="relative">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar

  <div class="absolute right-6 flex gap-1 text-right">
    <a {href} class="underline" target="_blank">Abrir em nova janela</a>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="size-4">
      <path
        d="M6.22 8.72a.75.75 0 0 0 1.06 1.06l5.22-5.22v1.69a.75.75 0 0 0 1.5 0v-3.5a.75.75 0 0 0-.75-.75h-3.5a.75.75 0 0 0 0 1.5h1.69L6.22 8.72Z"
      />
      <path
        d="M3.5 6.75c0-.69.56-1.25 1.25-1.25H7A.75.75 0 0 0 7 4H4.75A2.75 2.75 0 0 0 2 6.75v4.5A2.75 2.75 0 0 0 4.75 14h4.5A2.75 2.75 0 0 0 12 11.25V9a.75.75 0 0 0-1.5 0v2.25c0 .69-.56 1.25-1.25 1.25h-4.5c-.69 0-1.25-.56-1.25-1.25v-4.5Z"
      />
    </svg>
  </div>
</Breadcrumb>

<iframe title="Formulário" src={href} width="100%" {height} frameborder="0" id="formframe">
  Carregando...
</iframe>
