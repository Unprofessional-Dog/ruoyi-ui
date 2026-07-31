import request from '@/utils/request'

// 查询移动宽带业务客户满意度调查数据列表
export function listYdbroadband(query) {
  return request({
    url: '/system/ydbroadband/list',
    method: 'get',
    params: query
  })
}

// 查询移动宽带业务客户满意度调查数据详细
export function getYdbroadband(quarter) {
  return request({
    url: '/system/ydbroadband/' + quarter,
    method: 'get'
  })
}

// 新增移动宽带业务客户满意度调查数据
export function addYdbroadband(data) {
  return request({
    url: '/system/ydbroadband',
    method: 'post',
    data: data
  })
}

// 修改移动宽带业务客户满意度调查数据
export function updateYdbroadband(data) {
  return request({
    url: '/system/ydbroadband',
    method: 'put',
    data: data
  })
}

// 删除移动宽带业务客户满意度调查数据
export function delYdbroadband(quarter) {
  return request({
    url: '/system/ydbroadband/' + quarter,
    method: 'delete'
  })
}
