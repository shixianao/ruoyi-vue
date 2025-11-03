<template>
<div class="app-container">
  <el-collapse v-model="activeCollapse">
    <el-collapse-item title="基本信息" name="1">
      <el-form ref="dataForm" v-loading="formLoading" :model="form" :rules="rules" label-width="110px">
        <el-row :gutter="18">
          <el-col v-if="isEdit" :span="12">
            <el-form-item label="用户id" prop="userId">
              <el-input :disabled="isEdit" v-model="form.userId" placeholder="请输入用户id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="名称" prop="name">
              <el-input  v-model="form.name" placeholder="请输入名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="头像">
              <imageUpload  v-model="form.img"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select  v-model="form.status" placeholder="请选择状态" style="width:100%;">
                <el-option
                  v-for="dict in more.statusOptions"
                  :key="dict.dictValue"
                  :label="dict.dictLabel"
                  style="width:100%;"
                  :value="dict.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期" prop="birthday">
              <el-date-picker  clearable size="small"
                v-model="form.birthday"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="选择出生日期"
                style="width:100%;">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-radio-group  v-model="form.sex">
                <el-radio
                  v-for="dict in more.sexOptions"
                  :key="dict.dictValue"
                  :label="dict.dictValue"
                >{{dict.dictLabel}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="爱好">
              <el-checkbox-group  v-model="form.loves">
                <el-checkbox
                  v-for="dict in more.loveOptions"
                  :key="dict.dictValue"
                  :label="dict.dictValue">
                  {{dict.dictLabel}}
                </el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="附件">
              <fileUpload  v-model="form.attachFiles"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="简介">
              <editor  v-model="form.info" :min-height="192"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input  v-model="form.remark" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-collapse-item>
  </el-collapse>
  <div class="footer">
    <el-button :loading="buttonLoading" type="primary" @click="submitForm">确 定</el-button>
    <el-button @click="cancel">取 消</el-button>
  </div>
</div>
</template>

<script>
import { getDemoRoute, addDemoRoute, updateDemoRoute, changeDemoRoute } from "@/api/demo/demoRoute";
import formM from '@/mixins/form'
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';

export default {
  name: "DemoRouteForm",
  components: {
    ImageUpload,
    FileUpload,
    Editor,
  },
  mixins: [formM],
  created() {
    this.attachMoreDict('statusOptions', 'sys_job_status');
    this.attachMoreDict('sexOptions', 'sys_user_sex');
    this.attachMoreDict('loveOptions', 'sys_user_sex');
  },
  data() {
    return {
      activeCollapse: ['1'],
      type: 'route',
      primaryKey: 'id',
      // 表单参数
      initFormData: {
        userId: undefined,
        name: undefined,
        img: undefined,
        status: undefined,
        birthday: undefined,
        sex: "0",
        love: undefined,
        loves: [],
        attachFiles: undefined,
        info: undefined,
        remark: undefined,
      },
      // 表单校验
      rules: {
        status: [
          { required: true, message: "状态不能为空", trigger: "change" }
        ],
      }
    };
  },
  methods: {
    get(id) {
      return getDemoRoute(id);
    },
    add(form) {
      return addDemoRoute(form);
    },
    update(form, operateType) {
      if (operateType == 3) {
        return changeDemoRoute(form);
      }
      return updateDemoRoute(form);
    },
    afterGet() {
      if (this.form.love) {
        this.form.loves = JSON.parse(this.form.love);
      }
    },
    beforeSubmit() {
      this.form.love = JSON.stringify(this.form.loves)
    },
  }
};
</script>

<style lang="scss" scoped>
</style>
