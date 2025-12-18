<template>
  <div
    v-for="(sectionItem, sectionIndex) in sectionData"
    :key="`sectionIndex${sectionIndex}`"
  >
    <div class="border-t-4 border-b-2 border-gray flex font-bold" :id="sectionItem.id">
      <div class="w-[20%]" v-if="lang==='zh-TW'" >第 {{ sectionIndex + 1 }} 節</div>
      <div class="w-[20%]" v-else-if="lang==='es-ES'">SECCIÓN {{ sectionIndex + 1 }}</div>
      <div class="w-[20%]" v-else>SECTION {{ sectionIndex + 1 }}</div>
      <h1 class="w-[80%]" v-html="sectionItem.title"></h1>
    </div>
    <div
      v-for="(subSectionItem, subSectionIndex) in sectionItem.subSection"
      :key="`subSectionIndex${subSectionIndex}`"
    >
      <div class="my-4 ml-2 border-4 border-gray flex" :id="subSectionItem.id">
        <div class="w-[20%]" v-if="lang==='zh-TW'" >第 {{ sectionIndex + 1 }}.{{ subSectionIndex + 1 }} 節</div>
        <div class="w-[20%]" v-else-if="lang==='es-ES'">SECCIÓN {{ sectionIndex + 1 }}.{{ subSectionIndex + 1 }}</div>
        <div class="w-[20%]" v-else>SECTION {{ sectionIndex + 1 }}.{{ subSectionIndex + 1 }}</div>
        <h2 class="w-[80%]" v-html="subSectionItem.title"></h2>
      </div>
      <div
        v-for="(contentItem, contentItemIndex) in subSectionItem.content"
        :key="`contentItemIndex${contentItemIndex}`"
      >
        <template v-if="contentItem.type === 'article'" >
          <div v-html="contentItem.context" class="mb-4"></div>
        </template>
        <template v-else-if="contentItem.type === 'table'">
          <div class="font-bold my-2">{{contentItem.title}}</div>
          <table :class="contentItemIndex === 1 ?'page-break':contentItem.class">
              <caption class="caption-top font-bold text-left" v-html="contentItem.caption"></caption>
              <template v-if="contentItem.head.isDuplicate">
                <thead>
                    <tr v-for="(headerTrItem, headerTrIndex) in contentItem.head.tr" :key="`headerTrIndex${headerTrIndex}`" :class="headerTrItem.class"> 
                      <td v-for="(headerTdItem, headerTdIndex) in headerTrItem.td" :key="`headerTdIndex${headerTrIndex}-${headerTdIndex}`" :class="headerTdItem.class" :colspan="headerTdItem.colspan" :rowspan="headerTdItem.rowspan" :width="headerTdItem.width" v-html="headerTdItem.context"></td>
                    </tr>
                </thead>
              </template>
              <template v-else>
                    <tr v-for="(headerTrItem, headerTrIndex) in contentItem.head.tr" :key="`headerTrIndex${headerTrIndex}`" :class="headerTrItem.class"> 
                      <td v-for="(headerTdItem, headerTdIndex) in headerTrItem.td" :key="`headerTdIndex${headerTrIndex}-${headerTdIndex}`" class="align-top" :class="headerTdItem.class" :colspan="headerTdItem.colspan" :rowspan="headerTdItem.rowspan" :width="headerTdItem.width" v-html="headerTdItem.context"></td>
                    </tr>
              </template>
              <tbody>
                    <tr v-for="(bodyTrItem, bodyTrIndex) in contentItem.body.tr" :key="`bodyTrIndex${bodyTrIndex}`" :class="bodyTrItem.class"> 
                      <td v-for="(bodyTdItem, bodyTdIndex) in bodyTrItem.td" :key="`bodyTdIndex${bodyTrIndex}-${bodyTdIndex}`" class="align-top" :class="bodyTdItem.class" :colspan="bodyTdItem.colspan" :rowspan="bodyTdItem.rowspan" :width="bodyTdItem.width" v-html="bodyTdItem.context"></td>
                    </tr>
              </tbody>
          </table>
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import LayoutFull from '../components/layout-full/src/index.vue'

export default {
  components: {
    LayoutFull
  },
  props: {
    sectionData: Object,
    lang:String
  },
  data() {
    return {
      data: ''
    }
  },
  created() {},
  methods: {}
}
</script>
