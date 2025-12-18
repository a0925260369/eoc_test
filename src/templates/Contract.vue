<template>
   <div class="font-[20pt] font-bold">{{contractData.title}}</div>
         <div
        v-for="(contractItem, contractItemIndex) in contractData.content"
        :key="`contractItemIndex${contractItemIndex}`"
      >
        <template v-if="contractItem.type === 'article'" >
          <div v-html="contractItem.context" class="mb-4"></div>
        </template>
        <template v-else-if="contractItem.type === 'table'">
          <div class="font-bold my-2">{{contractItem.title}}</div>
          <table :class="contractItem.class">
              <caption class="caption-top font-bold text-left">{{contractItem.caption}}</caption>
              <template v-if="contractItem.head.isDuplicate">
                <thead>
                    <tr v-for="(headerTrItem, headerTrIndex) in contractItem.head.tr" :key="`contractItemHeaderTrIndex${headerTrIndex}`" :class="headerTrItem.class"> 
                      <td v-for="(headerTdItem, headerTdIndex) in headerTrItem.td" :key="`contractItemHeaderTdIndex${headerTrIndex}-${headerTdIndex}`" :class="headerTdItem.class" :colspan="headerTdItem.colspan" :rowspan="headerTdItem.rowspan" :width="headerTdItem.width" v-html="headerTdItem.context"></td>
                    </tr>
                </thead>
              </template>
              <template v-else>
                    <tr v-for="(headerTrItem, headerTrIndex) in contractItem.head.tr" :key="`contractItemHeaderTrIndex${headerTrIndex}`" :class="headerTrItem.class"> 
                      <td v-for="(headerTdItem, headerTdIndex) in headerTrItem.td" :key="`contractItemHeaderTdIndex${headerTrIndex}-${headerTdIndex}`" :class="headerTdItem.class" :colspan="headerTdItem.colspan" :rowspan="headerTdItem.rowspan" :width="headerTdItem.width" v-html="headerTdItem.context"></td>
                    </tr>
              </template>
              <tbody>
                    <tr v-for="(bodyTrItem, bodyTrIndex) in contractItem.body.tr" :key="`contractBodyTrIndex${bodyTrIndex}`" :class="bodyTrItem.class"> 
                      <td v-for="(bodyTdItem, bodyTdIndex) in bodyTrItem.td" :key="`contractBodyTdIndex${bodyTrIndex}-${bodyTdIndex}`" :class="bodyTdItem.class" :colspan="bodyTdItem.colspan" :rowspan="bodyTdItem.rowspan" :width="bodyTdItem.width" v-html="bodyTdItem.context"></td>
                    </tr>
              </tbody>
          </table>
        </template>
      </div>
   
</template>


<script>
export default {
  components: {},
  props: {
    contractData: Object
  },
  data() {
    return {
    }
  },
  created() {},
  methods: {}
}
</script>