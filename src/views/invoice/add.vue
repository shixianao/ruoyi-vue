<template>
  <div class="app-container">
    <el-form :model="form" ref="form" label-width="120px" :rules="rules">
      <el-form-item label="发票编号" prop="invoiceNo">
        <el-input v-model="form.invoiceNo" placeholder="请输入发票编号" />
      </el-form-item>
      <el-form-item label="发票类型" prop="invoiceType">
        <el-select v-model="form.invoiceType" placeholder="请选择发票类型" style="width: 100%">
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
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input v-model="form.customerName" placeholder="请输入客户名称" />
      </el-form-item>
      <el-form-item label="金额" prop="amount">
        <el-input-number v-model="form.amount" :min="0" :precision="2" :step="0.01" style="width: 100%" />
      </el-form-item>
      <el-form-item label="税率" prop="taxRate">
        <el-input-number v-model="form.taxRate" :min="0" :max="100" :precision="1" :step="0.1" style="width: 100%" />
      </el-form-item>
      <el-form-item label="税额" prop="taxAmount">
        <el-input-number v-model="form.taxAmount" :min="0" :precision="2" :step="0.01" style="width: 100%" disabled />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="form.status" active-value="1" inactive-value="0" active-text="已认证" inactive-text="未认证" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" placeholder="请输入备注信息" :rows="3" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">提交</el-button>
        <el-button @click="resetForm">重置</el-button>
        <el-button @click="goBack">返回</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { addInvoice } from "@/api/invoice/invoice";

export default {
  name: "AddInvoice",
  data() {
    return {
      form: {
        invoiceNo: '',
        invoiceType: '',
        invoiceDate: '',
        customerName: '',
        amount: 0,
        taxRate: 0,
        taxAmount: 0,
        status: '0',
        remark: ''
      },
      rules: {
        invoiceNo: [
          { required: true, message: '发票编号不能为空', trigger: 'blur' },
          { min: 8, max: 20, message: '长度在 8 到 20 个字符', trigger: 'blur' }
        ],
        invoiceType: [
          { required: true, message: '请选择发票类型', trigger: 'change' }
        ],
        invoiceDate: [
          { required: true, message: '请选择开票日期', trigger: 'change' }
        ],
        customerName: [
          { required: true, message: '客户名称不能为空', trigger: 'blur' },
          { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
        ],
        amount: [
          { required: true, message: '金额不能为空', trigger: 'blur' },
          { type: 'number', min: 0.01, message: '金额必须大于0', trigger: 'blur' }
        ],
        taxRate: [
          { required: true, message: '税率不能为空', trigger: 'blur' },
          { type: 'number', min: 0, max: 100, message: '税率必须在0-100之间', trigger: 'blur' }
        ]
      }
    };
  },
  watch: {
    'form.amount': function(val) {
      this.calculateTaxAmount();
    },
    'form.taxRate': function(val) {
      this.calculateTaxAmount();
    }
  },
  methods: {
    /** 计算税额 */
    calculateTaxAmount() {
      if (this.form.amount && this.form.taxRate) {
        this.form.taxAmount = this.form.amount * (this.form.taxRate / 100);
      } else {
        this.form.taxAmount = 0;
      }
    },
    /** 提交表单 */
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          addInvoice(this.form).then(response => {
            if (response.code === 200) {
              this.$message.success('添加成功');
              this.goBack();
            } else {
              this.$message.error('添加失败，' + response.msg);
            }
          });
        }
      });
    },
    /** 重置表单 */
    resetForm() {
      this.form = {
        invoiceNo: '',
        invoiceType: '',
        invoiceDate: '',
        customerName: '',
        amount: 0,
        taxRate: 0,
        taxAmount: 0,
        status: '0',
        remark: ''
      };
      this.$refs.form.resetFields();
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