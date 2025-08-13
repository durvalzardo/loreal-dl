<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';

  type Chevron = SvelteHTMLElements['svg'];

  let { width = '11', height = '18', ...props }: Chevron = $props();
</script>

<svg
  {...props}
  {width}
  {height}
  viewBox={`0 0 11 18`}
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M1.5 17L9.5 9L1.5 1"
    stroke="#3D3D3D"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
