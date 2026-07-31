import request from '@/utils/request'

// 查询流程实例绑定的业务数据
export function getBindRecords(procInsId) {
  return request({
    url: '/flowable/biz/bindRecords/' + procInsId,
    method: 'get'
  })
}

// 查询草稿列表(通用，apiPath 为各业务数据的接口路径，如 /biz/leave-apply)
export function listDraftData(apiPath, query) {
  return request({
    url: apiPath + '/draftList',
    method: 'get',
    params: query
  })
}

// 获取单条业务数据(通用)
export function getBizData(apiPath, id) {
  return request({
    url: apiPath + '/' + id,
    method: 'get'
  })
}

// 新增草稿(通用)
export function addBizData(apiPath, data) {
  return request({
    url: apiPath,
    method: 'post',
    data: data
  })
}

// 修改草稿(通用)
export function updateBizData(apiPath, data) {
  return request({
    url: apiPath,
    method: 'put',
    data: data
  })
}
