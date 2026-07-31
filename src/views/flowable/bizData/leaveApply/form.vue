<template>
  <div class="app-container">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span class="el-icon-document">{{ isReadonly ? '请假详情' : (isEdit ? '编辑请假' : '新增请假') }}</span>
        <el-button style="float: right;" size="mini" type="danger" @click="goBack">关闭</el-button>
      </div>
      <el-form ref="form" :model="formData" :rules="rules" :disabled="isReadonly" label-width="100px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="请假类型" prop="leaveType">
              <el-select v-model="formData.leaveType" placeholder="请选择请假类型" clearable style="width: 100%">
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
          </el-col>
          <el-col :span="12">
            <el-form-item label="请假天数" prop="days">
              <el-input-number v-model="formData.days" :min="0.5" :max="365" :step="0.5" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="请假原因" prop="reason">
              <el-input v-model="formData.reason" type="textarea" :rows="4" placeholder="请输入请假原因" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="!isReadonly">
          <el-col :span="24" style="text-align: center; margin-top: 20px;">
            <el-button type="primary" @click="handleSave">保存草稿</el-button>
            <el-button type="success" @click="handleSubmit">提交审批</el-button>
            <el-button @click="goBack">取 消</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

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
import { getLeaveApply, addLeaveApply, updateLeaveApply } from "@/api/flowable/leaveApply"
import { listDefinition, definitionStart } from "@/api/flowable/definition"

export default {
  name: "LeaveApplyForm",
  data() {
    return {
      isEdit: false,
      isReadonly: false,
      formData: {
        id: undefined,
        leaveType: undefined,
        days: 1,
        reason: ''
      },
      rules: {
        leaveType: [{ required: true, message: '请选择请假类型', trigger: 'change' }],
        days: [{ required: true, message: '请输入请假天数', trigger: 'blur' }],
        reason: [{ required: true, message: '请输入请假原因', trigger: 'blur' }]
      },
      processOpen: false,
      processLoading: false,
      processTotal: 0,
      definitionList: [],
      selectedProcess: null,
      processQueryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null
      }
    }
  },
  created() {
    const id = this.$route.query && this.$route.query.id
    const readonly = this.$route.query && this.$route.query.readonly
    if (readonly === 'true') {
      this.isReadonly = true
    }
    if (id) {
      this.isEdit = true
      this.loadData(id)
    }
  },
  methods: {
    loadData(id) {
      getLeaveApply(id).then(res => {
        this.formData = res.data || {}
      })
    },
    goBack() {
      const obj = { path: '/flowable/bizData/leaveApply', query: { t: Date.now() } }
      this.$tab.closeOpenPage(obj)
    },
    handleSave() {
      this.$refs['form'].validate(valid => {
        if (!valid) return
        if (this.isEdit) {
          updateLeaveApply(this.formData).then(res => {
            this.$modal.msgSuccess('修改成功')
            this.goBack()
          })
        } else {
          addLeaveApply(this.formData).then(res => {
            this.$modal.msgSuccess('保存成功')
            this.formData.id = res.data
            this.isEdit = true
          })
        }
      })
    },
    handleSubmit() {
      this.$refs['form'].validate(valid => {
        if (!valid) return
        // 先保存草稿再提交审批
        const saveAction = this.isEdit
          ? updateLeaveApply(this.formData)
          : addLeaveApply(this.formData)
        saveAction.then(res => {
          if (!this.isEdit) {
            this.formData.id = res.data
            this.isEdit = true
          }
          this.selectedProcess = null
          this.processOpen = true
          this.listDefinition()
        })
      })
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
        bizDataIds: [this.formData.id]
      }
      definitionStart(procDef.id, param).then(res => {
        this.$modal.msgSuccess('提交审批成功')
        this.processOpen = false
        this.goBack()
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.box-card {
  width: 100%;
  margin-bottom: 20px;
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}
.clearfix:after {
  clear: both;
}
</style>
