import request from '@/utils/request'

// 查询电信手机客户满意度测评数据列表
export function listTelecomMobileSatisfaction(query) {
  return request({
    url: '/system/TelecomMobileSatisfaction/list',
    method: 'get',
    params: query
  })
}

// 查询电信手机客户满意度测评数据详细
export function getTelecomMobileSatisfaction(id) {
  return request({
    url: '/system/TelecomMobileSatisfaction/' + id,
    method: 'get'
  })
}

// 新增电信手机客户满意度测评数据
export function addTelecomMobileSatisfaction(data) {
  return request({
    url: '/system/TelecomMobileSatisfaction',
    method: 'post',
    data: data
  })
}

// 修改电信手机客户满意度测评数据
export function updateTelecomMobileSatisfaction(data) {
  return request({
    url: '/system/TelecomMobileSatisfaction',
    method: 'put',
    data: data
  })
}

// 删除电信手机客户满意度测评数据
export function delTelecomMobileSatisfaction(id) {
  return request({
    url: '/system/TelecomMobileSatisfaction/' + id,
    method: 'delete'
  })
}
