<template>
  <div class="app-container home">
   
    <el-row :gutter="20">
      <el-col
        :xs="6"
        :sm="6"
        :md="6"
        :lg="6">
        <div class="selection-content" >
          <el-input
            v-model="searchKeyword"
            size="mini"
            style="width: 150px;"
            clearable
            placeholder="请输入关注地"
            @input="handleInput"
            @keyup.enter="handleInput"
          >
         
          </el-input>
      
      <!-- 搜索结果下拉列表 -->
      <div v-if="suggestions&&suggestions.length > 0" class="suggestion-list">
        <div
          v-for="item in suggestions"
          :key="item.id"
          class="suggestion-item"
          @click="selectPlace(item)"
        >
          <div class="suggestion-name">{{ item.name }}</div>
          <div class="suggestion-address">{{ item.district }}</div>
        </div>
      </div>
      </div>
        </el-col>
      <el-col :xs="6" :sm="6" :md="6" :lg="8">
        <span class="heat-map-title">返乡作战地图</span>
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="3">         
          <div class="selection-content">
            <el-select v-model="categoryData" 
            placeholder="请选择数据类型" 
            size="mini" 
            style="width: 150px;"
            @change="handleSelectionChange">
              <el-option label="号码常驻聚集" value="1"></el-option>
              <el-option label="个性主题地图" value="2"></el-option>
            </el-select>            
          </div>        
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="3">         
          <div class="selection-content">
            <el-select v-model="themeData" 
            placeholder="请选择数据源" 
            size="mini" 
            style="width: 150px;"
            @change="handleDataSourceChange">
              <el-option 
                v-for="item in themeMapCategories" 
                :key="item" 
                :label="item" 
                :value="item"
              ></el-option>
            </el-select>            
          </div>        
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="3"> 
        <div class="selection-content">
          <el-input-number size="mini" style="width: 150px;" v-model="num" :step="1" @change="changeCount"/>
        </div>
      </el-col>
    </el-row>

  
    
    <el-divider />
    <el-card class="box-card-map">
      <HeatMap ref="heatMapRef" :initialValue="num"></HeatMap>
    </el-card>
  </div>
</template>

