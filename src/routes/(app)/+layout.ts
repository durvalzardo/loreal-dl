import type { LayoutLoad } from './$types';
import { getBrands } from '$lib/services/brands';
import { getPlaces } from '$lib/services/places';
import { setFetch } from '$lib/services/api';
import { setBrands } from '$lib/stores/brands.svelte';
import { drawer } from '$lib/stores/Drawer/state.svelte';
import { goto } from '$app/navigation';
import type {
  Brand,
  Place,
  Planogram,
  Size,
  ContentPost,
  ContentCategory,
  Banner,
  ProductMix,
  ProductFamily,
  Channel,
  Vertical,
  Faq,
  PLV,
  Notification
} from '$lib/types/types';
import { setNotification } from '$lib/stores/notifications.svelte';
import { setPlaces } from '$lib/stores/places.svelte';
import { getPlanograms } from '$lib/services/planograms';
import { setPlanograms } from '$lib/stores/planograms.svelte';
import { getContentPosts, getContentCategories } from '$lib/services/content';
import { setContentPosts } from '$lib/stores/content.svelte';
import { setContentCategories } from '$lib/stores/content_categories.svelte';
import { getBanners } from '$lib/services/banners';
import { setBanners } from '$lib/stores/banners.svelte';
import {
  getProductChannels,
  getProductFamilies,
  getProductMix,
  getProductSizes,
  getProductVerticals
} from '$lib/services/product';
import {
  setProductChannels,
  setProductFamilies,
  setProductMix,
  setProductSizes,
  setProductVerticals
} from '$lib/stores/product.svelte';
import { setFaqs } from '$lib/stores/faq.svelte';
import { getFaq } from '$lib/services/faq';
import { getPLV } from '$lib/services/plv';
import { setPLV } from '$lib/stores/plv.svelte';
import { getNotifications } from '$lib/services/notifications';

