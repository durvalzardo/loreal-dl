<script lang="ts">
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Menu from '$lib/components/Menu/Menu.svelte';
  import { getForms } from '$lib/services/forms';
  import { onMount } from 'svelte';
  import type { Form, MenuItem } from '$lib/types/types';

  let menu: MenuItem[] = $state([]);

  onMount(async () => {
    menu = await getForms().then((forms: Form[]) =>
      forms.map(({ id, name, link }) => ({ id, name, url: `/forms/${id}`, children: [] }))
    );
  });
</script>

<svelte:head>
  <title>Manutenção</title>
  <meta name="description" content="Manutenção" />
</svelte:head>

<Breadcrumb href="/">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Voltar
</Breadcrumb>

<div class="gradient flex flex-1 flex-col">
  <div
    class="sm:gradient flex w-full flex-1 flex-col sm:max-w-[500px] sm:justify-center sm:self-center sm:py-20"
  >
    <Menu btnClass="text-left" items={menu} chevron_enabled={true}></Menu>
  </div>
</div>
