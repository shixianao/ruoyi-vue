import request from '@/utils/request'

// 查询测试单列表
export function listDemoRoute(query) {
  return request({
    url: '/demo/demoRoute/list',
    method: 'get',
    params: query
  })
}

// 查询测试单详细
export function getDemoRoute(id) {
  return request({
    url: '/demo/demoRoute/' + id,
    method: 'get'
  })
}

// 新增测试单
export function addDemoRoute(data) {
  return request({
    url: '/demo/demoRoute',
    method: 'post',
    data: data
  })
}

// 修改测试单
export function updateDemoRoute(data) {
  return request({
    url: '/demo/demoRoute',
    method: 'put',
    data: data
  })
}

// 变更测试单
export function changeDemoRoute(data) {
  return request({
    url: '/demo/demoRoute/change',
    method: 'put',
    data: data
  })
}


// 删除测试单
export function delDemoRoute(id) {
  return request({
    url: '/demo/demoRoute/' + id,
    method: 'delete'
  })
}

// 导出测试单
export function exportDemoRoute(query) {
  return request({
    url: '/demo/demoRoute/export',
    method: 'get',
    params: query
  })
}