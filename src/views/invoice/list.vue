<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="100px">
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
  </div>
</template>

<script>
import { listInvoice, delInvoice, exportInvoice } from "@/api/invoice/invoice";

export default {
  name: "InvoiceList",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 表格数据
      list: [],
      // 总条数
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceNo: undefined,
        invoiceType: undefined,
        invoiceDate: undefined,
        customerName: undefined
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
      this.$router.push({ path: "/invoice/add" });
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.$router.push({ path: "/invoice/edit/" + row.id });
    },
    /** 详情按钮操作 */
    handleDetail(row) {
      this.$router.push({ path: "/invoice/detail/" + row.id });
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
    }
  }
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}
</style>