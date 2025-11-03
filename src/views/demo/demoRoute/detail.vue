<template>
<div class="app-container">
  <el-collapse v-model="activeCollapse">
    <el-collapse-item :title="isBpm?'申请信息':'基本信息'" name="1">
      <el-form ref="detailForm" :disabled="true" v-loading="detailLoading" :model="detailForm" label-width="80px">
        <el-row :gutter="18">
          <el-col :span="12">
            <el-form-item label="名称" prop="name">
              <el-input v-model="detailForm.name" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="头像">
              <imageUpload :disabled="true" v-model="detailForm.img"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select :disabled="true" v-model="detailForm.status" placeholder="请选择状态">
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
              <el-date-picker :disabled="true" clearable size="small"
                v-model="detailForm.birthday"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="选择出生日期"
                style="width:100%;">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-radio-group :disabled="true" v-model="detailForm.sex">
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
              <el-checkbox-group :disabled="true" v-model="detailForm.love">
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
              <fileUpload :disabled="true" v-model="detailForm.attachFiles"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="简介">
              <editor :disabled="true" v-model="detailForm.info" :min-height="192"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input :disabled="true" v-model="detailForm.remark" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-collapse-item>
  </el-collapse>
  <div class="footer" v-if="!isBpm">
    <el-button @click="cancel">返 回</el-button>
  </div>
</div>
</template>

<script>
import { getDemoRoute } from "@/api/demo/demoRoute";
import detailM from '@/mixins/detail'
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';

export default {
  name: "DemoRouteDetail",
  components: {
    ImageUpload,
    FileUpload,
    Editor,
  },
  mixins: [detailM],
  created() {
    this.attachMoreDict('statusOptions', 'sys_job_status');
    this.attachMoreDict('sexOptions', 'sys_user_sex');
    this.attachMoreDict('loveOptions', 'sys_user_sex');
  },
  data() {
    return {
      activeCollapse: ['1'],
      type: 'route',
    };
  },
  methods: {
    get(id) {
      return getDemoRoute(id);
    },
    afterGet() {
      if (this.detailForm.love) {
        this.detailForm.love = JSON.parse(this.detailForm.love);
      }
    },
  }
};
</script>

<style lang="scss" scoped>
</style>
