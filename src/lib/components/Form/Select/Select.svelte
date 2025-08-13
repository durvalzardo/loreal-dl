<script lang="ts">
  import { outsideClick } from '$lib/actions/outsideClick';
  import Dropdown from '$lib/components/Dropdown/Dropdown.svelte';
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Select = SvelteHTMLElements['select'] & {
    items: any[];
    size?: 'sm';
    type?: 'minimal' | 'normal';
    onChange?: (item: any) => void;
  };

  let {
    placeholder,
    items,
    size,
    value = $bindable(),
    onChange,
    type = 'minimal',
    ...props
  }: Select = $props();
  const { base } = style();

  let open = $state(false);
  let select: HTMLDivElement | null = $state(null);

  function handleClick(item: any) {
    value = item?.id || item;
    open = false;
    if (onChange) {
      onChange(item);
    }
  }
</script>

<select {...props} bind:value hidden></select>

<div
  title="Selecione"
  tabindex="0"
  role="listbox"
  class={twMerge(base({ open, size }), props.class?.toString())}
  onfocus={(event) => {
    event.stopPropagation();
    open = true;
  }}
  use:outsideClick={() => (open = false)}
>
  <div data-select="true" bind:this={select} class="flex items-center justify-between">
    {placeholder}
    <button
      title="Fechar"
      name="close"
      aria-label="Fechar"
      class={twMerge('transform cursor-pointer duration-200', open && 'rotate-180')}
      onclick={() => (open = !open)}
    >
      <svg width="16" height="7" viewBox="0 0 16 7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M15 0.5L8 6.5L1 0.5"
          stroke="#473E18"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </div>
  {#if select && open}
    <Dropdown class={twMerge(open && '')} element={select}>
      {#each items as item}
        <button
          class={twMerge('cursor-pointer text-start', type === 'normal' && 'text-base')}
          onclick={() => handleClick(item)}>{item.name}</button
        >
      {/each}
    </Dropdown>
  {/if}
</div>
