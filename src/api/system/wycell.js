import request from '@/utils/request'

// 查询常驻用户数据列表
export function listWycell(query) {
  return request({
    url: '/system/wycell/list',
    method: 'get',
    params: query
  })
}

// 查询常驻用户数据详细
export function getWycell(Id) {
  return request({
    url: '/system/wycell/' + Id,
    method: 'get'
  })
}

// 新增常驻用户数据
export function addWycell(data) {
  return request({
    url: '/system/wycell',
    method: 'post',
    data: data
  })
}

// 修改常驻用户数据
export function updateWycell(data) {
  return request({
    url: '/system/wycell',
    method: 'put',
    data: data
  })
}

// 删除常驻用户数据
export function delWycell(Id) {
  return request({
    url: '/system/wycell/' + Id,
    method: 'delete'
  })
}
