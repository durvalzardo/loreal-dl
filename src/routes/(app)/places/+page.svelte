<script lang="ts">
  import Breadcrumb from '$lib/components/Breadcrumb/Breadcrumb.svelte';
  import Divider from '$lib/components/Divider/Divider.svelte';
  import Input from '$lib/components/Form/Input/Input.svelte';
  import Table from '$lib/components/Table/Table.svelte';
  import { tick } from 'svelte';
  import SearchForInput from '$lib/icons/SearchForInput.svelte';
  import { searchCompany } from '$lib/services/places';
  import type { Company } from '$lib/types/types';
  import { mix } from '$lib/stores/product.svelte';

  let cnpj = $state('');
  let timeout = 0;
  let results = $state([] as Company[]);

  const formatCnpj = (value: string) => {
    const mask = '##.###.###/####-##';
    const unmasked = value.replace(/[^0-9]+/g, '') ?? '';
    let formatted = '';

    for (let i = 0, k = 0; i < mask.length; i++) {
      if (mask[i] !== '#') {
        formatted += mask[i];
      } else {
        if (k >= unmasked.length) {
          break;
        }
        formatted += unmasked[k++];
      }
    }

    return formatted;
  };

  const handleSearch = () => {
    if (timeout) {
      clearTimeout(timeout);
    }
    if (cnpj.length > 2) {
      timeout = setTimeout(async () => {
        results = await searchCompany(cnpj.replace(/[^0-9]+/g, ''));
      }, 300);
    }
  };

  const handleKeyDown = (e) => {
    const { key, keyCode } = e;
    if (keyCode < 48 || keyCode > 57) {
      if (['Backspace', 'Delete'].includes(key)) {
        handleSearch();
      }
      return;
    }
    e.preventDefault();

    tick().then(() => {
      const unmasked = `${cnpj}${key}`.replace(/[^0-9]+/g, '') ?? '';
      handleSearch();
      cnpj = formatCnpj(unmasked);
    });
  };

  const { sizes, verticals } = mix;
  const sizesMap = new Map(sizes.map((s) => [s.id, s]));
  const verticalsMap = new Map(verticals.map((v) => [v.id, v]));
</script>

<svelte:head>
  <title>Pesquisar ambientes</title>
  <meta name="description" content="Pesquisar ambientes" />
</svelte:head>

<Breadcrumb href="/places">
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Guia de execução / Pesquisar ambientes
</Breadcrumb>
<h2 class="text-size-22 sm:text-h2-desktop py-6 text-center">Pesquisar ambientes</h2>
<Divider></Divider>
<div
  class="bg-sand-muted flex flex-col gap-2 px-10 py-6 text-center sm:flex-row sm:items-center sm:justify-center sm:py-8"
>
  <div class="relative flex w-full flex-row items-center">
    <Input
      placeholder="CNPJ"
      oninput={handleKeyDown}
      bind:value={cnpj}
      class="placeholder:font-essentielle font-essentielle-bold w-full rounded-full border-0 px-4 tracking-tight"
    />
    <SearchForInput class="absolute right-4" stroke="black" />
  </div>
</div>
<Divider></Divider>

<div
  class="relative w-full p-4 sm:max-w-6xl sm:p-0 md:grid md:grid-cols-2 md:justify-between md:gap-4 md:self-center"
>
  {#if results.length}
    <Table headers={['Nome', 'Ambiente', 'Tamanho']}>
      {#each results as result (result.cnpj)}
        <tr class="text-gray-deep border-sand-muted font-essentielle-light border-b text-sm">
          <td class="py-2">{result.name}</td>
          <td class="p-2">{verticalsMap.get(result.vertical)?.name}</td>
          <td class="py-2">{sizesMap.get(result.size)?.size}</td>
        </tr>
      {/each}
    </Table>
  {/if}
</div>
