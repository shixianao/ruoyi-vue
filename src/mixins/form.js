import moreM from './more'

export default {
  mixins: [moreM],
  components: {
  },
  computed: {
    isAdd() {
      return this.operateType == 1;
    },
    isEdit() {
      return this.operateType == 2 || this.operateType == 3;
    },
    isView() {
      return !!this.$route.query.isView || this.operateType === 0
    },
    isRoutePage() {
      return this.type == 'route';
    }
  },
  data() {
    return {
      // dialog：弹出框，route：路由页面
      type: 'dialog',
      // 表单校验
      rules: {},
      // 表单初始数据（表示表单数据结构）
      initFormData: {},
      // 表单参数
      form: {},
      formTitle: '添加或修改',
      formLoading: false,
      formOpen: false,
      buttonLoading: false,
      // 操作类型 1:新增 2:修改 3:变更走审批流
      operateType: 1,
    };
  },
  created() {
    if (this.isRoutePage) {
      const rowId = this.$route.query.rowId
      this.open(rowId)
      const operateType = this.$route.query.operateType
      if (operateType) {
        this.operateType = operateType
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
      this.formOpen = false;
      this.reset();
      this.close();
    },
    // 表单重置
    reset() {
      this.form = _.cloneDeep(this.initFormData)
      this.$nextTick(() => {
        if (this.$refs['dataForm']) {
          this.$refs['dataForm'].resetFields()
        }
      })
    },
    afterGet() {

    },
    open(id, isView) {
      this.formOpen = true;
      this.reset();
      if (id === undefined) {
        // 没有id数据则认为是新建
        this.formTitle = '添加';
        this.operateType = !isView ? 1 : 0;
      } else {
        // 否则作为更新处理
        this.formTitle = "修改";
        this.operateType = !isView ? 2 : 0;
        this.formLoading = true;
        this.get(id).then(response => {
          _.assign(this.form, response.data);
          this.afterGet();
        }).finally(() => {
          this.formLoading = false;
        })
      }
    },
    beforeSubmit() {

    },
    /** 提交按钮 */
    submitForm() {
      this.beforeSubmit()
      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          this.buttonLoading = true;
          if (this.form[this.primaryKey] != null) {
            this.update(this.form, this.operateType).then(response => {
              this.buttonLoading = false;
              if (this.operateType == 3) {
                this.msgSuccess("已提交申请，可在【我的流程】页面查看审批进度");
              } else {
                this.msgSuccess("修改成功");
              }
              this.formOpen = false;
              this.$emit('complete')
              this.close();
            }).finally(() => {
              this.buttonLoading = false;
            });
          } else {
            this.add(this.form).then(response => {
              this.buttonLoading = false;
              this.msgSuccess("新增成功");
              this.formOpen = false;
              this.$emit('complete')
              this.close();
            }).finally(() => {
              this.buttonLoading = false;
            });
          }
        }
      });
    },
  }
}