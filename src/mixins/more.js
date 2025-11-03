export default {
  data() {
    return {
      // 主键字段名
      primaryKey: 'id',
      // 关联相关的更多数据
      more: {},
      // 控制，用于级联控制选择的选择加载控制
      control: {}
    }
  },
  methods: {
    /**
     * 加载当前页面关联的字典
     */
    attachMoreDict(columnKey, dictKey) {
      let dicts = getDictDatas(dictKey)
      for (let d of dicts) {
        d.dictLabel = d.label
        d.dictValue = d.value
      }
      this.$set(this.more, columnKey, dicts)
      // this.getDicts(dictKey).then(response => {
      //   // this.more[columnKey] = response.data;
      //   this.$set(this.more, columnKey, response.data)
      // });
    },
  },
  async mounted() {
  }
}
