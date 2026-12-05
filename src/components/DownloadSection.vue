<script setup>
import SiteIcon from "./SiteIcon.vue";
import { LINKS } from "../data/site.js";
</script>

<template>
  <section id="download" class="section">
    <div class="shell">
      <div class="download-panel" data-reveal>
        <div class="download-head">
          <div>
            <h2 class="download-title">现在开始，<br />把活用练成本能。</h2>
            <p class="download-lead">
              选一个平台就可以直接开始，不需要注册。移动端更适合每天刷几局，
              网页版适合在电脑上安静地过一遍活用表。
            </p>
          </div>
          <span class="download-version">ANDROID v0.7.1 · WEB</span>
        </div>

        <div class="download-cards">
          <article class="download-card download-card--android">
            <div class="download-card-top">
              <span class="platform-icon"><SiteIcon name="phone" :size="21" /></span>
              <div>
                <div class="download-card-name">Android 版</div>
                <div class="download-card-meta">APK · 20.7 MB · Android 7.0+ · v0.7.1</div>
              </div>
            </div>
            <p>
              学习资源全部内置，<strong>练习与词库完全离线</strong>。
              v0.7.1 修复「开始训练」无法出题的问题，内置思源宋体可离线切换，
              图标按矢量比例重绘更清晰；好友、排行榜、错题本与云同步保持不变，
              本地账户仍可离线使用。
            </p>
            <a class="btn btn--primary" :href="LINKS.androidApk" target="_blank" rel="noopener noreferrer">
              <SiteIcon name="download" :size="17" />
              下载 v0.7.1（GitHub）
            </a>
            <a
              class="download-alt-link"
              :href="LINKS.androidApkGitee"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gitee 镜像下载 v0.7.1（国内更快）
            </a>
            <a
              class="download-alt-link"
              :href="LINKS.androidApkMigrate"
              target="_blank"
              rel="noopener noreferrer"
            >
              从 v0.3.0 升级？先下载迁移包（12.4 MB）
            </a>
            <a class="download-alt-link" href="#tts">想开启语音朗读？查看 TTS 接入教程</a>
            <div class="download-tags">
              <span class="download-tag">离线练习</span>
              <span class="download-tag">应用内更新</span>
              <span class="download-tag">云同步</span>
              <span class="download-tag">好友排行</span>
              <span class="download-tag">错题本</span>
              <span class="download-tag">内置宋体</span>
              <span class="download-tag">语音朗读</span>
              <span class="download-tag">597 词</span>
            </div>
          </article>

          <article class="download-card">
            <div class="download-card-top">
              <span class="platform-icon"><SiteIcon name="globe" :size="21" /></span>
              <div>
                <div class="download-card-name">Web 版</div>
                <div class="download-card-meta">浏览器 · 免安装 · 可选云同步</div>
              </div>
            </div>
            <p>
              新版网页版部署于 Cloudflare Pages，打开即用。本地账户免登录直接练；
              注册云端账号后，进度、统计、错题与偏好自动同步，还能用好友、排行榜与个人主页。
              与 Android 版使用同一套词库与 12 形活用规则，两端进度可通过 JSON 备份互迁。
            </p>
            <a class="btn btn--ghost-light" :href="LINKS.web" target="_blank" rel="noopener noreferrer">
              前往新版网页版
              <SiteIcon name="external" :size="16" />
            </a>
            <a
              class="download-alt-link"
              :href="LINKS.webLegacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              旧版网页版（GitHub Pages）仍可访问
            </a>
            <div class="download-tags">
              <span class="download-tag">免安装</span>
              <span class="download-tag">本地存储</span>
              <span class="download-tag">云同步</span>
              <span class="download-tag">好友排行</span>
              <span class="download-tag">JSON 备份</span>
            </div>
          </article>
        </div>

        <div class="migrate-panel">
          <div class="migrate-head">
            <div>
              <b>只有从 v0.3.0 升级才需要迁移</b>
              <p>
                v0.3.1 起改用正式签名，系统不允许直接覆盖 v0.3.0 的 debug 签名安装包。
                按下面 5 步操作，学习进度可以完整带过来。
              </p>
            </div>
            <a
              class="btn btn--ghost-light"
              :href="LINKS.androidApkMigrate"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiteIcon name="download" :size="16" />
              下载迁移包
            </a>
          </div>
          <ol class="migrate-steps">
            <li>
              <strong>安装迁移包</strong>
              先装 v0.3.0 迁移包，可直接覆盖旧版，数据不受影响。
            </li>
            <li>
              <strong>导出备份</strong>
              打开「主页 → 数据管理 → 导出数据」，保存 JSON 文件。
            </li>
            <li>
              <strong>卸载旧版</strong>
              卸载 BNMB，系统会清除应用内的旧数据。
            </li>
            <li>
              <strong>安装 v0.7.1</strong>
              安装上方下载的最新正式签名安装包。
            </li>
            <li>
              <strong>导入备份</strong>
              打开「主页 → 数据管理 → 导入数据」，选择刚才的 JSON。
            </li>
          </ol>
          <p class="migrate-note">
            迁移只需做这一次。v0.3.1 之后签名固定，后续版本可以直接覆盖升级。
          </p>
        </div>

        <div class="install-steps">
          <div class="install-step">
            <b>1</b>
            <span><strong>下载 APK</strong><br />保存到手机后点击安装。</span>
          </div>
          <div class="install-step">
            <b>2</b>
            <span><strong>允许未知来源</strong><br />按系统提示为浏览器开启安装权限。</span>
          </div>
          <div class="install-step">
            <b>3</b>
            <span><strong>后续可直接覆盖</strong><br />0.3.1 起签名固定，升级保留进度。</span>
          </div>
        </div>

        <p class="download-footnote">
          v0.7.1 修复点击「开始训练」后无法出题的问题，内置思源宋体（Noto Serif SC）离线可用，
          设置 → 外观新增字体切换，并修复部分图标边缘模糊；网页端同步了标签页保活、首页计时暂停、
          查询与排行榜分页加载和排行榜头像修复。包体积因内置字体增至 20.7 MB。
          versionCode 11、包名与正式签名不变，已安装 0.3.1 及之后版本的用户可直接覆盖升级并继承进度。
        </p>
      </div>
    </div>
  </section>
</template>