<script>
import HeatMap from "@/components/HeatMap/HeatMap.vue";
import {listNeedresideTheme} from "@/api/system/needreside";
import {listReliTheme,listReli} from "@/api/system/reli";
import {listResideview} from "@/api/system/resideview";
import { debounce } from 'lodash'
// import { Search} from '@element-plus/icons-vue'
export default {
  components: {
    HeatMap
  },
  name: "index",  
  data() {
    return {
      num: 20,
      searchKeyword: '',
      suggestions :[],
      categoryData: '',
      themeData: '', // 当前选择的值
      themeNumberResidentData: [], // 号码常驻聚集数据
      themeMapCategories: [] // 主题地图类别数据
    }
  },
  methods: {
    // 选择变化时触发
    handleSelectionChange(value) {
      if (value === '1') {
        this.fetchNeedResidentTheme();
      } else if (value === '2') {
        this.fetchReliTheme();
      }
    },
    changeCount(currentValue){
      
      console.log('num:', this.num);
    },

    handleDataSourceChange(value) {
      if (this.categoryData==='2') {
        
      console.log('categoryData:', this.categoryData); 
      listReli({theme: value,pageSize: 10000,}).then(response => {
        const data = response.rows;
        console.log('listReli:', response);        
        this.$refs.heatMapRef.setHeatMapData(data);        
      }).catch(error => {
        console.error('listReli:', error);
        this.$message.error('获取数据失败');
      });}else{
        listResideview({theme: value,pageSize: 10000,}).then(response => {
        const data = response.rows;
        console.log('listResideview:', response);        
        this.$refs.heatMapRef.setHeatMapData(data);        
      }).catch(error => {
        console.error('listResideview:', error);
        this.$message.error('获取数据失败');
      });
      }
      
    },
    
    // 获取号码常驻聚集数据
    async fetchNeedResidentTheme() {
      try {
        console.log('开始获取号码常驻聚集数据...');
        
        // 调用 API
        const response = await listNeedresideTheme();
        
        if (response.total>0) {
          const result = response.rows.map(item => item.theme);
          
          this.themeMapCategories = result;
        }
        
      } catch (error) {
        console.error('获取号码常驻聚集数据失败:', error);
        // 可以显示错误提示
        this.$message.error('获取数据失败');
      }
    },
    
    // 获取主题地图类别
    async fetchReliTheme() {
      try {
        console.log('开始获取主题地图类别...');
        
        // 调用 API
        const response = await listReliTheme();

        if (response.total>0) {
          const result = response.rows.map(item => item.theme);
          console.log(result);
          this.themeMapCategories = result;
        }
        
        
        
        
      } catch (error) {
        console.error('获取主题地图类别失败:', error);
        this.$message.error('获取数据失败');
      }
    },


    handleInput: debounce(function() {
      console.error('autoSearch:');
      if (!this.searchKeyword.trim() ) {
        this.suggestions = []
        return
      }
      
      this.$refs.heatMapRef.autosearch(this.searchKeyword).then((result) =>
       {
        console.error('搜索地点失败:', result);
        this.suggestions = result.tips.filter(tip => tip.location);
      }).catch((error) => {
        console.error('搜索地点失败:', error);
        this.$message.error('搜索地点失败');
      });
    }, 300),

    handleSearch() {      
      if (this.searchKeyword.trim() === '') {
        this.suggestions = [];
        return;
      }
      this.$refs.heatMapRef.searchPlace(this.searchKeyword).then((result) => {
        this.suggestions = result.poiList.pois;
      }).catch((error) => {
        console.error('搜索地点失败:', error);
        this.$message.error('搜索地点失败');
      });
     
    },
    selectPlace(item) {
      this.searchKeyword = item.name;
      this.suggestions = [];
      if (!item.location) {
        this.$message.error('该地点没有位置信息');
        return;
      }
      this.$refs.heatMapRef.moveToLocation(item.location);
    }

  }
}
</script>


<style lang="scss" scoped>
.app-container.home {
  height: calc(100vh - 85px); /* 减去顶部导航栏的高度 */
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;

  /* 第一个el-row作为顶部区域 */
  .el-row:first-child {
    flex-shrink: 0;

    .update-log {
      margin: 15px;
    }
  }

  /* el-divider的样式 */
  .el-divider {
    flex-shrink: 0;
    margin: 5px 0;
  }

  /* 最后一个el-card作为地图区域 */
  .el-card:last-child {
    flex: 1;
    min-height: 0;
    margin: 0 15px 5px;

    &.box-card-map {
      height: 100%;

      ::v-deep .el-card__body {
        height: 100%;
        padding: 0;
      }
    }
  }

  .heat-map-title {
    margin: 10px 0 10px 0;
    text-align: right;
    display: block;
    font-family: "黑体", "SimHei", "Microsoft YaHei", sans-serif;
    font-size: 36px; /* 稍微大一点，更醒目 */
    font-weight: bold;
    color: #333;
    margin-bottom: 8px;
    text-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
  }

  .selection-content{
    margin-top: 20px;
    height: 30px;
    text-align: center;
  }

  .suggestion-list {
  position: relative;  
  max-height: 300px;
  overflow-y: auto;
  margin-top: 10px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: white;
  opacity: 0.5;
  z-index: 99999;
}

.suggestion-item {
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s;
}

.suggestion-item:hover {
  background-color: #f5f7fa;
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-name {
  font-weight: 500;
  color: #303133;
  font-size: 14px;
}

.suggestion-address {
  font-size: 12px;
  color: #909399;
  margin-top: 2px;
}
}
</style>

