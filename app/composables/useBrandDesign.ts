import { cleanBrand, DEFAULT_DESIGN, designPath, parseDesign } from "#shared/utils/brand";
import { PERSON, SITE_URL } from "#shared/data/site";

const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];
const LOGO_MAX_BYTES = 10 * 1024 * 1024;
const LOGO_SIZE = 480; // longest side, in pixels

/** Shrinks a picture in the browser. The file never leaves the visitor's device. */
async function readLogo(file: File) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, LOGO_SIZE / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  canvas.getContext("2d")!.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas.toDataURL("image/png");
}

/** The visitor's design on /demo, kept in the page address so it can be shared or refreshed. */
export function useBrandDesign() {
  const typed = ref("");
  const color = ref(DEFAULT_DESIGN.color);
  const style = ref(DEFAULT_DESIGN.style);
  const logo = ref<string | null>(null);
  const logoError = ref("");
  /** Name from the link they opened, if someone made this design for them. */
  const invitedName = ref("");
  const origin = ref(SITE_URL);

  const design = computed(() => ({ name: cleanBrand(typed.value), color: color.value, style: style.value }));
  const path = computed(() => designPath(design.value));
  const link = computed(() => origin.value + path.value);
  const whatsappHref = computed(() => `${PERSON.whatsapp}?text=${encodeURIComponent(whatsappMessage(design.value, link.value))}`);

  // On a slow phone people can start typing before the app loads: keep what they typed
  const typedEarly =
    import.meta.client && useNuxtApp().isHydrating
      ? (document.querySelector<HTMLInputElement>("#brand-name")?.value ?? "")
      : "";

  onMounted(() => {
    typed.value = typedEarly || typed.value;
    origin.value = window.location.origin;
  });

  // Open the design in the link, once. The page is static, so on a first visit Nuxt only
  // fills in the query after the page has started.
  const route = useRoute();
  const stopWaiting = watch(
    () => route.query,
    (query) => {
      if (!Object.keys(query).length) return;
      const shared = parseDesign(new URL(route.fullPath, SITE_URL).searchParams);
      typed.value ||= shared.name;
      color.value = shared.color;
      style.value = shared.style;
      invitedName.value = shared.name;
      nextTick(() => stopWaiting());
    },
    { immediate: true },
  );

  // Browsers limit how often the address may change, so wait for a pause in typing
  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(path, (to) => {
    clearTimeout(timer);
    timer = setTimeout(() => window.history.replaceState(window.history.state, "", to), 400);
  });
  onBeforeUnmount(() => clearTimeout(timer));

  async function setLogo(file: File | undefined) {
    logoError.value = "";
    if (!file) return;
    if (!LOGO_TYPES.includes(file.type)) {
      logoError.value = "Please choose a PNG, JPG or WebP picture.";
      return;
    }
    if (file.size > LOGO_MAX_BYTES) {
      logoError.value = "That picture is over 10 MB. Please choose a smaller one.";
      return;
    }
    try {
      logo.value = await readLogo(file);
    } catch {
      logoError.value = "That picture couldn’t be opened. Please try another.";
    }
  }

  /** Tells me who is interested. Runs beside WhatsApp, so a failure never gets in the way. */
  function notifyInterest() {
    if (!design.value.name) return;
    $fetch("/api/demo-requests", { method: "POST", body: design.value, keepalive: true }).catch(() => {});
  }

  return { typed, color, style, logo, logoError, invitedName, design, link, whatsappHref, setLogo, notifyInterest };
}
