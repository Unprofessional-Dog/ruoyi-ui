import request from '@/utils/request'

// 查询自定义热力数据列表
export function listReli(query) {
  return request({
    url: '/system/reli/list',
    method: 'get',
    params: query
  })
}

// 查询自定义热力数据主题列表
export function listReliTheme() {
  return request({
    url: '/system/reli/listTheme',
    method: 'get'
  })
}

// 查询自定义热力数据详细
export function getReli(id) {
  return request({
    url: '/system/reli/' + id,
    method: 'get'
  })
}

// 新增自定义热力数据
export function addReli(data) {
  return request({
    url: '/system/reli',
    method: 'post',
    data: data
  })
}

// 修改自定义热力数据
export function updateReli(data) {
  return request({
    url: '/system/reli',
    method: 'put',
    data: data
  })
}

// 删除自定义热力数据
export function delReli(id) {
  return request({
    url: '/system/reli/' + id,
    method: 'delete'
  })
}
