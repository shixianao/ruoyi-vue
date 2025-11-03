import { getToken } from "@/utils/auth";
import moreM from './more'
import { currencyUsdFormat } from '../utils/convertCurrency'

export default {
  mixins: [moreM],
  components: {
  },
  data() {
    return {
      // 导入参数
      upload: {
        // 是否显示弹出层
        open: false,
        // 弹出层标题
        title: "导入",
        // 是否禁用上传
        isUploading: false,
        // 设置上传的请求头部
        headers: { Authorization: "Bearer " + getToken() },
        // 上传的地址
        url: process.env.VUE_APP_BASE_API + this.uploadUrl // "/demo/demo/importData"
      },
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: false,
      // 总条数
      total: 0,
      // 测试单表表格数据
      dataList: [],
      // 日期区间选择配置
      dateRangeQuery: {},
      // 自定义参数（不被查询表单重置和改变的参数）
      customQueryParam: {},
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    currencyUsdFormatter(row, column, cellValue) {
      return currencyUsdFormat(cellValue);
    },
    // 提交上传文件
    submitFileForm() {
      console.log(this.upload.url)
      this.$refs.upload.submit();
    },
    /** 导入按钮操作 */
    handleImport() {
      this.upload.open = true;
    },
    // 文件上传中处理
    handleFileUploadProgress(event, file, fileList) {
      this.upload.isUploading = true;
    },
    // 文件上传成功处理
    handleFileSuccess(response, file, fileList) {
      this.upload.open = false;
      this.upload.isUploading = false;
      this.$refs.upload.clearFiles();
      if (response.code == 500) {
        this.msgError('导入失败');
        this.download(response.msg);
      } else {
        this.msgSuccess("导入成功");
        this.getList();
      }
    },
    /**
     * 构建区间查询参数
     */
    dateRange2queryParam() {
      _.forEach(this.dateRangeQuery, (v, k) => {
        if (k && v && v.length === 2) {
          this.queryParams[`${k}Begin`] = v[0]
          this.queryParams[`${k}End`] = v[1]
        }
      })
    },
    /**
     * 构建查询参数
     */
    buildQueryParam() {
      this.dateRange2queryParam()
      // 转化包含moment的时间类型
      // this.contentTransform(this.queryParams)
      // 过滤掉不存在值的属性
      let tempQueryParam = {}
      // 合并自定义查询参数
      _.merge(tempQueryParam, this.customQueryParam)
      // 合并搜索参数
      _.merge(tempQueryParam, this.queryParams)
      // 改造查询条件（用于列表页扩展）
      tempQueryParam = this.rebuildQuery(tempQueryParam)
      return tempQueryParam
    },
    /**
     * 重新构建查询条件
     * @param query
     * @returns {*}
     */
    rebuildQuery(query) {
      return query
    },
    /** 查询测试单表列表 */
    getList() {
      this.loading = true;
      this.list(this.buildQueryParam()).then(response => {
        this.dataList = response.rows;
        this.total = +response.total;
        this.loading = false;
      }).finally(() => {
        this.loading = false;
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateRangeQuery = {}
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
      }
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item[this.primaryKey])
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    handleView(row) {
      if (this.$refs.detail) {
        this.$refs.detail.open(row[this.primaryKey]);
      } else {
        this.$refs.form.open(row[this.primaryKey], true);
      }
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.$refs.form.open();
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.$refs.form.open(row[this.primaryKey]);
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = !row ? this.ids : row[this.primaryKey];
      console.log(ids)
      this.$confirm('是否确认删除所选数据?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.loading = true;
        return this.del(ids);
      }).then(() => {
        this.loading = false;
        this.getList();
        this.msgSuccess("删除成功");
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.buildQueryParam();
      this.$confirm('是否确认导出数据?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.exportLoading = true;
        return this.exp(queryParams);
      }).then(response => {
        this.download(response.msg);
        this.exportLoading = false;
      })
    }
  }
}