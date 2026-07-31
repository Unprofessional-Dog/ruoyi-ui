<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="季度" prop="quarter">
        <el-input
          v-model="queryParams.quarter"
          placeholder="请输入季度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="月份" prop="month">
        <el-input
          v-model="queryParams.month"
          placeholder="请输入月份"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="数据周期" prop="dataCycle">
        <el-input
          v-model="queryParams.dataCycle"
          placeholder="请输入数据周期"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户号码" prop="customerNumber">
        <el-input
          v-model="queryParams.customerNumber"
          placeholder="请输入客户号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="地市" prop="city">
        <el-input
          v-model="queryParams.city"
          placeholder="请输入地市"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="区县" prop="district">
        <el-input
          v-model="queryParams.district"
          placeholder="请输入区县"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运营商" prop="carrier">
        <el-input
          v-model="queryParams.carrier"
          placeholder="请输入运营商"
          clearable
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
          v-hasPermi="['system:TelecomBroadbandSatisfaction:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['system:TelecomBroadbandSatisfaction:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:TelecomBroadbandSatisfaction:remove']"
        >删除</el-button>
      </el-col>
      
       <el-col :span="1.5">
        <el-button
          type="info"
          plain
          icon="el-icon-upload2"
          size="mini"
          @click="handleImport"
          v-hasPermi="['system:TelecomBroadbandSatisfaction:import']"
        >导入</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:TelecomBroadbandSatisfaction:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="TelecomBroadbandSatisfactionList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="季度" align="center" prop="quarter" />
      <el-table-column label="月份" align="center" prop="month" />
      <el-table-column label="数据周期" align="center" prop="dataCycle" />
      <el-table-column label="测评类型" align="center" prop="assessmentType" />
      <el-table-column label="客户号码" align="center" prop="customerNumber" />
      <el-table-column label="地市" align="center" prop="city" />
      <el-table-column label="区县" align="center" prop="district" />
      <el-table-column label="运营商" align="center" prop="carrier" />
      <el-table-column label="预期质量" align="center" prop="expectedQuality" />
      <el-table-column label="上网质量" align="center" prop="internetQuality" />
      <el-table-column label="宣传推广" align="center" prop="promotion" />
      <el-table-column label="业务规则" align="center" prop="serviceRules" />
      <el-table-column label="明白消费" align="center" prop="transparentConsumption" />
      <el-table-column label="渠道服务" align="center" prop="channelService" />
      <el-table-column label="去过营业厅 (1:是, 0:否)" align="center" prop="visitedServiceHall" />
      <el-table-column label="打过客服热线 (1:是, 0:否)" align="center" prop="calledCustomerService" />
      <el-table-column label="用过电子渠道 (1:是, 0:否)" align="center" prop="usedElectronicChannel" />
      <el-table-column label="是否使用 (1:是, 0:否)" align="center" prop="isUsed" />
      <el-table-column label="营业厅评分" align="center" prop="serviceHallScore" />
      <el-table-column label="热线评分" align="center" prop="hotlineScore" />
      <el-table-column label="电子渠道评分" align="center" prop="electronicChannelScore" />
      <el-table-column label="装维评分" align="center" prop="maintenanceScore" />
      <el-table-column label="总体感知" align="center" prop="overallPerception" />
      <el-table-column label="净推荐值" align="center" prop="nps" />
      <el-table-column label="投诉感知" align="center" prop="complaintPerception" />
      <el-table-column label="网络质量方面 (1:是, 0:否)" align="center" prop="networkIssue" />
      <el-table-column label="宣传营销方面 (1:是, 0:否)" align="center" prop="marketingIssue" />
      <el-table-column label="渠道服务方面 (1:是, 0:否)" align="center" prop="channelIssue" />
      <el-table-column label="装维服务方面 (1:是, 0:否)" align="center" prop="maintenanceIssue" />
      <el-table-column label="其他 (1:是, 0:否)" align="center" prop="otherIssue" />
      <el-table-column label="其他，记录内容" align="center" prop="otherContent" />
      <el-table-column label="没有投诉过 (1:是, 0:否)" align="center" prop="noComplaint" />
      <el-table-column label="投诉满意度" align="center" prop="complaintSatisfaction" />
      <el-table-column label="主要不满意的地方" align="center" prop="dissatisfactionDetail" />
      <el-table-column label="客户是否表示以后不愿意接到外呼电话 (1:是, 0:否)" align="center" prop="unwillingToReceiveCall" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:TelecomBroadbandSatisfaction:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:TelecomBroadbandSatisfaction:remove']"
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

    <!-- 添加或修改电信宽带客户满意度测评数据对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="季度" prop="quarter">
          <el-input v-model="form.quarter" placeholder="请输入季度" />
        </el-form-item>
        <el-form-item label="月份" prop="month">
          <el-input v-model="form.month" placeholder="请输入月份" />
        </el-form-item>
        <el-form-item label="数据周期" prop="dataCycle">
          <el-input v-model="form.dataCycle" placeholder="请输入数据周期" />
        </el-form-item>
        <el-form-item label="客户号码" prop="customerNumber">
          <el-input v-model="form.customerNumber" placeholder="请输入客户号码" />
        </el-form-item>
        <el-form-item label="地市" prop="city">
          <el-input v-model="form.city" placeholder="请输入地市" />
        </el-form-item>
        <el-form-item label="区县" prop="district">
          <el-input v-model="form.district" placeholder="请输入区县" />
        </el-form-item>
        <el-form-item label="运营商" prop="carrier">
          <el-input v-model="form.carrier" placeholder="请输入运营商" />
        </el-form-item>
        <el-form-item label="预期质量" prop="expectedQuality">
          <el-input v-model="form.expectedQuality" placeholder="请输入预期质量" />
        </el-form-item>
        <el-form-item label="上网质量" prop="internetQuality">
          <el-input v-model="form.internetQuality" placeholder="请输入上网质量" />
        </el-form-item>
        <el-form-item label="宣传推广" prop="promotion">
          <el-input v-model="form.promotion" placeholder="请输入宣传推广" />
        </el-form-item>
        <el-form-item label="业务规则" prop="serviceRules">
          <el-input v-model="form.serviceRules" placeholder="请输入业务规则" />
        </el-form-item>
        <el-form-item label="明白消费" prop="transparentConsumption">
          <el-input v-model="form.transparentConsumption" placeholder="请输入明白消费" />
        </el-form-item>
        <el-form-item label="渠道服务" prop="channelService">
          <el-input v-model="form.channelService" placeholder="请输入渠道服务" />
        </el-form-item>
        <el-form-item label="去过营业厅 (1:是, 0:否)" prop="visitedServiceHall">
          <el-input v-model="form.visitedServiceHall" placeholder="请输入去过营业厅 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="打过客服热线 (1:是, 0:否)" prop="calledCustomerService">
          <el-input v-model="form.calledCustomerService" placeholder="请输入打过客服热线 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="用过电子渠道 (1:是, 0:否)" prop="usedElectronicChannel">
          <el-input v-model="form.usedElectronicChannel" placeholder="请输入用过电子渠道 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="是否使用 (1:是, 0:否)" prop="isUsed">
          <el-input v-model="form.isUsed" placeholder="请输入是否使用 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="营业厅评分" prop="serviceHallScore">
          <el-input v-model="form.serviceHallScore" placeholder="请输入营业厅评分" />
        </el-form-item>
        <el-form-item label="热线评分" prop="hotlineScore">
          <el-input v-model="form.hotlineScore" placeholder="请输入热线评分" />
        </el-form-item>
        <el-form-item label="电子渠道评分" prop="electronicChannelScore">
          <el-input v-model="form.electronicChannelScore" placeholder="请输入电子渠道评分" />
        </el-form-item>
        <el-form-item label="装维评分" prop="maintenanceScore">
          <el-input v-model="form.maintenanceScore" placeholder="请输入装维评分" />
        </el-form-item>
        <el-form-item label="总体感知" prop="overallPerception">
          <el-input v-model="form.overallPerception" placeholder="请输入总体感知" />
        </el-form-item>
        <el-form-item label="净推荐值" prop="nps">
          <el-input v-model="form.nps" placeholder="请输入净推荐值" />
        </el-form-item>
        <el-form-item label="投诉感知" prop="complaintPerception">
          <el-input v-model="form.complaintPerception" placeholder="请输入投诉感知" />
        </el-form-item>
        <el-form-item label="网络质量方面 (1:是, 0:否)" prop="networkIssue">
          <el-input v-model="form.networkIssue" placeholder="请输入网络质量方面 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="宣传营销方面 (1:是, 0:否)" prop="marketingIssue">
          <el-input v-model="form.marketingIssue" placeholder="请输入宣传营销方面 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="渠道服务方面 (1:是, 0:否)" prop="channelIssue">
          <el-input v-model="form.channelIssue" placeholder="请输入渠道服务方面 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="装维服务方面 (1:是, 0:否)" prop="maintenanceIssue">
          <el-input v-model="form.maintenanceIssue" placeholder="请输入装维服务方面 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="其他 (1:是, 0:否)" prop="otherIssue">
          <el-input v-model="form.otherIssue" placeholder="请输入其他 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="其他，记录内容">
          <editor v-model="form.otherContent" :min-height="192"/>
        </el-form-item>
        <el-form-item label="没有投诉过 (1:是, 0:否)" prop="noComplaint">
          <el-input v-model="form.noComplaint" placeholder="请输入没有投诉过 (1:是, 0:否)" />
        </el-form-item>
        <el-form-item label="投诉满意度" prop="complaintSatisfaction">
          <el-input v-model="form.complaintSatisfaction" placeholder="请输入投诉满意度" />
        </el-form-item>
        <el-form-item label="主要不满意的地方" prop="dissatisfactionDetail">
          <el-input v-model="form.dissatisfactionDetail" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="客户是否表示以后不愿意接到外呼电话 (1:是, 0:否)" prop="unwillingToReceiveCall">
          <el-input v-model="form.unwillingToReceiveCall" placeholder="请输入客户是否表示以后不愿意接到外呼电话 (1:是, 0:否)" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  
  
      <!-- 2025-07-27 添加用户导入对话框 -->
    <el-dialog :title="upload.title" :visible.sync="upload.open" width="400px" append-to-body>
      <el-upload
        ref="upload"
        :limit="1"
        accept=".xlsx, .xls"
        :headers="upload.headers"
        :action="upload.url + '?updateSupport=' + upload.updateSupport"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <div class="el-upload__tip text-center" slot="tip">
          <div class="el-upload__tip" slot="tip">
            <el-checkbox v-model="upload.updateSupport" /> 是否更新已经存在的电信宽带客户满意度测评数据数据
          </div>
          <span>仅允许导入xls、xlsx格式文件。</span>
          <el-link type="primary" :underline="false" style="font-size:12px;vertical-align: baseline;" @click="importTemplate">下载模板</el-link>
        </div>
      </el-upload>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFileForm">确 定</el-button>
        <el-button @click="upload.open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listTelecomBroadbandSatisfaction, getTelecomBroadbandSatisfaction, delTelecomBroadbandSatisfaction, addTelecomBroadbandSatisfaction, updateTelecomBroadbandSatisfaction } from "@/api/system/TelecomBroadbandSatisfaction";
