import { h } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import "virtual:group-icons.css";
import "victormono";
import "@fontsource/noto-sans-hebrew/400.css"; // Specify weight
import "@fontsource/noto-serif-hebrew/400.css"; // Specify weight
import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/atkinson-hyperlegible-next/latin-300.css";
import "@fontsource/atkinson-hyperlegible-next/latin-400.css";
import "@fontsource/atkinson-hyperlegible-next/latin-400-italic.css";
import "@fontsource/atkinson-hyperlegible-next/latin-700.css";
import "@fontsource/atkinson-hyperlegible-next/latin-700-italic.css";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "@catppuccin/palette/css/catppuccin.css";
import "@catppuccin/vitepress/theme/mocha/sky.css";
import "viewerjs/dist/viewer.css";
// import "uno.css";
import "virtual:uno.css";
import "./fonts.scss";
import "./custom.scss";
// @ts-expect-error You always complain about my custom components, but they still work
import YiddishText from "./components/YiddishText.vue";
import { onDevToolsClientConnected, addCustomTab } from "@vue/devtools-api";
import AfterActions from "./components/AfterActions.vue";
import NiceButton from "./components/NiceButton.vue";
import ButtonImage from "./components/ButtonImage.vue";
import ButtonImageSwitch from "./components/ButtonImageSwitch.vue";
import CenterDiv from "./components/CenterDiv.vue";
import HomeHeroBefore from "./components/HomeHeroBefore.vue";
import SidebarNavAfter from "./components/SidebarNavAfter.vue";
import NavScreenAfter from "./components/NavScreenAfter.vue";
import useImageViewer from "vitepress-plugin-viewerjs";
import BackToTopButton from "@miletorix/vitepress-back-to-top-button";
import "@miletorix/vitepress-back-to-top-button/style.css"; 
import "./icons.css";


// devtools stuff {{{
if (process.env.NODE_ENV === "development") {
  const SFC = /* vue */ `
    <template>
      <div class="h-full w-full flex flex-col items-center justify-center">
        <div>
          <a href="/__unocss" target="_blank">open in 🆕 window</a>
        </div>
      </div>
    </template>
  `;
  const viteSFC = /* vue */ `
    <template>
      <div class="h-full w-full flex flex-col items-center justify-center">
        <div>
          <a href="/__inspect">Vite Inspect</a>
        </div>
        <div>
          <a href="/__inspect" target="_blank">Vite Inspect 🆕</a>
        </div>
      </div>
    </template>
  `;
  onDevToolsClientConnected(() => {
    console.debug("devtools client connected");
    addCustomTab({
      // unique identifier
      name: "unocss",
      // title to display in the tab
      title: "UnoCSS",
      // any icon from material design icons or a URL to an image
      icon: "https://unocss.dev/logo.svg",
      view: {
        type: "sfc",
        sfc: SFC,
      },
      category: "app",
    });
    addCustomTab({
      // unique identifier
      name: "vite-inspect-better",
      // title to display in the tab
      title: "Vite Inspect",
      // any icon from material design icons or a URL to an image
      icon: "https://vite.dev/logo.svg",
      view: {
        type: "sfc",
        sfc: viteSFC,
      },
      category: "app",
    });
  });
}
// }}}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // https://vuejs.github.io/vitepress/v1/guide/extending-default-theme#layout-slots
      "home-hero-actions-after": () => h(AfterActions),
      "home-hero-before": () => h(HomeHeroBefore),
      "nav-screen-content-after": () => h(NavScreenAfter), 
      "sidebar-nav-after": () => h(SidebarNavAfter),
    });
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  enhanceApp({ app, router, siteData }) {
    BackToTopButton(app, {
      progressColor: "var(--ctp-mocha-sky)", // default is #42b983
      textColor: "var(--vp-badge-info-text)",
      // arrowSvg: `string`
    });
    // app.component("VPButton", VPButton).
    app.component("CenterDiv", CenterDiv).
      component("NiceButton", NiceButton).
      component("ButtonImage", ButtonImage).
      component("ButtonImageSwitch", ButtonImageSwitch).
      component("Yiddish", YiddishText);
  },
  setup() {
    useImageViewer({
      selector: ".vp-doc",   // container(s) to scan; every match gets its own viewer
      svg: true,             // also open inline <svg> (mermaid diagrams, etc.)
      viewer: {
        backdrop: true,
        button: true,
      },            // https://github.com/fengyuanchen/viewerjs#options
    });
  },
} satisfies Theme // eslint-disable-line stylistic/semi
