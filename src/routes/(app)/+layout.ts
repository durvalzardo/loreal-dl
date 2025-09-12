import type { LayoutLoad } from './$types';
import { getBrands } from '$lib/services/brands';
import { setFetch } from '$lib/services/api';
import { setBrands } from '$lib/stores/brands.svelte';
import { drawer } from '$lib/stores/Drawer/state.svelte';
import { goto } from '$app/navigation';
import type {
  Brand,
  Planogram,
  ContentPost,
  ContentCategory,
  Banner,
  Channel,
  Vertical,
  Faq,
  Notification
} from '$lib/types/types';
import { setNotification } from '$lib/stores/notifications.svelte';
import { getPlanograms } from '$lib/services/planograms';
import { setPlanograms } from '$lib/stores/planograms.svelte';
import { getContentPosts, getContentCategories } from '$lib/services/content';
import { setContentPosts } from '$lib/stores/content.svelte';
import { setContentCategories } from '$lib/stores/content_categories.svelte';
import { getBanners } from '$lib/services/banners';
import { setBanners } from '$lib/stores/banners.svelte';
import { getProductChannels, getProductVerticals } from '$lib/services/product';
import { setProductChannels, setProductVerticals } from '$lib/stores/product.svelte';
import { getMix, getMixCategories, getMixFamilies } from '$lib/services/mix';
import { setFaqs } from '$lib/stores/faq.svelte';
import { getFaq } from '$lib/services/faq';
import { getNotifications } from '$lib/services/notifications';

export const load: LayoutLoad = async ({ fetch }) => {
  setFetch(fetch);

  let brands: Brand[] = [];
  let channels: Channel[] = [];
  let faq: Faq[] = [];
  let planograms: Planogram[] = [];
  let contentPosts: ContentPost[] = [];
  let contentCategories: ContentCategory[] = [];
  let banners: Banner[] = [];
  let verticals: Vertical[] = [];
  let notifications: Notification[] = [];
  const prefetchImages: Set<string> = new Set();

  await Promise.all([
    getBrands(),
    getFaq(),
    getPlanograms(),
    getContentPosts(),
    getContentCategories(),
    getProductChannels(),
    getProductVerticals(),
    getBanners(),
    getNotifications()
  ]).then(
    async ([
      brandsData,
      faqData,
      planogramsData,
      contentPostsData,
      categoriesData,
      channelsData,
      verticalsData,
      bannersData,
      notificationsData
    ]) => {
      brands = brandsData;
      faq = faqData;
      planograms = planogramsData;
      contentPosts = contentPostsData;
      contentCategories = categoriesData;
      channels = channelsData;
      verticals = verticalsData;
      banners = bannersData;
      notifications = notificationsData;

      setBrands(brands);
      setFaqs(faq);
      setPlanograms(planograms);
      setContentPosts(contentPosts);
      setContentCategories(contentCategories);
      setProductChannels(channels);
      setProductVerticals(verticals);
      setBanners(banners);
      setNotification(notifications?.[0]);

      if (!brands?.length) {
        goto('/login');
        return;
      }

      await Promise.all([getMix(), getMixCategories(), getMixFamilies()]);

      const categories = brands.reduce((acc, brand) => {
        // const category = brand.category;
        // if (!acc[category.name]) {
        //   acc[category.name] = { id: category.id, name: category.name, children: [] };
        // }
        // acc[category.name].children.push({ ...brand, url: `/brands/${brand.slug}` });
        return acc;
      }, {});

      const categories_menu = drawer.menu.find(({ name }) => name === 'Categorias');
      if (categories_menu) {
        categories_menu.children = Object.values(categories);
      }

      drawer.menu[0].children = brands.map(({ id, slug, name }) => ({
        id,
        name,
        url: `/brands/${slug}`,
        children: [],
        hasChildren: false
      }));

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
          golden_rules?.forEach(
            ({ directus_files_id: img }) => img && prefetchImages.add(`${img}?key=lg`)
          )
        );
        // Pillars
        brands.forEach(({ pillars }) =>
          pillars?.forEach(
            ({ directus_files_id: img }) => img && prefetchImages.add(`${img}?key=lg`)
          )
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
