<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';
  import { twMerge } from 'tailwind-merge';
  import { style } from './style';

  type Breadcrumb = SvelteHTMLElements['a'] & {};

  let { children, href, ...props }: Breadcrumb = $props();

  const {} = style();
</script>

<a {...props} {href} class={twMerge(style(), props.class?.toString())}>
  <div class="flex items-center gap-x-3 sm:mx-auto sm:w-full sm:max-w-6xl sm:px-6">
    {@render children?.()}
  </div>
</a>
