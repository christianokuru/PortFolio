<script setup lang="ts">
const empty = () => ({
  name: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
  company: "", // honeypot: hidden from people, bots fill it
});

const form = reactive(empty());
const errors = ref<Record<string, string>>({});
const status = ref<{ ok: boolean; text: string } | null>(null);
const sending = ref(false);
let startedAt = 0;

// The page is static, so the button only works once the app has loaded in the browser
const ready = ref(false);
onMounted(() => {
  startedAt = Date.now();
  ready.value = true;
});

async function submit() {
  if (sending.value) return;
  sending.value = true;
  status.value = null;
  errors.value = {};

  try {
    // Loaded on demand: visitors who never send a message don't download the validator
    const { contactSchema } = await import("#shared/schemas/contact");
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) errors.value[String(issue.path[0])] ??= issue.message;
      return;
    }
    await $fetch("/api/contact", {
      method: "POST",
      body: { ...parsed.data, company: form.company, elapsed: Date.now() - startedAt },
    });
    status.value = { ok: true, text: "Message sent. I’ll get back to you soon." };
    Object.assign(form, empty());
    startedAt = Date.now();
  } catch (error) {
    const limited = (error as { statusCode?: number }).statusCode === 429;
    status.value = {
      ok: false,
      text: limited
        ? "Too many messages. Please try again in a few minutes."
        : "Failed to send message. Please try again.",
    };
  } finally {
    sending.value = false;
  }
}

const FIELDS = [
  { key: "name", label: "First name", max: 60, autocomplete: "given-name", half: true },
  { key: "lastName", label: "Last name", max: 60, autocomplete: "family-name", half: true },
  { key: "email", label: "Email", max: 200, type: "email", autocomplete: "email" },
  { key: "phone", label: "Phone number", max: 25, type: "tel", autocomplete: "tel" },
] as const;

const field =
  "w-full rounded-[14px] bg-paper px-4 py-3 text-base text-ink placeholder:text-quiet outline-hidden transition focus:ring-1 focus:ring-ink md:text-[13px] lg:text-[15px]";
const errorText = "t-small mt-1.5 text-red-700 dark:text-red-400";
</script>

<template>
  <form class="relative grid grid-cols-2 content-start gap-3 lg:pt-8" novalidate @submit.prevent="submit">
    <div v-for="f in FIELDS" :key="f.key" :class="'half' in f ? '' : 'col-span-2'">
      <label class="sr-only" :for="f.key">{{ f.label }}</label>
      <input
        :id="f.key"
        v-model="form[f.key]"
        :name="f.key"
        :type="'type' in f ? f.type : 'text'"
        :placeholder="f.label"
        :maxlength="f.max"
        :autocomplete="f.autocomplete"
        :aria-invalid="!!errors[f.key]"
        :aria-describedby="errors[f.key] ? `${f.key}-error` : undefined"
        :class="field"
        required
      >
      <p v-if="errors[f.key]" :id="`${f.key}-error`" :class="errorText">{{ errors[f.key] }}</p>
    </div>

    <div class="absolute -left-[9999px]" aria-hidden="true">
      <label for="company">Company</label>
      <input id="company" v-model="form.company" name="company" tabindex="-1" autocomplete="off">
    </div>

    <div class="col-span-2">
      <label class="sr-only" for="message">Message</label>
      <textarea
        id="message"
        v-model="form.message"
        name="message"
        placeholder="Tell me about your project…"
        maxlength="5000"
        :aria-invalid="!!errors.message"
        :aria-describedby="errors.message ? 'message-error' : undefined"
        class="block h-44 resize-none lg:h-60"
        :class="field"
        required
      />
      <p v-if="errors.message" id="message-error" :class="errorText">{{ errors.message }}</p>
    </div>

    <div class="col-span-2 flex flex-wrap items-center gap-3 pt-2">
      <button type="submit" :disabled="!ready || sending" class="pill pill-dark pill-lg disabled:opacity-50">
        {{ sending ? "Sending…" : "Send message" }}
      </button>
      <p role="status" class="t-small" :class="status?.ok ? 'text-avail' : 'text-red-700 dark:text-red-400'">
        {{ status?.text }}
      </p>
    </div>
  </form>
</template>
