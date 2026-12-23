<!-- "How I build with AI": workflow, how each change is checked, and one real before-and-after. -->
<script setup lang="ts">
import { AI_EXAMPLE, AI_REVIEW, AI_TOOLS, AI_WORKFLOW } from "#shared/data/ai";

const EXAMPLE_ROWS = [
  { key: "problem", label: "Problem" },
  { key: "produced", label: "What the AI produced" },
  { key: "fixed", label: "What I fixed" },
  { key: "result", label: "Result" },
] as const;

const showExample = SHOW_TODOS || EXAMPLE_ROWS.every((r) => !isTodo(AI_EXAMPLE[r.key]));
</script>

<template>
  <section class="wrap section" aria-labelledby="ai-heading">
    <div class="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <p class="t-small text-quiet">How I build with AI</p>
        <h2 id="ai-heading" class="t-display mt-3 max-w-[13ch]">
          AI drafts it. I check <span class="t-italic">every line.</span>
        </h2>
        <p class="t-body mt-5 max-w-[42ch]">{{ AI_WORKFLOW }}</p>

        <p class="t-small mt-6 text-quiet">Tools I use</p>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <AppTag v-for="t in AI_TOOLS" :key="t" :label="t" />
        </div>
      </div>

      <div>
        <h3 class="t-small text-quiet">How I review it</h3>
        <ol class="mt-3">
          <li
            v-for="(step, i) in AI_REVIEW"
            :key="step.title"
            class="grid grid-cols-[32px_1fr] gap-3 border-t border-line py-4 lg:grid-cols-[48px_1fr]"
          >
            <span class="t-small pt-1 text-quiet">{{ String(i + 1).padStart(2, "0") }}</span>
            <div>
              <p class="t-title">{{ step.title }}</p>
              <p class="t-body mt-1 max-w-[46ch] text-quiet">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <article v-if="showExample" class="mt-10 rounded-[20px] bg-paper p-5 md:p-7 lg:mt-14 lg:p-10">
      <p class="t-small text-quiet">
        Before &amp; after ·
        <a :href="AI_EXAMPLE.href" target="_blank" rel="noopener noreferrer" class="underline-offset-4 hover:underline">{{ AI_EXAMPLE.project }}</a>
      </p>
      <dl class="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div v-for="(r, i) in EXAMPLE_ROWS" :key="r.key" class="border-t border-line pt-4">
          <dt class="t-small text-quiet">{{ String(i + 1).padStart(2, "0") }} · {{ r.label }}</dt>
          <dd class="t-body mt-2">{{ AI_EXAMPLE[r.key] }}</dd>
        </div>
      </dl>
    </article>
  </section>
</template>
