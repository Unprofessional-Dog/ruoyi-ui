import request from '@/utils/request'

const API_PATH = '/biz/leave-apply'

// 查询草稿列表
export function listLeaveApply(query) {
  return request({
    url: API_PATH + '/draftList',
    method: 'get',
    params: query
  })
}

// 获取单条详情
export function getLeaveApply(id) {
  return request({
    url: API_PATH + '/' + id,
    method: 'get'
  })
}

// 保存草稿
export function addLeaveApply(data) {
  return request({
    url: API_PATH,
    method: 'post',
    data: data
  })
}

// 修改草稿
export function updateLeaveApply(data) {
  return request({
    url: API_PATH,
    method: 'put',
    data: data
  })
}
