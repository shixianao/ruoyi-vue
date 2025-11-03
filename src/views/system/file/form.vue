<template>
    <!-- 添加或修改文件管理对话框 -->
    <el-dialog :title="formTitle" :visible.sync="formOpen" width="800px" append-to-body>
      <el-form ref="dataForm" v-loading="formLoading" :model="form" :disabled="isView" :rules="rules" label-width="110px">
        <el-row :gutter="18">
          <!-- <el-col :span="12">
            <el-form-item label="文件名" prop="name">
              <el-input  v-model="form.name" placeholder="请输入文件名" />
            </el-form-item>
          </el-col> -->
          <el-col :span="24">
            <el-form-item label="上传文件" prop="url">
              <fileUpload v-if="formOpen" :disabled="isView||isEdit" v-model="uploadFile"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input  v-model="form.remark" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :loading="buttonLoading" type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
</template>

<script>
import { getManage, addManage, updateManage } from "@/api/system/file";
import formM from '@/mixins/form'
import FileUpload from '@/components/FileUpload';

export default {
  name: "SysFileForm",
  components: {
    FileUpload,
  },
  mixins: [formM],
  created() {
  },
  data() {
    return {
      primaryKey: 'id',
      uploadFile: undefined,
      // 表单参数
      initFormData: {
        name: undefined,
        originalName: undefined,
        url: undefined,
        remark: undefined,
      },
      // 表单校验
      rules: {
        url: [
          { required: true, message: "请上传文件", trigger: "blur" }
        ],
      }
    };
  },
  methods: {
    get(id) {
      return getManage(id);
    },
    add(form) {
      return addManage(form);
    },
    update(form) {
      return updateManage(form);
    },
    afterGet() {
      this.uploadFile = []
      this.uploadFile.push({
        fileName: this.form.name,
        originalFilename: this.form.originalName,
        url: this.form.url
      })
    },
    beforeSubmit() {
      if (this.uploadFile && this.uploadFile.length > 0) {
        let file = this.uploadFile[0]
        this.form.name = file.fileName
        this.form.originalName = file.originalFilename
        this.form.url = file.url
      }
      console.log(this.form, this.uploadFile)
    },
    // 表单重置
    reset() {
      this.uploadFile = undefined;
      this.form = _.cloneDeep(this.initFormData)
      this.$nextTick(() => {
        if (this.$refs['dataForm']) {
          this.$refs['dataForm'].resetFields()
        }
      })
    },
  }
};
</script>

<style lang="scss" scoped>
</style>
