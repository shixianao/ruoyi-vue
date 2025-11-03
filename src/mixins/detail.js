import moreM from './more'

export default {
  mixins: [moreM],
  components: {
  },
  props: {
    id: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      detailForm: {},
      detailTitle: '详情',
      detailLoading: false,
      detailOpen: false,
    };
  },
  computed: {
    isRoutePage() {
      return this.type == 'route';
    },
    isBpm() {
      return this.$route.path.indexOf('/bpm') >= 0
    }
  },
  created() {
    if (this.isRoutePage) {
      const rowId = this.$route.query.rowId
      if (!rowId && this.id) {
        this.open(this.id)
      } else {
        this.open(rowId)
      }
    }
  },
  methods: {
    close() {
      if (this.isRoutePage) {
        this.$store.dispatch("tagsView/delView", this.$route);
        this.$router.go(-1);
      }
    },
    // 取消按钮
    cancel() {
      this.detailOpen = false;
      this.reset();
      this.close();
    },
    // 表单重置
    reset() {
      this.detailForm = {}
    },
    open(id) {
      this.detailOpen = true;
      this.reset();
      this.detailLoading = true;
      this.get(id).then(response => {
        _.assign(this.detailForm, response.data);
        this.afterGet();
      }).finally(() => {
        this.detailLoading = false;
      })
    },
  }
}