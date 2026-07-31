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
      <el-form-item label="数据周期" prop="dataPeriod">
        <el-input
          v-model="queryParams.dataPeriod"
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
      <el-form-item label="原始区县" prop="originalCounty">
        <el-input
          v-model="queryParams.originalCounty"
          placeholder="请输入原始区县"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="调整后区县" prop="adjustedCounty">
        <el-input
          v-model="queryParams.adjustedCounty"
          placeholder="请输入调整后区县"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运营商" prop="operator">
        <el-input
          v-model="queryParams.operator"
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
          v-hasPermi="['system:ydbroadband:add']"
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
          v-hasPermi="['system:ydbroadband:edit']"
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
          v-hasPermi="['system:ydbroadband:remove']"
        >删除</el-button>
      </el-col>
      
       <el-col :span="1.5">
        <el-button
          type="info"
          plain
          icon="el-icon-upload2"
          size="mini"
          @click="handleImport"
          v-hasPermi="['system:ydbroadband:import']"
        >导入</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:ydbroadband:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ydbroadbandList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="季度" align="center" prop="quarter" />
      <el-table-column label="月份" align="center" prop="month" />
      <el-table-column label="数据周期" align="center" prop="dataPeriod" />
      <el-table-column label="测评类型" align="center" prop="evaluationType" />
      <el-table-column label="客户号码" align="center" prop="customerNumber" />
      <el-table-column label="地市" align="center" prop="city" />
      <el-table-column label="原始区县" align="center" prop="originalCounty" />
      <el-table-column label="调整后区县" align="center" prop="adjustedCounty" />
      <el-table-column label="运营商" align="center" prop="operator" />
      <el-table-column label="是否中高端客户" align="center" prop="isHighEnd" />
      <el-table-column label="是否集客" align="center" prop="isCollective" />
      <el-table-column label="是否本地市集客" align="center" prop="isLocalCollective" />
      <el-table-column label="集团归属" align="center" prop="groupAffiliation" />
      <el-table-column label="集团归属区县" align="center" prop="groupCounty" />
      <el-table-column label="集团名称" align="center" prop="groupName" />
      <el-table-column label="集团编码" align="center" prop="groupCode" />
      <el-table-column label="是否13N" align="center" prop="is13n" />
      <el-table-column label="预期质量评分" align="center" prop="expectedQuality" />
      <el-table-column label="上网质量评分" align="center" prop="internetQuality" />
      <el-table-column label="宣传推广评分" align="center" prop="promotion" />
      <el-table-column label="业务规则评分" align="center" prop="businessRules" />
      <el-table-column label="明白消费评分" align="center" prop="clearConsumption" />
      <el-table-column label="渠道服务评分" align="center" prop="channelService" />
      <el-table-column label="去过营业厅" align="center" prop="visitedBusinessHall" />
      <el-table-column label="打过客服热线" align="center" prop="calledCustomerService" />
      <el-table-column label="用过电子渠道" align="center" prop="usedDigitalChannel" />
      <el-table-column label="是否使用" align="center" prop="isUsed" />
      <el-table-column label="营业厅评分" align="center" prop="businessHallScore" />
      <el-table-column label="热线评分" align="center" prop="hotlineScore" />
      <el-table-column label="电子渠道评分" align="center" prop="digitalChannelScore" />
      <el-table-column label="装维评分" align="center" prop="installationMaintenanceScore" />
      <el-table-column label="总体感知评分" align="center" prop="overallPerception" />
      <el-table-column label="宽带账号" align="center" prop="broadbandAccount" />
      <el-table-column label="平均分" align="center" prop="averageScore" />
      <el-table-column label="服务中心" align="center" prop="serviceCenter" />
      <el-table-column label="友好客户区县" align="center" prop="friendlyCustomerCounty" />
      <el-table-column label="友好客户上报人" align="center" prop="friendlyCustomerReporter" />
      <el-table-column label="上报人属性" align="center" prop="reporterAttribute" />
      <el-table-column label="渠道触点区县" align="center" prop="channelContactCounty" />
      <el-table-column label="渠道触点人工号" align="center" prop="channelContactEmployeeId" />
      <el-table-column label="渠道触点人姓名" align="center" prop="channelContactName" />
      <el-table-column label="触点时间" align="center" prop="contactTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.contactTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="办理业务" align="center" prop="handledBusiness" />
      <el-table-column label="装维触点" align="center" prop="installationContact" />
      <el-table-column label="装维触点人" align="center" prop="installationContactPerson" />
      <el-table-column label="装维触点时间" align="center" prop="installationContactTime" />
      <el-table-column label="带宽" align="center" prop="bandwidth" />
      <el-table-column label="宽带属性" align="center" prop="broadbandAttribute" />
      <el-table-column label="是否校园" align="center" prop="isCampus" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:ydbroadband:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:ydbroadband:remove']"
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

    <!-- 添加或修改移动宽带业务客户满意度调查数据对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="季度" prop="quarter">
          <el-input v-model="form.quarter" placeholder="请输入季度" />
        </el-form-item>
        <el-form-item label="月份" prop="month">
          <el-input v-model="form.month" placeholder="请输入月份" />
        </el-form-item>
        <el-form-item label="数据周期" prop="dataPeriod">
          <el-input v-model="form.dataPeriod" placeholder="请输入数据周期" />
        </el-form-item>
        <el-form-item label="客户号码" prop="customerNumber">
          <el-input v-model="form.customerNumber" placeholder="请输入客户号码" />
        </el-form-item>
        <el-form-item label="地市" prop="city">
          <el-input v-model="form.city" placeholder="请输入地市" />
        </el-form-item>
        <el-form-item label="原始区县" prop="originalCounty">
          <el-input v-model="form.originalCounty" placeholder="请输入原始区县" />
        </el-form-item>
        <el-form-item label="调整后区县" prop="adjustedCounty">
          <el-input v-model="form.adjustedCounty" placeholder="请输入调整后区县" />
        </el-form-item>
        <el-form-item label="运营商" prop="operator">
          <el-input v-model="form.operator" placeholder="请输入运营商" />
        </el-form-item>
        <el-form-item label="是否中高端客户" prop="isHighEnd">
          <el-input v-model="form.isHighEnd" placeholder="请输入是否中高端客户" />
        </el-form-item>
        <el-form-item label="是否集客" prop="isCollective">
          <el-input v-model="form.isCollective" placeholder="请输入是否集客" />
        </el-form-item>
        <el-form-item label="是否本地市集客" prop="isLocalCollective">
          <el-input v-model="form.isLocalCollective" placeholder="请输入是否本地市集客" />
        </el-form-item>
        <el-form-item label="集团归属" prop="groupAffiliation">
          <el-input v-model="form.groupAffiliation" placeholder="请输入集团归属" />
        </el-form-item>
        <el-form-item label="集团归属区县" prop="groupCounty">
          <el-input v-model="form.groupCounty" placeholder="请输入集团归属区县" />
        </el-form-item>
        <el-form-item label="集团名称" prop="groupName">
          <el-input v-model="form.groupName" placeholder="请输入集团名称" />
        </el-form-item>
        <el-form-item label="集团编码" prop="groupCode">
          <el-input v-model="form.groupCode" placeholder="请输入集团编码" />
        </el-form-item>
        <el-form-item label="是否13N" prop="is13n">
          <el-input v-model="form.is13n" placeholder="请输入是否13N" />
        </el-form-item>
        <el-form-item label="预期质量评分" prop="expectedQuality">
          <el-input v-model="form.expectedQuality" placeholder="请输入预期质量评分" />
        </el-form-item>
        <el-form-item label="上网质量评分" prop="internetQuality">
          <el-input v-model="form.internetQuality" placeholder="请输入上网质量评分" />
        </el-form-item>
        <el-form-item label="宣传推广评分" prop="promotion">
          <el-input v-model="form.promotion" placeholder="请输入宣传推广评分" />
        </el-form-item>
        <el-form-item label="业务规则评分" prop="businessRules">
          <el-input v-model="form.businessRules" placeholder="请输入业务规则评分" />
        </el-form-item>
        <el-form-item label="明白消费评分" prop="clearConsumption">
          <el-input v-model="form.clearConsumption" placeholder="请输入明白消费评分" />
        </el-form-item>
        <el-form-item label="渠道服务评分" prop="channelService">
          <el-input v-model="form.channelService" placeholder="请输入渠道服务评分" />
        </el-form-item>
        <el-form-item label="去过营业厅" prop="visitedBusinessHall">
          <el-input v-model="form.visitedBusinessHall" placeholder="请输入去过营业厅" />
        </el-form-item>
        <el-form-item label="打过客服热线" prop="calledCustomerService">
          <el-input v-model="form.calledCustomerService" placeholder="请输入打过客服热线" />
        </el-form-item>
        <el-form-item label="用过电子渠道" prop="usedDigitalChannel">
          <el-input v-model="form.usedDigitalChannel" placeholder="请输入用过电子渠道" />
        </el-form-item>
        <el-form-item label="是否使用" prop="isUsed">
          <el-input v-model="form.isUsed" placeholder="请输入是否使用" />
        </el-form-item>
        <el-form-item label="营业厅评分" prop="businessHallScore">
          <el-input v-model="form.businessHallScore" placeholder="请输入营业厅评分" />
        </el-form-item>
        <el-form-item label="热线评分" prop="hotlineScore">
          <el-input v-model="form.hotlineScore" placeholder="请输入热线评分" />
        </el-form-item>
        <el-form-item label="电子渠道评分" prop="digitalChannelScore">
          <el-input v-model="form.digitalChannelScore" placeholder="请输入电子渠道评分" />
        </el-form-item>
        <el-form-item label="装维评分" prop="installationMaintenanceScore">
          <el-input v-model="form.installationMaintenanceScore" placeholder="请输入装维评分" />
        </el-form-item>
        <el-form-item label="总体感知评分" prop="overallPerception">
          <el-input v-model="form.overallPerception" placeholder="请输入总体感知评分" />
        </el-form-item>
        <el-form-item label="宽带账号" prop="broadbandAccount">
          <el-input v-model="form.broadbandAccount" placeholder="请输入宽带账号" />
        </el-form-item>
        <el-form-item label="平均分" prop="averageScore">
          <el-input v-model="form.averageScore" placeholder="请输入平均分" />
        </el-form-item>
        <el-form-item label="服务中心" prop="serviceCenter">
          <el-input v-model="form.serviceCenter" placeholder="请输入服务中心" />
        </el-form-item>
        <el-form-item label="友好客户区县" prop="friendlyCustomerCounty">
          <el-input v-model="form.friendlyCustomerCounty" placeholder="请输入友好客户区县" />
        </el-form-item>
        <el-form-item label="友好客户上报人" prop="friendlyCustomerReporter">
          <el-input v-model="form.friendlyCustomerReporter" placeholder="请输入友好客户上报人" />
        </el-form-item>
        <el-form-item label="上报人属性" prop="reporterAttribute">
          <el-input v-model="form.reporterAttribute" placeholder="请输入上报人属性" />
        </el-form-item>
        <el-form-item label="渠道触点区县" prop="channelContactCounty">
          <el-input v-model="form.channelContactCounty" placeholder="请输入渠道触点区县" />
        </el-form-item>
        <el-form-item label="渠道触点人工号" prop="channelContactEmployeeId">
          <el-input v-model="form.channelContactEmployeeId" placeholder="请输入渠道触点人工号" />
        </el-form-item>
        <el-form-item label="渠道触点人姓名" prop="channelContactName">
          <el-input v-model="form.channelContactName" placeholder="请输入渠道触点人姓名" />
        </el-form-item>
        <el-form-item label="触点时间" prop="contactTime">
          <el-date-picker clearable
            v-model="form.contactTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择触点时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="办理业务" prop="handledBusiness">
          <el-input v-model="form.handledBusiness" placeholder="请输入办理业务" />
        </el-form-item>
        <el-form-item label="装维触点" prop="installationContact">
          <el-input v-model="form.installationContact" placeholder="请输入装维触点" />
        </el-form-item>
        <el-form-item label="装维触点人" prop="installationContactPerson">
          <el-input v-model="form.installationContactPerson" placeholder="请输入装维触点人" />
        </el-form-item>
        <el-form-item label="装维触点时间" prop="installationContactTime">
          <el-input v-model="form.installationContactTime" placeholder="请输入装维触点时间" />
        </el-form-item>
        <el-form-item label="带宽" prop="bandwidth">
          <el-input v-model="form.bandwidth" placeholder="请输入带宽" />
        </el-form-item>
        <el-form-item label="宽带属性" prop="broadbandAttribute">
          <el-input v-model="form.broadbandAttribute" placeholder="请输入宽带属性" />
        </el-form-item>
        <el-form-item label="是否校园" prop="isCampus">
          <el-input v-model="form.isCampus" placeholder="请输入是否校园" />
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
            <el-checkbox v-model="upload.updateSupport" /> 是否更新已经存在的移动宽带业务客户满意度调查数据数据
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
import { listYdbroadband, getYdbroadband, delYdbroadband, addYdbroadband, updateYdbroadband } from "@/api/system/ydbroadband";
import { getToken } from "@/utils/auth";
export default {
  name: "Ydbroadband",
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
        url: process.env.VUE_APP_BASE_API + "/system/ydbroadband/importData"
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
      // 移动宽带业务客户满意度调查数据表格数据
      ydbroadbandList: [],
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
        dataPeriod: null,
        evaluationType: null,
        customerNumber: null,
        city: null,
        originalCounty: null,
        adjustedCounty: null,
        operator: null,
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
    /** 查询移动宽带业务客户满意度调查数据列表 */
    getList() {
      this.loading = true;
      listYdbroadband(this.queryParams).then(response => {
        this.ydbroadbandList = response.rows;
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
        dataPeriod: null,
        evaluationType: null,
        customerNumber: null,
        city: null,
        originalCounty: null,
        adjustedCounty: null,
        operator: null,
        isHighEnd: null,
        isCollective: null,
        isLocalCollective: null,
        groupAffiliation: null,
        groupCounty: null,
        groupName: null,
        groupCode: null,
        is13n: null,
        expectedQuality: null,
        internetQuality: null,
        promotion: null,
        businessRules: null,
        clearConsumption: null,
        channelService: null,
        visitedBusinessHall: null,
        calledCustomerService: null,
        usedDigitalChannel: null,
        isUsed: null,
        businessHallScore: null,
        hotlineScore: null,
        digitalChannelScore: null,
        installationMaintenanceScore: null,
        overallPerception: null,
        broadbandAccount: null,
        averageScore: null,
        serviceCenter: null,
        friendlyCustomerCounty: null,
        friendlyCustomerReporter: null,
        reporterAttribute: null,
        channelContactCounty: null,
        channelContactEmployeeId: null,
        channelContactName: null,
        contactTime: null,
        handledBusiness: null,
        installationContact: null,
        installationContactPerson: null,
        installationContactTime: null,
        bandwidth: null,
        broadbandAttribute: null,
        isCampus: null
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
      this.title = "添加移动宽带业务客户满意度调查数据";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getYdbroadband(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改移动宽带业务客户满意度调查数据";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateYdbroadband(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addYdbroadband(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除移动宽带业务客户满意度调查数据编号为"' + ids + '"的数据项？').then(function() {
        return delYdbroadband(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/ydbroadband/export', {
        ...this.queryParams
      }, `ydbroadband_${new Date().getTime()}.xlsx`)
    },
    
    /** 2025-07-27 添加导入功能 */
        /** 导入按钮操作 */
    handleImport() {
      this.upload.title = "用户导入";
      this.upload.open = true;
    },
    /** 下载模板操作 */
    importTemplate() {
      this.download('system/ydbroadband/importTemplate', {}, `移动宽带业务客户满意度调查数据模板.xlsx`);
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
