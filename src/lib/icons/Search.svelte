<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements';

  type SVG = SvelteHTMLElements['svg'] & {};
  let { stroke }: SVG = $props();
</script>

{#if stroke === 'white'}
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_d_1_2)">
      <path
        d="M30.1643 29.2143L35.475 34.525M32.1865 24.3308C32.1865 28.1447 29.0947 31.2365 25.2808 31.2365C21.4668 31.2365 18.375 28.1447 18.375 24.3308C18.375 20.5168 21.4668 17.425 25.2808 17.425C29.0947 17.425 32.1865 20.5168 32.1865 24.3308Z"
        {stroke}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <path
      d="M25.5 44C35.7173 44 44 35.7173 44 25.5C44 15.2827 35.7173 7 25.5 7C15.2827 7 7 15.2827 7 25.5C7 35.7173 15.2827 44 25.5 44Z"
      {stroke}
    />
    <defs>
      <filter
        id="filter0_d_1_2"
        x="0.375"
        y="0.424999"
        width="51.1"
        height="51.1"
        filterUnits="userSpaceOnUse"
        color-interpolation-filters="sRGB"
      >
        <feFlood flood-opacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx="-1" />
        <feGaussianBlur stdDeviation="6" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.898039 0 0 0 0 0.87451 0 0 0 0 0.847059 0 0 0 0.5 0"
        />
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_2" />
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_2" result="shape" />
      </filter>
    </defs>
  </svg>
{:else}
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_d_1_2)">
      <path
        d="M30.1643 29.2143L35.475 34.525M32.1865 24.3308C32.1865 28.1447 29.0947 31.2365 25.2808 31.2365C21.4668 31.2365 18.375 28.1447 18.375 24.3308C18.375 20.5168 21.4668 17.425 25.2808 17.425C29.0947 17.425 32.1865 20.5168 32.1865 24.3308Z"
        stroke="#3A3A3A"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <path
      d="M25.5 44C35.7173 44 44 35.7173 44 25.5C44 15.2827 35.7173 7 25.5 7C15.2827 7 7 15.2827 7 25.5C7 35.7173 15.2827 44 25.5 44Z"
      stroke="#3A3A3A"
    />
    <defs>
      <filter
        id="filter0_d_1_2"
        x="0.375"
        y="0.424999"
        width="51.1"
        height="51.1"
        filterUnits="userSpaceOnUse"
        color-interpolation-filters="sRGB"
      >
        <feFlood flood-opacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx="-1" />
        <feGaussianBlur stdDeviation="6" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.227451 0 0 0 0 0.227451 0 0 0 0 0.227451 0 0 0 0.5 0"
        />
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_2" />
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_2" result="shape" />
      </filter>
    </defs>
  </svg>
{/if}
