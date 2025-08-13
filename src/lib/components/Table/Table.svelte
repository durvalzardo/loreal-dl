<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Table = SvelteHTMLElements['table'] & {
    headers?: any[];
  };

  let { children, headers = [], ...props }: Table = $props();

  const { table } = style();
</script>

<table {...props} class={twMerge(table(), props.class?.toString())}>
  <thead class="border-sand-muted font-essentielle-bold border-b">
    <tr class="text-left">
      {#each headers as header}
        <th class={header == 'Porcentagem' ? 'py-1 text-center' : 'py-1'}>{header}</th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {@render children?.()}
  </tbody>
</table>
