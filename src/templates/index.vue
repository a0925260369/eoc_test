<template>
  <div>

  <template v-if="data.TOC">
    <layout-full class="TOC-matter" :data-chapter-name="TOCName">
      <template v-slot:content>
      <div class="header text-[11pt]">
        <div>{{data.title}}</div>
        <div class="chapter-header border-b border-gray font-bold"></div>
      </div>
        <TOC :TOCData="data.TOC" :lang="lang"/>
      </template>
    </layout-full>
  </template>
  <template v-if="data.chapter">
    <template
      v-for="(chapterItem, chapterIndex) in data.chapter"
      :key="`chapterIndex${chapterIndex}`"
    >
      <layout-full class="chapter-cover-matter">
        <template v-slot:content>
        <ChapterCover :chapterTOCItem="data.TOC.chapter[chapterIndex]" :chapterId="chapterItem.id" :chapterName="chapterItem.title" :chapterIndex="chapterIndex" :lang="lang"/>
        </template>
      </layout-full>
      <layout-full class="section-content-matter" :data-chapter-name="chapterItem.title" :data-chapter-index="chapterIndex" :lang="lang">
        <template v-slot:content>
          <SectionContent :sectionData="chapterItem.section" :lang="lang"/>
        </template>
      </layout-full>
    </template>
  </template>
  <template  v-if="data.contract">
    <template
      v-for="(contractItem, contractIndex) in data.contract"
      :key="`contractIndex${contractIndex}`"
    >
      <layout-full class="contract-matter">
        <template v-slot:content>
          <Contract :contractData="contractItem" />
        </template>
      </layout-full>
    </template>
  </template>
</div>

</template>
<script>
import '../assets/css/tailwind/tailwind.css'
import axios from 'axios'
import testData from '../data/testData.json'
import LayoutFull from '../components/layout-full/src/index.vue'
import TOC from './TOC.vue'
import ChapterCover from './ChapterCover.vue'
import SectionContent from './SectionContent.vue'
import Contract from './Contract.vue'

export default {
  components: {
    LayoutFull,
    TOC,
    ChapterCover,
    SectionContent,
    Contract
  },
  data() {
    return {
      data: '',
      lang:'en',
      TOCName:'',
    }
  },
  created() {
    this.getData()
  },
  methods: {
    async getData() {
      this.data = testData.data
      try{
        const urlParams = new URLSearchParams(window.location.search);
        const dataId = urlParams.get('fileId');
        const lang = urlParams.get('lang');
        const storageUrl = "http://cloud-storage-service.rs2:5000/api/rs2/download/"
        if (dataId){
          await axios.get(`${storageUrl}${dataId}?type=view`).then(result =>{
            this.data = result.data.data
          })
        }
        if (lang){
          this.lang = lang
          switch (lang) {
            case 'zh-TW':
              this.TOCName =  '目錄'
              break;
            case 'es-ES':
              this.TOCName =  'Tabla de Contenido'
              break;
            case 'en-US':
              this.TOCName =  'Table of Contents'
              break;
            default:
              this.TOCName =  'Table of Contents'
              break;
          }
        }
      }catch {
        this.data = null
      }
      window.languageType = this.lang 
      // window.isNeedPaged = true
      await window.PagedPolyfill.preview();
    }
  }
}
</script>
