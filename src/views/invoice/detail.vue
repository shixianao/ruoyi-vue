<template>
  <div class="app-container">
    <el-form :model="form" ref="form" label-width="120px" disabled>
      <el-form-item label="发票ID">
        <el-input v-model="form.id" placeholder="发票ID" />
      </el-form-item>
      <el-form-item label="发票编号">
        <el-input v-model="form.invoiceNo" placeholder="发票编号" />
      </el-form-item>
      <el-form-item label="发票类型">
        <el-input v-model="invoiceTypeLabel" placeholder="发票类型" />
      </el-form-item>
      <el-form-item label="开票日期">
        <el-input v-model="form.invoiceDate" placeholder="开票日期" />
      </el-form-item>
      <el-form-item label="客户名称">
        <el-input v-model="form.customerName" placeholder="客户名称" />
      </el-form-item>
      <el-form-item label="金额">
        <el-input v-model="form.amount" placeholder="金额" />
      </el-form-item>
      <el-form-item label="税率">
        <el-input v-model="taxRateLabel" placeholder="税率" />
      </el-form-item>
      <el-form-item label="税额">
        <el-input v-model="form.taxAmount" placeholder="税额" />
      </el-form-item>
      <el-form-item label="状态">
        <el-input v-model="statusLabel" placeholder="状态" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" placeholder="备注" :rows="3" />
      </el-form-item>
      <el-form-item label="创建时间">
        <el-input v-model="form.createTime" placeholder="创建时间" />
      </el-form-item>
      <el-form-item label="更新时间">
        <el-input v-model="form.updateTime" placeholder="更新时间" />
      </el-form-item>
      <el-form-item>
        <el-button @click="goBack">返回</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { getInvoice } from "@/api/invoice/invoice";

export default {
  name: "InvoiceDetail",
  data() {
    return {
      form: {
        id: null,
        invoiceNo: '',
        invoiceType: '',
        invoiceDate: '',
        customerName: '',
        amount: 0,
        taxRate: 0,
        taxAmount: 0,
        status: '0',
        remark: '',
        createTime: '',
        updateTime: ''
      },
      invoiceTypeLabel: '',
      taxRateLabel: '',
      statusLabel: ''
    };
  },
  created() {
    this.getInvoiceDetail();
  },
  methods: {
    /** 获取发票详情 */
    getInvoiceDetail() {
      getInvoice(this.$route.params.id).then(response => {
        this.form = response.data;
        this.setLabelValues();
      });
    },
    /** 设置标签值 */
    setLabelValues() {
      // 设置发票类型标签
      switch (this.form.invoiceType) {
        case '1':
          this.invoiceTypeLabel = '增值税专用发票';
          break;
        case '2':
          this.invoiceTypeLabel = '增值税普通发票';
          break;
        case '3':
          this.invoiceTypeLabel = '电子发票';
          break;
        default:
          this.invoiceTypeLabel = '';
      }
      
      // 设置税率标签
      this.taxRateLabel = this.form.taxRate + '%';
      
      // 设置状态标签
      this.statusLabel = this.form.status === '0' ? '未认证' : '已认证';
    },
    /** 返回列表 */
    goBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}
</style>