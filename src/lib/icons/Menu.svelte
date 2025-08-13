<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';

  type SVG = SvelteHTMLElements['svg'] & {};
  let { stroke }: SVG = $props();
</script>

<svg width="30" height="22" viewBox="0 0 30 22" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M1 1H29M1 11H29M1 21H29"
    {stroke}
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
