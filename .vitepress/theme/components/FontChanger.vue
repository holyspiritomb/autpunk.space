<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useStorage } from "@vueuse/core";
import { useData } from "vitepress";

const preferredFont = useStorage("preferredFont", "vector", localStorage, {mergeDefaults: true});

const fontValues = ["vector", "pixel"];
const selectedFont = ref(preferredFont.value);

const { title } = useData()

function setFont() {
  console.log("setting font preference to", selectedFont.value);
  preferredFont.value = selectedFont.value;
  console.log("font preference has been set to", preferredFont.value);
  if (preferredFont.value == "pixel") {
    document.documentElement.classList.add("pixel");
  } else {
    document.documentElement.classList.remove("pixel");
  }
}

onMounted(() => {
  console.log("font preference is:", preferredFont.value);
  selectedFont.value = preferredFont.value;
  if (preferredFont.value == "pixel") {
    document.documentElement.classList.add("pixel");
  } else {
    document.documentElement.classList.remove("pixel");
  }
})
</script>

<template>
  <div class="fontChangerComponent">
    <label
      v-if="(!title.startsWith('Figlet'))"
      for="fontSelectEl"
      class="text-inherit font-size-[16px] sansFont"
    >
      fonts
    </label>
    <select
      id="fontSelectEl"
      v-model="selectedFont"
      :class="(preferredFont == 'vector') ? '' : (title.startsWith('Figlet')) ? 'mspixel' : ''"
      @change="setFont()"
    >
      <option
        v-for="font in fontValues"
        :key="font"
        :value="font"
        :class="(preferredFont == 'vector') ? '' : (title.startsWith('Figlet')) ? 'mspixel' : ''"
        :selected="(font == preferredFont)"
      >
        {{ font }} {{ (title.startsWith('Figlet')) ? 'fonts' : '' }} {{ (preferredFont == font) ? "✓" : "" }}
      </option>
    </select>
  </div>
</template>
