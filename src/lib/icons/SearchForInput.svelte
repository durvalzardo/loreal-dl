<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';

  type SVG = SvelteHTMLElements['svg'] & {};
  let { stroke, ...restProps }: SVG = $props();
</script>

<svg
  width="22"
  height="22"
  viewBox="0 0 22 22"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  {...restProps}
>
  <path
    d="M14.7886 14.7886L21 21M17.1538 9.07692C17.1538 13.5377 13.5377 17.1538 9.07692 17.1538C4.61616 17.1538 1 13.5377 1 9.07692C1 4.61616 4.61616 1 9.07692 1C13.5377 1 17.1538 4.61616 17.1538 9.07692Z"
    {stroke}
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
