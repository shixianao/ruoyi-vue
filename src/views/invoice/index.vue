<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
      <el-form-item label="发票编号" prop="invoiceNo">
        <el-input
          v-model="queryParams.invoiceNo"
          placeholder="请输入发票编号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票类型" prop="invoiceType">
        <el-select
          v-model="queryParams.invoiceType"
          placeholder="请选择发票类型"
          clearable
          size="small"
          style="width: 160px;"
        >
          <el-option label="增值税专用发票" value="1" />
          <el-option label="增值税普通发票" value="2" />
          <el-option label="电子发票" value="3" />
        </el-select>
      </el-form-item>
      <el-form-item label="开票日期" prop="invoiceDate">
        <el-date-picker
          v-model="queryParams.invoiceDate"
          type="date"
          placeholder="选择开票日期"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"
          clearable
          size="small"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
          v-model="queryParams.customerName"
          placeholder="请输入客户名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAdd" v-hasPermi="['invoice:invoice:add']">新增</el-button>
        <el-button type="primary" icon="el-icon-download" size="mini" @click="handleExport" v-hasPermi="['invoice:invoice:export']">导出</el-button>
      </el-form-item>
    </el-form>

    <el-table
      v-loading="loading"
      :data="list"
      style="width: 100%"
    >
      <el-table-column label="序号" type="index" width="50" align="center" />
      <el-table-column label="发票编号" align="center" prop="invoiceNo" :show-overflow-tooltip="true" />
      <el-table-column label="发票类型" align="center" prop="invoiceType">
        <template slot-scope="scope">
          <el-tag :type="scope.row.invoiceType === '1' ? 'success' : scope.row.invoiceType === '2' ? 'warning' : 'info'">
            {{ scope.row.invoiceType === '1' ? '增值税专用发票' : scope.row.invoiceType === '2' ? '增值税普通发票' : '电子发票' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="开票日期" align="center" prop="invoiceDate" width="120" />
      <el-table-column label="客户名称" align="center" prop="customerName" :show-overflow-tooltip="true" />
      <el-table-column label="金额" align="center" prop="amount" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.amount.toFixed(2) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="税率" align="center" prop="taxRate" width="80">
        <template slot-scope="scope">
          <span>{{ scope.row.taxRate }}%</span>
        </template>
      </el-table-column>
      <el-table-column label="税额" align="center" prop="taxAmount" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.taxAmount.toFixed(2) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status" width="80">
        <template slot-scope="scope">
          <el-tag :type="scope.row.status === '0' ? 'warning' : 'success'">
            {{ scope.row.status === '0' ? '未认证' : '已认证' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="220">
        <template slot-scope="scope">
          <el-button type="text" size="mini" @click="handleDetail(scope.row)" v-hasPermi="['invoice:invoice:query']">详情</el-button>
          <el-button type="text" size="mini" @click="handleUpdate(scope.row)" v-hasPermi="['invoice:invoice:edit']">修改</el-button>
          <el-button type="text" size="mini" @click="handleDelete(scope.row)" v-hasPermi="['invoice:invoice:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改发票对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="发票编号" prop="invoiceNo">
          <el-input v-model="form.invoiceNo" placeholder="请输入发票编号" />
        </el-form-item>
        <el-form-item label="发票类型" prop="invoiceType">
          <el-select v-model="form.invoiceType" placeholder="请选择发票类型">
            <el-option label="增值税专用发票" value="1" />
            <el-option label="增值税普通发票" value="2" />
            <el-option label="电子发票" value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="开票日期" prop="invoiceDate">
          <el-date-picker
            v-model="form.invoiceDate"
            type="date"
            placeholder="选择开票日期"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item label="客户名称" prop="customerName">
          <el-input v-model="form.customerName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="金额" prop="amount">
          <el-input-number v-model="form.amount" :min="0" :precision="2" :step="0.01" />
        </el-form-item>
        <el-form-item label="税率" prop="taxRate">
          <el-input-number v-model="form.taxRate" :min="0" :max="100" :precision="2" :step="0.01" />
        </el-form-item>
        <el-form-item label="税额" prop="taxAmount">
          <el-input-number v-model="form.taxAmount" :min="0" :precision="2" :step="0.01" disabled />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch
            v-model="form.status"
            active-value="1"
            inactive-value="0"
            active-text="已认证"
            inactive-text="未认证"
          />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listInvoice, getInvoice, addInvoice, updateInvoice, delInvoice, exportInvoice } from "@/api/invoice/invoice";

export default {
  name: "Invoice",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 表格数据
      list: [],
      // 总条数
      total: 0,
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceNo: undefined,
        invoiceType: undefined,
        invoiceDate: undefined,
        customerName: undefined
      },
      // 表单数据
      form: {},
      // 表单校验
      rules: {
        invoiceNo: [
          { required: true, message: "发票编号不能为空", trigger: "blur" }
        ],
        invoiceType: [
          { required: true, message: "发票类型不能为空", trigger: "change" }
        ],
        invoiceDate: [
          { required: true, message: "开票日期不能为空", trigger: "change" }
        ],
        customerName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        amount: [
          { required: true, message: "金额不能为空", trigger: "blur" }
        ],
        taxRate: [
          { required: true, message: "税率不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询发票列表 */
    getList() {
      this.loading = true;
      listInvoice(this.queryParams).then(response => {
        this.list = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 计算税额
    calculateTax() {
      if (this.form.amount && this.form.taxRate) {
        this.form.taxAmount = this.form.amount * (this.form.taxRate / 100);
      }
    },
    // 监听金额变化
    handleAmountChange() {
      this.calculateTax();
    },
    // 监听税率变化
    handleTaxRateChange() {
      this.calculateTax();
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.resetForm("form");
      this.title = "新增发票";
      this.open = true;
      this.form.status = "0";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.resetForm("form");
      const id = row.id || this.ids;
      getInvoice(id).then(response => {
        this.form = response.data;
        this.title = "修改发票";
        this.open = true;
      });
    },
    /** 详情按钮操作 */
    handleDetail(row) {
      this.resetForm("form");
      const id = row.id || this.ids;
      getInvoice(id).then(response => {
        this.form = response.data;
        this.title = "发票详情";
        this.open = true;
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm('是否确认删除发票编号为"' + row.invoiceNo + '"的数据项?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(function() {
        return delInvoice(ids);
      }).then(() => {
        this.getList();
        this.$message.success('删除成功');
      }).catch(function(error) {
        if (error.response) {
          this.$message.error('删除失败，' + error.response.data.msg);
        } else if (error.message !== 'cancel') {
          this.$message.error('删除失败');
        }
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const params = Object.assign({}, this.queryParams);
      exportInvoice(params).then(response => {
        this.download(response, 'invoice.xlsx');
      });
    },
    /** 表单提交 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateInvoice(this.form).then(response => {
              if (response.code === 200) {
                this.$message.success('修改成功');
                this.open = false;
                this.getList();
              } else {
                this.$message.error('修改失败，' + response.msg);
              }
            });
          } else {
            addInvoice(this.form).then(response => {
              if (response.code === 200) {
                this.$message.success('新增成功');
                this.open = false;
                this.getList();
              } else {
                this.$message.error('新增失败，' + response.msg);
              }
            });
          }
        }
      });
    },
    /** 取消按钮操作 */
    cancel() {
      this.open = false;
      this.resetForm("form");
    }
  }
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}
</style>