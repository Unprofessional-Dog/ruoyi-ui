import request from '@/utils/request'

// 查询电信宽带客户满意度测评数据列表
export function listTelecomBroadbandSatisfaction(query) {
  return request({
    url: '/system/TelecomBroadbandSatisfaction/list',
    method: 'get',
    params: query
  })
}

// 查询电信宽带客户满意度测评数据详细
export function getTelecomBroadbandSatisfaction(id) {
  return request({
    url: '/system/TelecomBroadbandSatisfaction/' + id,
    method: 'get'
  })
}

// 新增电信宽带客户满意度测评数据
export function addTelecomBroadbandSatisfaction(data) {
  return request({
    url: '/system/TelecomBroadbandSatisfaction',
    method: 'post',
    data: data
  })
}

// 修改电信宽带客户满意度测评数据
export function updateTelecomBroadbandSatisfaction(data) {
  return request({
    url: '/system/TelecomBroadbandSatisfaction',
    method: 'put',
    data: data
  })
}

// 删除电信宽带客户满意度测评数据
export function delTelecomBroadbandSatisfaction(id) {
  return request({
    url: '/system/TelecomBroadbandSatisfaction/' + id,
    method: 'delete'
  })
}
