import request from '@/utils/request'

// 查询【请填写功能名称】列表
export function listNeedreside(query) {
  return request({
    url: '/system/needreside/list',
    method: 'get',
    params: query
  })
}

// 查询【needresideTheme】列表
export function listNeedresideTheme() {
  return request({
    url: '/system/needreside/listTheme',
    method: 'get'    
  })
}

// 查询【请填写功能名称】详细
export function getNeedreside(ID) {
  return request({
    url: '/system/needreside/' + ID,
    method: 'get'
  })
}

// 新增【请填写功能名称】
export function addNeedreside(data) {
  return request({
    url: '/system/needreside',
    method: 'post',
    data: data
  })
}

// 修改【请填写功能名称】
export function updateNeedreside(data) {
  return request({
    url: '/system/needreside',
    method: 'put',
    data: data
  })
}

// 删除【请填写功能名称】
export function delNeedreside(ID) {
  return request({
    url: '/system/needreside/' + ID,
    method: 'delete'
  })
}
