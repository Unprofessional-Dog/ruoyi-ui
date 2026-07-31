import request from '@/utils/request'

// 查询常驻用户热力视图列表
export function listResideview(query) {
  return request({
    url: '/system/resideview/list',
    method: 'get',
    params: query
  })
}

// 查询常驻用户热力视图详细
export function getResideview(region) {
  return request({
    url: '/system/resideview/' + region,
    method: 'get'
  })
}

// 新增常驻用户热力视图
export function addResideview(data) {
  return request({
    url: '/system/resideview',
    method: 'post',
    data: data
  })
}

// 修改常驻用户热力视图
export function updateResideview(data) {
  return request({
    url: '/system/resideview',
    method: 'put',
    data: data
  })
}

// 删除常驻用户热力视图
export function delResideview(region) {
  return request({
    url: '/system/resideview/' + region,
    method: 'delete'
  })
}
