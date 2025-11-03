<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="文件名" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入文件名"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建时间">
        <el-date-picker
          v-model="queryParams.createTimeRange"
          size="small"
          style="width: 334px"
          value-format="yyyy-MM-dd HH:mm:ss"
          type="datetimerange"
          range-separator="-"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          :default-time="['00:00:00', '23:59:59']"
        ></el-date-picker>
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
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="dataList" @selection-change="handleSelectionChange">
      <!-- <el-table-column label="序号" type="index"></el-table-column> -->
      <el-table-column label="文件名" align="left" prop="originalName" min-width="100" :show-overflow-tooltip="true" >
        <template slot-scope="scope">
          <el-link :href="scope.row.url" :underline="false" target="_blank">
            <span class="el-icon-document"> {{ scope.row.originalName }} </span>
          </el-link>
        </template>
      </el-table-column>
      <el-table-column label="访问地址" align="left" prop="url" min-width="200" :show-overflow-tooltip="true" />
      <el-table-column label="创建者" align="center" prop="createBy" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="创建时间" align="center" prop="createTime" width="180" >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" min-width="0" :show-overflow-tooltip="true" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width"  >
        <template slot-scope="scope">
          <!-- <el-button
            size="mini"
            type="text"
            icon="el-icon-view"
            @click="handleView(scope.row)"
          >查看</el-button> -->
          <el-button
            :class="'copy-btn-' + scope.row.id"
            size="mini"
            type="text"
            @click="handleCopyUrl(scope.row)"
          >复制地址</el-button>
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
    
    <manageForm ref="form" @complete="getList" />


  </div>
</template>

<script>
import { listManage, delManage, exportManage } from "@/api/system/file";
import listM from '@/mixins/list'
import ClipboardJS from 'clipboard'
import ManageForm from './form'

export default {
  name: "SysFile",
  components: {
    ManageForm,
  },
  mixins: [listM],
  created() {
  },
  data() {
    return {
      primaryKey: 'id',
    };
  },
  methods: {
    handleCopyUrl(row) {
      const clipboard = new ClipboardJS('.copy-btn-' + row.id, {
        text: trigger => {
          this.msgSuccess("复制成功");
          return row.url
        }
      })
      clipboard.on('error', e => {
        this.msgError('代码复制失败')
      })
    },
    list(params) {
      return listManage(params);
    },
    del(ids) {
      return delManage(ids);
    },
    exp(params) {
      return exportManage(params);
    },
  }
};
</script>

<style lang="scss" scoped>
</style>
