<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { LEGAL_DOCS } from "../data/legal.js";

const active = ref("terms");

function scrollToSection() {
  nextTick(() => {
    document.getElementById("legal")?.scrollIntoView({ block: "start" });
  });
}

function syncFromHash() {
  const hash = window.location.hash.replace("#", "");
  if (hash === "terms" || hash === "privacy") {
    active.value = hash;
    scrollToSection();
  }
}

function select(id) {
  active.value = id;
  history.replaceState(null, "", `#${id}`);
}

onMounted(() => {
  syncFromHash();
  window.addEventListener("hashchange", syncFromHash);
});

onBeforeUnmount(() => window.removeEventListener("hashchange", syncFromHash));
</script>

<template>
  <section id="legal" class="section section--sunken">
    <div class="shell">
      <div class="section-head" data-reveal>
        <span class="kicker">LEGAL</span>
        <h2 class="section-title">用户协议与隐私政策。</h2>
        <p class="section-lead">
          与应用内「账号与云同步」中的法律文档一致。不注册账号也能在本机完整练习；
          只有登录云端账号后，学习数据才会同步到云端。
        </p>
      </div>

      <div class="legal-tabs" role="tablist" aria-label="法律文档" data-reveal>
        <button
          v-for="doc in LEGAL_DOCS"
          :key="doc.id"
          type="button"
          role="tab"
          class="legal-tab"
          :class="{ 'is-active': active === doc.id }"
          :aria-selected="active === doc.id"
          @click="select(doc.id)"
        >
          {{ doc.title }}
        </button>
      </div>

      <article
        v-for="doc in LEGAL_DOCS"
        v-show="active === doc.id"
        :id="doc.id"
        :key="doc.id"
        class="legal-doc"
        data-reveal
      >
        <div class="legal-doc-head">
          <h3>{{ doc.title }}</h3>
          <span class="legal-updated">更新日期：{{ doc.updatedAt }}</span>
        </div>
        <p class="legal-intro">{{ doc.intro }}</p>
        <section v-for="section in doc.sections" :key="section.heading">
          <h4>{{ section.heading }}</h4>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>
      </article>
    </div>
  </section>
</template>
