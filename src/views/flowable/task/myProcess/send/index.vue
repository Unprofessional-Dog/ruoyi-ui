<template>
  <div class="app-container">
    <el-card class="box-card" >
      <div slot="header" class="clearfix">
        <span class="el-icon-document">发起任务</span>
        <el-button style="float: right;" size="mini" type="danger" @click="goBack">关闭</el-button>
      </div>
      <el-radio-group v-model="startMode" size="small" style="margin-bottom: 15px;">
        <el-radio-button label="form">填写表单发起</el-radio-button>
        <el-radio-button label="bizData">从业务数据发起</el-radio-button>
      </el-radio-group>
      <el-tabs  tab-position="top" v-model="activeName"  @tab-click="handleClick">
        <!--表单信息-->
        <el-tab-pane label="表单信息" name="1">
          <!-- 填写表单模式 -->
          <el-col v-if="startMode === 'form'" :span="16" :offset="4">
            <v-form-render :form-data="formRenderData" ref="vFormRef"/>
            <div style="margin-left:15%;margin-bottom: 20px;font-size: 14px;">
              <el-button type="primary" @click="submitForm">提 交</el-button>
              <el-button type="primary" @click="resetForm">重 置</el-button>
            </div>
          </el-col>
          <!-- 从业务数据发起模式 -->
          <div v-if="startMode === 'bizData'" style="padding: 0 20px;">
            <el-form :inline="true" label-width="80px">
              <el-form-item label="业务类型">
                <el-select v-model="selectedBizType" placeholder="请选择业务类型" @change="onBizTypeChange" size="small">
                  <el-option
                    v-for="item in bizTypeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-form>
            <el-table v-loading="bizDataLoading" :data="bizDataList" border @selection-change="handleBizDataSelect" max-height="350">
              <el-table-column type="selection" width="55" align="center" />
              <el-table-column label="编号" align="center" prop="id" width="80" />
              <el-table-column label="标题/摘要" align="center" prop="summary" :show-overflow-tooltip="true">
                <template slot-scope="scope">
                  <span>{{ formatBizDataSummary(scope.row) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="状态" align="center" width="80">
                <template slot-scope="scope">
                  <el-tag size="mini">草稿</el-tag>
                </template>
              </el-table-column>
              <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
            </el-table>
            <div style="text-align: center; margin-top: 20px;">
              <el-button type="primary" @click="submitBizData" :disabled="selectedBizDataIds.length === 0" :loading="bizDataSubmitting">提 交</el-button>
            </div>
          </div>
        </el-tab-pane>
        <!--流程图-->
        <el-tab-pane label="流程图" name="2">
          <bpmn-viewer :flowData="flowData"/>
        </el-tab-pane>
      </el-tabs>
      <!--选择流程接收人-->
      <el-dialog :title="taskTitle" :visible.sync="taskOpen" width="65%" append-to-body>
        <flow-user v-if="checkSendUser" :checkType="checkType"  @handleUserSelect="handleUserSelect"/>
        <flow-role v-if="checkSendRole" @handleRoleSelect="handleRoleSelect"/>
        <span slot="footer" class="dialog-footer">
          <el-button @click="taskOpen = false">取 消</el-button>
          <el-button type="primary" @click="submitTask">提 交</el-button>
        </span>
      </el-dialog>
    </el-card>
  </div>
</template>

<script>
import {definitionStart, flowXmlAndNode} from "@/api/flowable/definition";
import BpmnViewer from '@/components/Process/viewer';
import {flowFormData} from "@/api/flowable/process";
import {getNextFlowNodeByStart} from "@/api/flowable/todo";
import {listDraftData} from "@/api/flowable/bizData";
import FlowUser from '@/components/flow/User'
import FlowRole from '@/components/flow/Role'

const BIZ_TYPE_CONFIG = {
  'LEAVE_APPLY': { label: '请假申请', apiPath: '/biz/leave-apply' }
};

export default {
  name: "Record",
  components: {
    BpmnViewer,
    FlowUser,
    FlowRole,
  },
  props: {},
  data() {
    return {
      flowData: {},
      activeName: '1',
      queryParams: {
        deptId: undefined
      },
      loading: true,
      deployId: "",
      procDefId: "",
      formRenderData: {},
      variables: [],
      taskTitle: null,
      taskOpen: false,
      checkSendUser: false,
      checkSendRole: false,
      checkType: '',
      checkValues: null,
      formData: {},
      multiInstanceVars: '',
      formJson: {},
      // 发起模式: form(填写表单) / bizData(从业务数据)
      startMode: 'form',
      // 业务数据模式
      selectedBizType: '',
      bizTypeOptions: Object.keys(BIZ_TYPE_CONFIG).map(k => ({
        value: k,
        label: BIZ_TYPE_CONFIG[k].label
      })),
      bizDataList: [],
      bizDataLoading: false,
      selectedBizDataIds: [],
      bizDataSubmitting: false
    };
  },
  created() {
    this.deployId = this.$route.query && this.$route.query.deployId;
    this.procDefId  = this.$route.query && this.$route.query.procDefId;
    this.getFlowFormData(this.deployId);
    // 如果 URL 中传入了 bizType，切换到业务数据模式
    if (this.$route.query && this.$route.query.bizType) {
      this.startMode = 'bizData';
      this.selectedBizType = this.$route.query.bizType;
      this.loadDraftData();
    }
  },
  methods: {
    handleClick(tab, event) {
      if (tab.name === '2'){
        flowXmlAndNode({deployId:this.deployId}).then(res => {
          this.flowData = res.data;
        })
      }
    },
    getFlowFormData(deployId) {
      const params = {deployId: deployId}
      flowFormData(params).then(res => {
        this.$nextTick(() => {
          if (this.$refs.vFormRef) {
            this.$refs.vFormRef.setFormJson(res.data);
            this.formJson = res.data;
          }
        })
      }).catch(res => {
        this.goBack();
      })
    },
    goBack() {
      const obj = { path: "/task/process", query: { t: Date.now()} };
      this.$tab.closeOpenPage(obj);
    },
    // ========== 表单提交模式 ==========
    submitForm() {
      this.$refs.vFormRef.getFormData().then(formData => {
        getNextFlowNodeByStart({deploymentId: this.deployId, variables: formData}).then(res => {
          const data = res.data;
          if (data) {
            this.formData = formData;
            if (data.dataType === 'dynamic') {
              if (data.type === 'assignee') {
                this.checkSendUser = true;
                this.checkType = "single";
              } else if (data.type === 'candidateUsers') {
                this.checkSendUser = true;
                this.checkType = "multiple";
              } else if (data.type === 'candidateGroups') {
                this.checkSendRole = true;
              } else {
                this.multiInstanceVars = data.vars;
                this.checkSendUser = true;
                this.checkType = "multiple";
              }
              this.taskOpen = true;
              this.taskTitle = "选择任务接收";
            } else {
              if (this.procDefId) {
                const param = {
                  formJson:  this.formJson,
                }
                Object.assign(param, formData);
                definitionStart(this.procDefId, param).then(res => {
                  this.$modal.msgSuccess(res.msg);
                  this.goBack();
                })
              }
            }
          }
        })
      }).catch(error => {
        // this.$modal.msgError(error)
      })
    },
    resetForm() {
      this.$refs.vFormRef.resetForm();
    },
    submitTask() {
      if (!this.checkValues && this.checkSendUser){
        this.$modal.msgError("请选择任务接收!");
        return;
      }
      if (!this.checkValues && this.checkSendRole){
        this.$modal.msgError("请选择流程接收角色组!");
        return;
      }
      if (this.formData) {
        const param = {
          formJson:  this.formJson,
        }
        Object.assign(param, this.formData);
        if (this.multiInstanceVars) {
          this.$set(param, this.multiInstanceVars, this.checkValues);
        } else {
          this.$set(param, "approval", this.checkValues);
        }
        definitionStart(this.procDefId, param).then(res => {
          this.$modal.msgSuccess(res.msg);
          this.goBack();
        })
      }
    },
    handleUserSelect(selection) {
      if (selection) {
        if (selection instanceof Array) {
          const selectVal = selection.map(item => item.userId);
          if (this.multiInstanceVars) {
            this.checkValues = selectVal;
          } else {
            this.checkValues = selectVal.join(',');
          }
        } else {
          this.checkValues = selection.userId;
        }
      }
    },
    handleRoleSelect(selection) {
      if (selection) {
        if (selection instanceof Array) {
          const selectVal = selection.map(item => item.roleId);
          this.checkValues = selectVal.join(',')
        } else {
          this.checkValues = selection;
        }
      }
    },
    // ========== 业务数据提交模式 ==========
    onBizTypeChange() {
      this.loadDraftData();
    },
    loadDraftData() {
      if (!this.selectedBizType) return;
      const config = BIZ_TYPE_CONFIG[this.selectedBizType];
      if (!config) return;
      this.bizDataLoading = true;
      listDraftData(config.apiPath, {}).then(res => {
        this.bizDataList = res.data || [];
        this.bizDataLoading = false;
      }).catch(() => {
        this.bizDataLoading = false;
      });
    },
    handleBizDataSelect(selection) {
      this.selectedBizDataIds = selection.map(item => item.id);
    },
    formatBizDataSummary(row) {
      // 根据业务类型格式化摘要
      if (this.selectedBizType === 'LEAVE_APPLY') {
        const parts = [];
        if (row.leaveType) parts.push(row.leaveType);
        if (row.days) parts.push(row.days + '天');
        if (row.reason) parts.push(row.reason);
        return parts.join(' · ') || '--';
      }
      return JSON.stringify(row);
    },
    submitBizData() {
      if (this.selectedBizDataIds.length === 0) {
        this.$modal.msgWarning('请选择业务数据');
        return;
      }
      if (!this.procDefId) {
        this.$modal.msgError('流程定义ID缺失');
        return;
      }
      this.bizDataSubmitting = true;
      const param = {
        bizType: this.selectedBizType,
        bizDataIds: this.selectedBizDataIds
      };
      definitionStart(this.procDefId, param).then(res => {
        this.$modal.msgSuccess(res.msg);
        this.bizDataSubmitting = false;
        this.goBack();
      }).catch(() => {
        this.bizDataSubmitting = false;
      });
    },
  }
};
</script>
<style lang="scss" scoped>
.test-form {
  margin: 15px auto;
  width: 800px;
  padding: 15px;
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}
.clearfix:after {
  clear: both
}

.box-card {
  width: 100%;
  margin-bottom: 20px;
}

.el-tag + .el-tag {
  margin-left: 10px;
}

.my-label {
  background: #E1F3D8;
}
</style>
