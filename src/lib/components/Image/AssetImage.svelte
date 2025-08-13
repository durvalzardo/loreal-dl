<script lang="ts">
  import { assetURL } from '$lib/services/assets';
  import { twMerge } from 'tailwind-merge';

  type Props = {
    alt: string;
    id: string;
    size: 'lg' | 'max';
    onLoad?: () => void;
    imageClass?: string;
  };

  let { alt, id, size = 'lg', imageClass = '', onLoad, ...rest }: Props = $props();

  const imageUrl = assetURL(id);
</script>

<picture {...rest}>
  {#if id}
    <source srcset="{imageUrl}/{id}.avif?key=av-{size}" type="image/avif" />
    <source srcset="{imageUrl}/{id}.webp?key=wp-{size}" type="image/webp" />
    <img
      src="{imageUrl}?key={size}"
      {alt}
      loading="lazy"
      class={twMerge(imageClass)}
      onload={onLoad}
    />
  {/if}
</picture>
