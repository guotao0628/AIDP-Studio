<script setup lang="ts">
import { computed, ref } from 'vue';
import type { BookPart, Locale, Localized } from '../data/book';

const props = defineProps<{ parts: BookPart[]; locale: Locale }>();
const activeId = ref(props.parts[0]?.id ?? 'foundations');
function switchTab(event: KeyboardEvent, index: number) {
  const count = props.parts.length;
  const target = ({ArrowDown:(index+1)%count, ArrowRight:(index+1)%count, ArrowUp:(index+count-1)%count, ArrowLeft:(index+count-1)%count, Home:0, End:count-1} as Record<string,number>)[event.key];
  if (typeof target !== 'number') return;
  event.preventDefault();
  activeId.value = props.parts[target].id;
  (event.currentTarget as HTMLElement).parentElement?.querySelectorAll('button')[target]?.focus();
}
const activePart = computed(() => props.parts.find((part) => part.id === activeId.value) ?? props.parts[0]);
const text = (value: Localized) => value[props.locale];
const ui = computed(() => props.locale === 'en'
  ? { eyebrow: 'THE CHAPTER MAP', title: 'Choose a path through the book', label: 'Chapter', chapters: 'chapters', part: 'Part', summary: 'A guided route from the training set to the agentic system.' }
  : { eyebrow: 'THE CHAPTER MAP', title: '沿着一条清晰路径读完全书', label: '第', chapters: '章', part: '第', summary: '从训练数据出发，走到能检索、推理并行动的智能系统。' });
</script>

<template>
<section class="explorer-section" aria-labelledby="explorer-title">
  <div class="section-heading explorer-heading" data-reveal>
    <div>
      <p class="eyebrow">{{ ui.eyebrow }}</p>
      <h2 id="explorer-title">{{ ui.title }}</h2>
    </div>
    <p>{{ ui.summary }}</p>
  </div>
  <div class="explorer-shell" data-reveal>
    <div class="part-tabs" role="tablist" :aria-label="ui.title">
      <button
        v-for="(part,index) in parts"
        :key="part.id"
        class="part-tab"
        :class="{ active: activeId === part.id }"
        type="button"
        role="tab"
        :aria-selected="activeId === part.id"
        aria-controls="current-part"
        :tabindex="activeId === part.id ? 0 : -1"
        @keydown="switchTab($event,index)"
        @click="activeId = part.id"
      >
        <span class="part-tab-number">{{ part.number }}</span>
        <span class="part-tab-copy">
          <strong>{{ text(part.title) }}</strong>
          <small>{{ part.range }} · {{ part.chapters.length }} {{ ui.chapters }}</small>
        </span>
        <span class="part-tab-dot" aria-hidden="true"></span>
      </button>
    </div>
    <div v-if="activePart" class="part-detail" id="current-part" :aria-label="text(activePart.title)" role="tabpanel">
      <div class="part-detail-top">
        <div>
          <p class="part-detail-kicker">{{ text(activePart.kicker) }}</p>
          <h3>{{ text(activePart.title) }}</h3>
        </div>
        <span class="part-badge">{{ ui.part }} {{ activePart.number }}</span>
      </div>
      <p class="part-summary">{{ text(activePart.summary) }}</p>
      <ol class="chapter-list">
        <li v-for="chapter in activePart.chapters" :key="chapter.number">
          <span class="chapter-number">{{ chapter.number }}</span>
          <div>
            <h4><a :href="'./book/#book-chapter-' + Number(chapter.number)">{{ text(chapter.title) }} ↗</a></h4>
            <p>{{ text(chapter.summary) }}</p>
          </div>
        </li>
      </ol>
    </div>
  </div>
</section>
</template>