import { getToken } from "@/utils/auth";
export default {
  name: "TelecomBroadbandSatisfaction",
  data() {
    return {
    // 用户导入参数
      upload: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: "",
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: { Authorization: "Bearer " + getToken() },
        // 上传的地址
        url: process.env.VUE_APP_BASE_API + "/system/TelecomBroadbandSatisfaction/importData"
      },
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 电信宽带客户满意度测评数据表格数据
      TelecomBroadbandSatisfactionList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        quarter: null,
        month: null,
        dataCycle: null,
        assessmentType: null,
        customerNumber: null,
        city: null,
        district: null,
        carrier: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询电信宽带客户满意度测评数据列表 */
    getList() {
      this.loading = true;
      listTelecomBroadbandSatisfaction(this.queryParams).then(response => {
        this.TelecomBroadbandSatisfactionList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        quarter: null,
        month: null,
        dataCycle: null,
        assessmentType: null,
        customerNumber: null,
        city: null,
        district: null,
        carrier: null,
        expectedQuality: null,
        internetQuality: null,
        promotion: null,
        serviceRules: null,
        transparentConsumption: null,
        channelService: null,
        visitedServiceHall: null,
        calledCustomerService: null,
        usedElectronicChannel: null,
        isUsed: null,
        serviceHallScore: null,
        hotlineScore: null,
        electronicChannelScore: null,
        maintenanceScore: null,
        overallPerception: null,
        nps: null,
        complaintPerception: null,
        networkIssue: null,
        marketingIssue: null,
        channelIssue: null,
        maintenanceIssue: null,
        otherIssue: null,
        otherContent: null,
        noComplaint: null,
        complaintSatisfaction: null,
        dissatisfactionDetail: null,
        unwillingToReceiveCall: null,
        createTime: null,
        updateTime: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加电信宽带客户满意度测评数据";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getTelecomBroadbandSatisfaction(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改电信宽带客户满意度测评数据";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateTelecomBroadbandSatisfaction(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addTelecomBroadbandSatisfaction(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除电信宽带客户满意度测评数据编号为"' + ids + '"的数据项？').then(function() {
        return delTelecomBroadbandSatisfaction(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/TelecomBroadbandSatisfaction/export', {
        ...this.queryParams
      }, `TelecomBroadbandSatisfaction_${new Date().getTime()}.xlsx`)
    },
    
    /** 2025-07-27 添加导入功能 */
        /** 导入按钮操作 */
    handleImport() {
      this.upload.title = "用户导入";
      this.upload.open = true;
    },
    /** 下载模板操作 */
    importTemplate() {
      this.download('system/TelecomBroadbandSatisfaction/importTemplate', {}, `电信宽带客户满意度测评数据模板.xlsx`);
    },
    // 文件上传中处理
    handleFileUploadProgress(event, file, fileList) {
      this.upload.isUploading = true;
    },
    // 文件上传成功处理
    handleFileSuccess(response, file, fileList) {
      this.upload.open = false;
      this.upload.isUploading = false;
      this.$refs.upload.clearFiles();
      this.$alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + "</div>", "导入结果", { dangerouslyUseHTMLString: true });
      this.getList();
    },
    // 提交上传文件
    submitFileForm() {
      this.$refs.upload.submit();
    }
    
  }
};
</script>
