<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete()"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          :loading="exportLoading"
          @click="handleExport"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="dataList" @selection-change="handleSelectionChange">
      <el-table-column label="用户id" align="center" prop="userId" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="名称" align="center" prop="name" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="头像" align="center" prop="img" >
        <template slot-scope="scope">
          <img :src="scope.row.img" height="30" />
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status" :formatter="statusFormat" />
      <el-table-column label="出生日期" align="center" prop="birthday" width="180" >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.birthday, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="性别" align="center" prop="sex" :formatter="sexFormat" />
      <el-table-column label="爱好" align="center" prop="love" :formatter="loveFormat" />
      <el-table-column label="附件" align="center" prop="attachFiles" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="简介" align="center" prop="info" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="备注" align="center" prop="remark" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" min-width="150" >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-view"
            @click="handleView(scope.row)"
          >查看</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
          >删除</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleChange(scope.row)"
          >变更(走审批流)</el-button>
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
import { listDemoRoute, delDemoRoute, exportDemoRoute } from "@/api/demo/demoRoute";
import listM from '@/mixins/list'
import DemoRouteForm from './form'
import DemoRouteDetail from './detail'

export default {
  name: "DemoRouteList",
  components: {
    DemoRouteForm,
    DemoRouteDetail,
  },
  mixins: [listM],
  created() {
    this.attachMoreDict('statusOptions', 'sys_job_status');
    this.attachMoreDict('sexOptions', 'sys_user_sex');
    this.attachMoreDict('loveOptions', 'sys_user_sex');
  },
  data() {
    return {
      primaryKey: 'id',
    };
  },
  methods: {
    list(params) {
      return listDemoRoute(params);
    },
    del(ids) {
      return delDemoRoute(ids);
    },
    exp(params) {
      return exportDemoRoute(params);
    },
    handleAdd() {
      this.$router.push({ path: "/demo/demoRouteAdd" });
    },
    handleUpdate(row) {
      this.$router.push({
        path: "/demo/demoRouteAdd",
        query: { rowId: row[this.primaryKey]}
      });
    },
    handleChange(row) {
      this.$router.push({
        path: "/demo/demoRouteAdd",
        query: { rowId: row[this.primaryKey ], operateType: 3}
      });
    },
    handleView(row) {
      this.$router.push({
        path: "/demo/demoRouteView",
        query: { rowId: row[this.primaryKey]}
      });
    },
    // 状态字典翻译
    statusFormat(row, column) {
      return this.selectDictLabel(this.more.statusOptions, row.status);
    },
    // 性别字典翻译
    sexFormat(row, column) {
      return this.selectDictLabel(this.more.sexOptions, row.sex);
    },
    // 爱好字典翻译
    loveFormat(row, column) {
      return this.selectDictLabels(this.more.loveOptions, row.love);
    },
  }
};
</script>

<style lang="scss" scoped>
</style>
