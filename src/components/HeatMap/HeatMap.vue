<template>
    <div class="heat-map-container">
      <!-- 地图容器 -->
      <div id="map-container" class="map-container"></div>
      
      <!-- 图例 -->
      <div v-if="showLegend" id="legend" class="legend">
        <!-- <h4 style="margin:0 0 5px 0; color: #333;">热力强度</h4> -->
        <div id="gradient" class="gradient"></div>
        <div id="labels" class="labels">
          <span>5</span>
          <span>{{count}}</span>
        </div>
      </div>
      
      <!-- 控制面板 -->
      <!-- <div class="control-panel">
        <el-card shadow="hover">
          <div slot="header">
            <span>热力图控制</span>
          </div>
          <div class="control-content">
            <el-form label-width="80px" size="mini">
              <el-form-item label="半径大小">
                <el-slider v-model="radius" :min="10" :max="100" @change="updateHeatMap"></el-slider>
              </el-form-item>
              <el-form-item label="透明度">
                <el-slider v-model="opacity" :min="0" :max="1" :step="0.1" @change="updateHeatMap"></el-slider>
              </el-form-item>
              <el-form-item label="显示图例">
                <el-switch v-model="showLegend"></el-switch>
              </el-form-item>
              <el-form-item label="数据文件">
                <el-upload
                  class="upload-demo"
                  action="#"
                  :auto-upload="false"
                  :on-change="handleFileUpload"
                  :show-file-list="false"
                >
                  <el-button size="mini" type="primary">上传数据</el-button>
                  <div slot="tip" class="el-upload__tip">支持JSON格式数据文件</div>
                </el-upload>
              </el-form-item>
            </el-form>
          </div>
        </el-card>
      </div> -->
    </div>
  </template>
  
  <script>
  export default {
    name: 'HeatMap',
    props: {
      // 可以通过props传入初始数据
      initialValue : {
        type: Number,
        default: 10
      }
      
    },
    computed: {
    // 使用计算属性，这样当 initialValue 变化时会自动更新
    count() {
      return this.initialValue;
    }
  },
  watch: {
    // 监听 count 变化，执行相应操作
    count(newVal, oldVal) {
      console.log('count 值变化:', oldVal, '->', newVal);
      this.updateHeatMap();
    }
  },
    data() {
      return {
        //count:this.initialValue,
        map: null,
        heatmap: null,
        processedData: [],
        placeSearch: null,
        autoComplete: null,
        // 热力图配置
        radius: 5,
        opacity: 0.8,
        showLegend: true,
        gradientConfig: {
          0.1: 'white',
          0.65: 'rgb(117,211,248)',
          0.7: 'rgb(0, 255, 0)',
          0.9: '#ffea00',
          1.0: 'red'
        },
        // 热力图数据
        heatMapData: [],
        // 高德地图配置
        mapConfig: {
          key: process.env.VUE_APP_AMAP_KEY || 'ddab718c61637b8a0a83b8e65dd47252',
          zoom: 10,
          center: [104.7358333, 31.4846944]
        }
      }
    },
    mounted() {
      window._AMapSecurityConfig = {
        securityJsCode: "95717528db0443cacc93dab7b08a72d2"
      };
      this.loadAMapScript().then(() => {
        this.initMap()
        this.initHeatMap()
      })
    },
    beforeDestroy() {
      if (this.heatmap) {
        this.heatmap.setMap(null)
        this.heatmap = null
      }
      if (this.map) {
        this.map.destroy()
        this.map = null
      }
    },
    methods: {
      // 加载高德地图脚本
      loadAMapScript() {
        return new Promise((resolve, reject) => {
          if (window.AMap) {
            resolve()
            return
          }
          
          const script = document.createElement('script')
          script.src = `https://webapi.amap.com/maps?v=2.0&key=${this.mapConfig.key}`
          script.onload = resolve
          script.onerror = reject
          document.head.appendChild(script)
        })
      },
      
      // 初始化地图
      initMap() {
        this.map = new AMap.Map('map-container', {
          resizeEnable: true,
          zoom: this.mapConfig.zoom,
          center: this.mapConfig.center,
          mapStyle: 'amap://styles/normal',
          features: ['bg', 'road', 'building'],
        })
        
        // 添加地图控件
        //this.map.addControl(new AMap.Scale())
        //this.map.addControl(new AMap.ToolBar())
        
        // 监听地图缩放事件
        this.map.on('zoomchange', this.onMapZoom)

        AMap.plugin(['AMap.PlaceSearch','AMap.AutoComplete'], () => {
            this.placeSearch = new AMap.PlaceSearch({
              map: this.map,
              pageSize: 10,
              city:  '510700',
            })
            this.autoComplete = new AMap.AutoComplete({
              city: '510700',
            }); 
        });

          

      },


     
      
      // 初始化热力图
      initHeatMap() {
        // 加载热力图插件
        console.log('initHeatMap 被调用，数据:');
        this.map.plugin(['AMap.HeatMap'], () => {
          this.heatmap = new AMap.HeatMap(this.map, {
            radius: this.radius,
            opacity: [0, this.opacity],
            gradient: this.gradientConfig
          })
          
          // 如果有初始数据，则设置数据
          if (this.heatMapData.length > 0) {
            this.setHeatMapData(this.heatMapData)
          }
        })
        
        // 初始化图例
        this.createLegendGradient()
      },
      
      // 坐标转换函数 (WGS84 转 GCJ02)
      wgs84ToGcj02(lng, lat) {
        const a = 6378245.0
        const ee = 0.00669342162296594323
  
        function transformLat(x, y) {
          let ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x))
          ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0
          ret += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0
          ret += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0
          return ret
        }
  
        function transformLng(x, y) {
          let ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x))
          ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0
          ret += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0
          ret += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0
          return ret
        }
  
        let dLat = transformLat(lng - 105.0, lat - 35.0)
        let dLng = transformLng(lng - 105.0, lat - 35.0)
        const radLat = lat / 180.0 * Math.PI
        let magic = Math.sin(radLat)
        magic = 1 - ee * magic * magic
        const sqrtMagic = Math.sqrt(magic)
        dLat = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI)
        dLng = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI)
        return [lng + dLng, lat + dLat]
      },
      
      // 处理数据
      processData(data) {
        return data.map(item => {
          const [lng, lat] = this.wgs84ToGcj02(item.longitude, item.latitude)
          return {
            lng: parseFloat(lng.toFixed(5)),
            lat: parseFloat(lat.toFixed(5)),
            count: item.count || 1
          }
        })
      },
      
      // 设置热力图数据
      setHeatMapData(data) {
        
        if (!this.heatmap) return        
        this.processedData = this.processData(data)
        this.heatmap.setDataSet({
          data: this.processedData,
          max: this.count
        })
        
        // 如果有数据，自动调整地图视图
        //if (processedData.length > 0) {
         // this.fitToData(processedData)
       // }
      },
      
      // 根据数据调整地图视野
      fitToData(data) {
        const bounds = new AMap.Bounds()
        data.forEach(point => {
          bounds.extend([point.lng, point.lat])
        })
        this.map.setBounds(bounds)
      },
      
      // 更新热力图配置
      updateHeatMap() {
        if (!this.heatmap) return        
        this.heatmap.setOptions({          
          radius: this.radius,
          opacity: [0, this.opacity]
        })

       
        this.heatmap.setDataSet({
          data: this.processedData,
          max: this.count
        });
      
      },
      
      // 生成图例
      createLegendGradient() {
        const gradientDiv = document.getElementById('gradient')
        if (!gradientDiv) return
        
        const stops = Object.keys(this.gradientConfig).map(parseFloat).sort((a, b) => a - b)
        
        let gradientStr = 'linear-gradient(to right'
        stops.forEach(stop => {
          gradientStr += `, ${this.gradientConfig[stop]} ${stop * 100}%`
        })
        gradientStr += ')'
        
        gradientDiv.style.background = gradientStr
      },
      
      // 处理文件上传
      handleFileUpload(file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const data = JSON.parse(e.target.result)
            this.heatMapData = data
            this.setHeatMapData(data)
            this.$message.success('数据加载成功')
          } catch (error) {
            this.$message.error('数据格式错误')
          }
        }
        reader.readAsText(file.raw)
      },
      
      // 地图缩放事件
      onMapZoom() {
        // 可以根据缩放级别调整热力图半径
        const zoom = this.map.getZoom()
        console.log('当前max:', this.count)
        if (zoom < 8) {
          this.radius = 2
        } else if (zoom < 10) {
          this.radius = 5
        } else if (zoom < 13) {
          this.radius = 10
        } else {
          this.radius = 20
        }
        this.updateHeatMap()
      },
      
      // 加载示例数据
      loadSampleData() {
        // 这里可以添加从API获取数据的逻辑
        // 示例数据
        const sampleData = [
          { lng: 104.735, lat: 31.484, count: 10 },
          { lng: 104.745, lat: 31.494, count: 30 },
          { lng: 104.755, lat: 31.474, count: 50 },
          // 添加更多数据点...
        ]
        this.setHeatMapData(sampleData)
      },

      searchPlace(keyword) {
                    
          if (!this.placeSearch) {
            return Promise.reject(new Error('placeSearch 未初始化'));
          }
          
          return new Promise((resolve, reject) => {
           
            this.placeSearch.search(keyword, (status, result) => {             
              if (status === 'complete' && result) {
                resolve(result);
              } else {
                reject(new Error(`搜索失败，状态: ${status}`));
              }
            });
          });
      } ,

      autosearch(keyword) {
                    
        if (!this.autoComplete) {
          return Promise.reject(new Error('autoComplete 未初始化'));
        }
                    
          return new Promise((resolve, reject) => {
            
            this.autoComplete.search(keyword, (status, result) => {             
              if (status === 'complete' && result) {
                resolve(result);
              } else {
                reject(new Error(`搜索失败，状态: ${status}`));
              }
            });
          });
      },

      moveToLocation(location) {
        if (this.map) {
          this.map.setCenter(location);
          this.map.setZoom(15); // 可以根据需要调整缩放级别
        }
      }


               
        
     
    }

    


  }
  </script>
  
  <style lang="scss" scoped>
  .heat-map-container {
    position: relative;
    width: 100%;
    height: 100%;
  }
  
  .map-container {
    width: 100%;
    height: 100%;
  }
  
  .legend {
    position: absolute;
    bottom: 5px;
    left: 20px;
    background: rgba(255, 255, 255, 0.1);
    padding: 10px;
    border-radius: 5px;
    font-family: Arial;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
    z-index: 999;
    
    .gradient {
      height: 10px;
      width: 210px;
      margin: 5px 0;
      border: 1px solid #ccc;
    }
    
    .labels {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #666;
    }
  }
  
  .control-panel {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 300px;
    z-index: 999;
    
    .control-content {
      max-height: 400px;
      overflow-y: auto;
    }
  }
  
  .el-form-item {
    margin-bottom: 12px;
  }
  
  .upload-demo {
    ::v-deep .el-upload__tip {
      font-size: 12px;
      margin-top: 5px;
    }
  }
  </style>