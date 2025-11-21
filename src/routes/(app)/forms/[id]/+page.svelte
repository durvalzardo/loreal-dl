<script lang="ts">
  import { page } from '$app/state';
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import { getForms } from '$lib/services/forms';
  import type { Form } from '$lib/types/types';
  import { error } from '@sveltejs/kit';
  import { onMount } from 'svelte';

  let url: string | undefined = $state('');

  onMount(async () => {
    url = await getForms().then(
      (forms: Form[]) => forms.find(({ id }) => id === page.params.id)?.link
    );

    if (!url) {
      error(404, 'Formulário não encontrado');
    }
  });
</script>

<Breadcrumb href="/forms">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar
</Breadcrumb>

<iframe title="Formulário" src={url} width="100%" height="500px" frameborder="0">
  Carregando...
</iframe>