export const load: LayoutLoad = async ({ fetch }) => {
  setFetch(fetch);

  let brands: Brand[] = [];
  let channels: Channel[] = [];
  let families: ProductFamily[] = [];
  let faq: Faq[] = [];
  let places: Place[] = [];
  let planograms: Planogram[] = [];
  let productSizes: Size[] = [];
  let contentPosts: ContentPost[] = [];
  let contentCategories: ContentCategory[] = [];
  let productMix: ProductMix[] = [];
  let banners: Banner[] = [];
  let verticals: Vertical[] = [];
  let notifications: Notification[] = [];
  let plv: PLV[] = [];
  const prefetchImages: Set<string> = new Set();

  await Promise.all([
    getBrands(),
    getFaq(),
    getPlaces(),
    getPlanograms(),
    getProductSizes(),
    getContentPosts(),
    getContentCategories(),
    getProductChannels(),
    getProductFamilies(),
    getProductMix(),
    getProductVerticals(),
    getBanners(),
    getPLV(),
    getNotifications()
  ]).then(
    ([
      brandsData,
      faqData,
      placesData,
      planogramsData,
      productSizesData,
      contentPostsData,
      categoriesData,
      channelsData,
      productFamiliesData,
      productMixData,
      verticalsData,
      bannersData,
      plvData,
      notificationsData
    ]) => {
      brands = brandsData;
      faq = faqData;
      places = placesData;
      planograms = planogramsData;
      productSizes = productSizesData;
      contentPosts = contentPostsData;
      contentCategories = categoriesData;
      channels = channelsData;
      families = productFamiliesData;
      productMix = productMixData;
      verticals = verticalsData;
      banners = bannersData;
      plv = plvData;
      notifications = notificationsData;

      setBrands(brands);
      setFaqs(faq);
      setPlaces(places);
      setPlanograms(planograms);
      setProductSizes(productSizes);
      setContentPosts(contentPosts);
      setContentCategories(contentCategories);
      setProductChannels(channels);
      setProductFamilies(families);
      setProductMix(productMix);
      setProductVerticals(verticals);
      setBanners(banners);
      setPLV(plv);
      setNotification(notifications?.[0]);

      if (!brands?.length) {
        goto('/login');
        return;
      }

      const categories = brands.reduce((acc, brand) => {
        const category = brand.category;
        if (!acc[category.name]) {
          acc[category.name] = { id: category.id, name: category.name, children: [] };
        }
        acc[category.name].children.push({ ...brand, url: `/brands/${brand.slug}` });
        return acc;
      }, {});

      const placesMenuIndex = drawer.menu.findIndex(({ name }) => name === 'Móveis');
      if (placesMenuIndex !== -1) {
        const placesMenuChildren = places.reduce((acc, place) => {
          const { product_place } = place;
          if (!acc[product_place.name]) {
            acc[product_place.name] = {
              id: product_place.id,
              name: product_place.name,
              url: `/furniture/${product_place.id}`,
              children: []
            };
          }
          return acc;
        }, {});

        drawer.menu[placesMenuIndex].children = Object.values(placesMenuChildren);
      }

      const categories_menu = drawer.menu.find(({ name }) => name === 'Categorias');
      if (categories_menu) {
        categories_menu.children = Object.values(categories);
      }

      const verticals_menu = drawer.menu.find(({ name }) => name === 'Ambientes');
      if (verticals_menu) {
        const brand_plg_verticals = planograms.reduce((acc, cur) => {
          const brand_id = String(cur.brand.id);
          if (!acc.hasOwnProperty(cur.brand.id)) {
            acc[brand_id] = new Set();
          }
          acc[brand_id].add(cur.vertical.id);
          return acc;
        }, {});

        const brand_mix_verticals = productMix.reduce((acc, { brand, vertical }) => {
          if (!acc[vertical]) {
            acc[vertical] = new Set([brand]);
          } else {
            acc[vertical].add(brand);
          }
          return acc;
        }, {});

        verticals_menu.children = verticals.map(({ id, name }) => ({
          id,
          name,
          url: '',
          children: [...brand_mix_verticals[id]]
            .map((b) => {
              const brand = brands.find((brand) => brand.id === b);
              return {
                id: b,
                name: brand?.name,
                url: brand_plg_verticals[`${brand.id}`]?.has(id)
                  ? `/brands/${brand?.slug}/planograms?vertical=${id}`
                  : `/brands/${brand?.slug}/mix?vertical=${id}`,
                children: [],
                hasChildren: false
              };
            })
            .sort((a, b) => a.name.localeCompare(b.name))
        }));
      }

      // Build a list of image URLs to prefetch
      try {
        //  Logos
        brands.forEach(
          ({ logo: img }) => img && prefetchImages.add(`${img}/${img}.avif?key=av-sm`)
        );
        // Arrivals
        brands.forEach(({ arrivals }) =>
          arrivals.forEach(
            ({ directus_files_id: img }) => img && prefetchImages.add(`${img}?key=lg`)
          )
        );
        // Golden Rules
        brands.forEach(({ golden_rules }) =>
          golden_rules.forEach(
            ({ directus_files_id: img }) => img && prefetchImages.add(`${img}?key=lg`)
          )
        );
        // Pillars
        brands.forEach(({ pillars }) =>
          pillars?.forEach(
            ({ directus_files_id: img }) => img && prefetchImages.add(`${img}?key=lg`)
          )
        );

        // Places
        places.forEach(
          ({ image: img }) => img && prefetchImages.add(`${img}/${img}.avif?key=av-lg`)
        );
        // Planograms Images
        planograms.forEach(({ images }) =>
          images?.forEach(
            ({ directus_files_id: img }) =>
              img && prefetchImages.add(`${img}/${img}.avif?key=av-lg`)
          )
        );
        // Planograms
        planograms.forEach(({ planograms }) =>
          planograms?.forEach(
            ({ directus_files_id: img }) =>
              img && prefetchImages.add(`${img}/${img}.avif?key=av-lg`)
          )
        );
        // Product Families
        families.forEach(
          ({ image: img }) => img && prefetchImages.add(`${img}/${img}.avif?key=av-lg`)
        );
        // Content
        contentPosts.forEach(
          ({ hero: img }) => img && prefetchImages.add(`${img}/${img}.avif?key=av-lg`)
        );
        contentPosts.forEach(({ files }) =>
          files.forEach(
            ({ directus_files_id: img }) =>
              img && prefetchImages.add(`${img}/${img}.avif?key=av-lg`)
          )
        );

        /*
        // Places (zoom)
        places.forEach(({ image: img }) => prefetchImages.add(`${img}/${img}.avif?key=av-max`));
        // Planograms Images (zoom)
        planograms.forEach(({ images }) => images.forEach(({ directus_files_id: img }) => prefetchImages.add(`${img}/${img}.avif?key=av-max`)));
        // Planograms (zoom)
        planograms.forEach(({ planograms }) => planograms.forEach(({ directus_files_id: img }) => prefetchImages.add(`${img}/${img}.avif?key=av-max`)));
        */
      } catch (e) {
        console.error(e);
      }
    }
  );

  return {
    brands,
    prefetchImages
  };
};

export const ssr = false;
