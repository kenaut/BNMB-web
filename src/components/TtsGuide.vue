<script setup>
import SiteIcon from "./SiteIcon.vue";
import { TTS_STEPS, TTS_PROVIDERS, TTS_NOTES } from "../data/site.js";
</script>

<template>
  <section id="tts" class="section section--sunken">
    <div class="shell">
      <div class="section-head" data-reveal>
        <span class="kicker">TTS API</span>
        <h2 class="section-title">接上自己的语音服务，听一遍再答。</h2>
        <p class="section-lead">
          v0.5.0 起支持朗读：题目出现时自动读题面，答对后再读一遍答案。
          支持 OpenAI 兼容接口，以及 ElevenLabs、MiniMax、通义千问等原生协议。
          用你自己的 Key，配置只保存在本机。
          <strong>如果只想离线听发音</strong>，Android v0.5.1 起也内置了系统本地 TTS，免 Key、免网络。
        </p>
      </div>

      <ol class="tts-steps" data-reveal>
        <li v-for="(step, index) in TTS_STEPS" :key="step.title" class="tts-step">
          <span class="tts-step-num">{{ index + 1 }}</span>
          <h3 class="tts-step-title">{{ step.title }}</h3>
          <p class="tts-step-desc">{{ step.desc }}</p>
        </li>
      </ol>

      <div class="tts-provider-block" data-reveal>
        <div class="tts-block-head">
          <h3>应用内已内置 8 个服务商预设</h3>
          <p>选中服务商后，接口地址、模型与音色会自动填入，只需要再补一个 API Key。</p>
        </div>
        <div class="tts-provider-grid">
          <article v-for="provider in TTS_PROVIDERS" :key="provider.label" class="tts-provider">
            <div class="tts-provider-top">
              <b>{{ provider.label }}</b>
              <span class="tts-kind">{{ provider.kind }}</span>
            </div>
            <dl class="tts-fields">
              <div>
                <dt>接口地址</dt>
                <dd><code>{{ provider.baseUrl }}</code></dd>
              </div>
              <div>
                <dt>模型</dt>
                <dd><code>{{ provider.model }}</code></dd>
              </div>
              <div>
                <dt>{{ provider.voiceLabel || "音色" }}</dt>
                <dd><code>{{ provider.voice }}</code></dd>
              </div>
            </dl>
            <p class="tts-provider-note">{{ provider.note }}</p>
            <p v-if="provider.warning" class="tts-provider-warning">{{ provider.warning }}</p>
            <a
              v-if="provider.docsUrl"
              class="tts-doc-link"
              :href="provider.docsUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              官方文档
              <SiteIcon name="external" :size="12" :stroke-width="2" />
            </a>
          </article>
        </div>
      </div>

      <ul class="tts-notes" data-reveal>
        <li v-for="note in TTS_NOTES" :key="note.title">
          <b>{{ note.title }}</b>
          <span>{{ note.desc }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
