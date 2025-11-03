import request from '@/utils/request'

// 下载Excel模板
export function exportExcelTem(query) {
  return request({
    url: '/biz/common/download/excel/template',
    method: 'get',
    params: query
  })
}