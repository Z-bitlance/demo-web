import { request } from '@umijs/max';
import type { MedicalInstitution } from './data.d';

/** 获取医疗机构列表 */
export async function queryInstitutions(params?: {
  current?: number;
  pageSize?: number;
  name?: string;
}) {
  return request<{
    data: MedicalInstitution[];
    total: number;
    success: boolean;
  }>('/api/medical-institutions', {
    method: 'GET',
    params,
  });
}

/** 获取医疗机构详情 */
export async function getInstitutionDetail(id: string) {
  return request<{
    data: MedicalInstitution;
    success: boolean;
  }>(`/api/medical-institutions/${id}`, {
    method: 'GET',
  });
}

/** 更新医疗机构信息 */
export async function updateInstitution(id: string, data: Partial<MedicalInstitution>) {
  return request<{
    data: MedicalInstitution;
    success: boolean;
  }>(`/api/medical-institutions/${id}`, {
    method: 'PUT',
    data,
  });
}
