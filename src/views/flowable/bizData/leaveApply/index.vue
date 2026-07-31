<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="请假类型" prop="leaveType">
        <el-select v-model="queryParams.leaveType" placeholder="请假类型" clearable size="small">
          <el-option label="年假" value="年假" />
          <el-option label="事假" value="事假" />
          <el-option label="病假" value="病假" />
          <el-option label="婚假" value="婚假" />
          <el-option label="产假" value="产假" />
          <el-option label="陪产假" value="陪产假" />
          <el-option label="丧假" value="丧假" />
          <el-option label="其他" value="其他" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="数据状态" clearable size="small">
          <el-option label="草稿" value="DRAFT" />
          <el-option label="审批中" value="PENDING" />
          <el-option label="已通过" value="FORMAL" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd">新增请假</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList" />
    </el-row>

    <el-table v-loading="loading" :data="dataList" border>
      <el-table-column label="编号" align="center" prop="id" width="80" />
      <el-table-column label="请假类型" align="center" prop="leaveType" width="100">
        <template slot-scope="scope">
          <el-tag size="small">{{ scope.row.leaveType }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="天数" align="center" prop="days" width="80" />
      <el-table-column label="请假原因" align="center" prop="reason" :show-overflow-tooltip="true" />
      <el-table-column label="状态" align="center" width="100">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status === 'DRAFT'" size="mini">草稿</el-tag>
          <el-tag v-else-if="scope.row.status === 'PENDING'" type="warning" size="mini">审批中</el-tag>
          <el-tag v-else-if="scope.row.status === 'FORMAL'" type="success" size="mini">已通过</el-tag>
          <el-tag v-else type="info" size="mini">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createBy" width="100" />
      <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
      <el-table-column label="操作" width="220" fixed="right" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button v-if="scope.row.status === 'DRAFT'" @click="handleUpdate(scope.row)" type="text" size="small">编辑</el-button>
          <el-button v-if="scope.row.status === 'DRAFT'" @click="handleSubmit(scope.row)" type="text" size="small">提交审批</el-button>
          <el-button @click="handleDetail(scope.row)" type="text" size="small">详情</el-button>
          <el-button v-if="scope.row.status === 'DRAFT'" @click="handleDelete(scope.row)" type="text" size="small" style="color: #F56C6C">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 选择流程定义 -->
    <el-dialog title="选择审批流程" :visible.sync="processOpen" width="60%" append-to-body>
      <el-table v-loading="processLoading" :data="definitionList" border @selection-change="handleProcessSelect">
        <el-table-column type="radio" label="选择" width="55" />
        <el-table-column label="流程名称" align="center" prop="name" />
        <el-table-column label="流程版本" align="center">
          <template slot-scope="scope">
            <el-tag size="medium">v{{ scope.row.version }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="流程分类" align="center" prop="category" />
      </el-table>
      <pagination
        v-show="processTotal > 0"
        :total="processTotal"
        :page.sync="processQueryParams.pageNum"
        :limit.sync="processQueryParams.pageSize"
        @pagination="listDefinition"
      />
      <span slot="footer" class="dialog-footer">
        <el-button @click="processOpen = false">取 消</el-button>
        <el-button type="primary" @click="confirmSubmit" :disabled="!selectedProcess">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { listLeaveApply, addLeaveApply, updateLeaveApply, getLeaveApply } from "@/api/flowable/leaveApply"
import { listDefinition, definitionStart } from "@/api/flowable/definition"

export default {
  name: "LeaveApply",
  data() {
    return {
      loading: true,
      showSearch: true,
      total: 0,
      dataList: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        leaveType: undefined,
        status: undefined
      },
      processOpen: false,
      processLoading: false,
      processTotal: 0,
      definitionList: [],
      selectedProcess: null,
      currentSubmitRow: null,
      processQueryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    getList() {
      this.loading = true
      listLeaveApply(this.queryParams).then(res => {
        this.dataList = res.data || []
        this.total = this.dataList.length
        this.loading = false
      })
    },
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    resetQuery() {
      this.resetForm("queryForm")
      this.handleQuery()
    },
    handleAdd() {
      this.$router.push({
        path: '/flowable/bizData/leaveApply/form',
        query: { t: Date.now() }
      })
    },
    handleUpdate(row) {
      this.$router.push({
        path: '/flowable/bizData/leaveApply/form',
        query: { id: row.id, t: Date.now() }
      })
    },
    handleDetail(row) {
      this.$router.push({
        path: '/flowable/bizData/leaveApply/form',
        query: { id: row.id, readonly: 'true', t: Date.now() }
      })
    },
    handleDelete(row) {
      this.$confirm('确认删除该请假草稿吗?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // No delete API in the backend, re-save not applicable
        this.$modal.msgError('暂不支持删除')
      })
    },
    handleSubmit(row) {
      this.currentSubmitRow = row
      this.selectedProcess = null
      this.processOpen = true
      this.listDefinition()
    },
    listDefinition() {
      this.processLoading = true
      listDefinition(this.processQueryParams).then(res => {
        this.definitionList = res.data.records || []
        this.processTotal = res.data.total || 0
        this.processLoading = false
      })
    },
    handleProcessSelect(selection) {
      this.selectedProcess = selection.length > 0 ? selection[0] : null
    },
    confirmSubmit() {
      if (!this.selectedProcess) {
        this.$modal.msgWarning('请选择审批流程')
        return
      }
      const procDef = this.selectedProcess
      const param = {
        bizType: 'LEAVE_APPLY',
        bizDataIds: [this.currentSubmitRow.id]
      }
      definitionStart(procDef.id, param).then(res => {
        this.$modal.msgSuccess('提交审批成功')
        this.processOpen = false
        this.getList()
      })
    }
  }
}
</script>
