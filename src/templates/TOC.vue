<template>
  <div class="font-bold italic leading-[3rem] underline text-center text-[14pt]">
  <template v-if="lang === 'zh-TW'">
    <div>2023 年承保範圍說明書</div>
    <div>目錄</div>
  </template>
  <template v-else-if="lang === 'es-ES'">
    <div>2023 Evidencia de Cobertura</div>
    <div>Tabla de Contenido</div>
  </template>
  <template v-else>
    <div>2023 Evidence of Coverage</div>
    <div>Table of Contents</div>
  </template>
  </div>
  <div v-for="(chapterItem, chapterIndex) in TOCData.chapter" class="leading-8">
    <div class="flex font-bold">
      <div class="min-w-[7rem]" v-if="lang === 'zh-TW'">第 {{chapterIndex+1}} 章：</div>
      <div class="min-w-[7rem]" v-else-if="lang === 'es-ES'">CAPÍTULO {{chapterIndex+1}}:</div>
      <div class="min-w-[7rem]" v-else>CHAPTER {{chapterIndex+1}}:</div>
      <div class="w-full dot">
        <a :href="`#${chapterItem.id}`" class="italic">{{ chapterItem.title }}</a>
      </div>
      <div class="mx-2" :id="`${chapterItem.id}-locatePage`">pageCount</div>
    </div>
    <div class="flex ml-6" v-for="(sectionItem, sectionIndex) in chapterItem.section">
      <div class="min-w-[7rem]" v-if="lang==='zh-TW'">第 {{sectionIndex+1}} 節</div>
      <div class="min-w-[7rem]" v-else-if="lang === 'es-ES'">SECCIÓN {{sectionIndex +1}} </div>
      <div class="min-w-[7rem]" v-else>SECTION {{sectionIndex +1}} </div>
      <div class="w-full dot">
        <a :href="`#${sectionItem.id}`" v-html="sectionItem.title"></a>
      </div>
      <div class="mx-2 content-end" :id="`${sectionItem.id}-locatePage`">pageCount</div>
    </div>
  </div>
</template>
<script>
export default {
  components: {},
  props: {
    TOCData: Object,
    lang: String
  },
  data() {
    return {
      data: ''
    }
  },
  created() {
  },
  methods: {}
}
</script>
