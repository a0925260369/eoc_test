<template>
    <div class="text-right text-[24pt]" :id="chapterId">
        <div class="font-bold" v-if="lang==='zh-TW'">第 {{ chapterIndex + 1 }} 章：</div>
        <div class="font-bold" v-else-if="lang==='es-ES'">CAPÍTULO {{ chapterIndex + 1 }}:</div>
        <div class="font-bold" v-else>CHAPTER {{ chapterIndex + 1 }}:</div>
        <div class="italic">{{ chapterName }}</div>
    </div>
    <div class="absolute bottom-0">
      <div v-for="(sectionItem, sectionIndex) in chapterTOCItem.section" class="leading-8">
        <div class="flex font-bold">
          <div class="min-w-[7rem]" v-if="lang==='zh-TW'">第 {{sectionIndex+1}} 節：</div>
          <div class="min-w-[7rem]" v-else-if="lang==='es-ES'">SECCIÓN {{sectionIndex+1}}:</div>
          <div class="min-w-[7rem]" v-else>SECTION {{sectionIndex+1}}:</div>
          <div class="w-full dot">
            <a :href="`#${sectionItem.id}`" class="italic" v-html="sectionItem.title"></a>
          </div>
          <div class="mx-2" :id="`${sectionItem.id}-locatePage`">pageCount</div>
        </div>
        <div class="flex ml-6" v-for="(subSectionItem, subSectionIndex) in sectionItem.subSection">
          <div class="min-w-[7rem]" v-if="lang==='zh-TW'">第 {{sectionIndex+1}}-{{subSectionIndex+1}} 節</div>
          <div class="min-w-[7rem]" v-else-if="lang==='es-ES'">SECCIÓN {{sectionIndex+1}}-{{subSectionIndex+1}} </div>
          <div class="min-w-[7rem]" v-else>SECTION {{sectionIndex+1}}-{{subSectionIndex+1}} </div>
          <div class="w-full dot">
            <a :href="`#${subSectionItem.id}`" v-html="subSectionItem.title"></a>
          </div>
          <div class="mx-2 content-end" :id="`${subSectionItem.id}-locatePage`">pageCount</div>
        </div>
      </div>
    </div>
</template>


<script>
export default {
  components: {},
  props: {
    chapterTOCItem:Object,
    chapterId: String,
    chapterName: String,
    chapterIndex: Number,
    lang: String
  },
  data() {
    return {
    }
  },
  created() {
    console.log(this.chapterTOCItem.section)
  },
  methods: {}
}
</script>