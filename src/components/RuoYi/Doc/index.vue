<template>
  <div>
    <svg-icon icon-class="question" @click="goto"/>
  </div>
</template>

<script>
export default {
  name: 'ErpDoc',
  data() {
    return {
      url: 'http://doc.erp.vip/erp-vue'
    }
  },
  methods: {
    goto() {
      window.open(this.url)
    }
  }
}
</script>