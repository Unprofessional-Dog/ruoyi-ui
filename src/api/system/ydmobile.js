import request from '@/utils/request'

// 查询绵阳移动手机客户满意度测评数据列表
export function listYdmobile(query) {
  return request({
    url: '/system/ydmobile/list',
    method: 'get',
    params: query
  })
}

// 查询绵阳移动手机客户满意度测评数据详细
export function getYdmobile(quarter) {
  return request({
    url: '/system/ydmobile/' + quarter,
    method: 'get'
  })
}

// 新增绵阳移动手机客户满意度测评数据
export function addYdmobile(data) {
  return request({
    url: '/system/ydmobile',
    method: 'post',
    data: data
  })
}

// 修改绵阳移动手机客户满意度测评数据
export function updateYdmobile(data) {
  return request({
    url: '/system/ydmobile',
    method: 'put',
    data: data
  })
}

// 删除绵阳移动手机客户满意度测评数据
export function delYdmobile(quarter) {
  return request({
    url: '/system/ydmobile/' + quarter,
    method: 'delete'
  })
}
