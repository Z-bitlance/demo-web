import type { Request, Response } from 'express';
import type { MedicalInstitution } from './data.d';

// Mock数据 - 医疗机构列表
const mockInstitutions: MedicalInstitution[] = [
  {
    id: '1',
    name: '北京协和医院',
    department: '心内科',
    address: '北京市东城区东单帅府园1号',
    phone: '010-69156114',
    patientCount: 1256,
    staffCount: 45,
    monthlyNewPatients: 89,
    status: 'active',
    createTime: '2023-01-15T08:00:00.000Z',
    updateTime: '2024-12-20T10:30:00.000Z',
  },
  {
    id: '2',
    name: '上海中山医院',
    department: '心内科',
    address: '上海市徐汇区枫林路180号',
    phone: '021-64041990',
    patientCount: 987,
    staffCount: 38,
    monthlyNewPatients: 67,
    status: 'active',
    createTime: '2023-02-20T09:15:00.000Z',
    updateTime: '2024-12-19T14:20:00.000Z',
  },
  {
    id: '3',
    name: '广州中山大学附属第一医院',
    department: '心血管内科',
    address: '广州市越秀区中山二路58号',
    phone: '020-87755766',
    patientCount: 756,
    staffCount: 32,
    monthlyNewPatients: 45,
    status: 'active',
    createTime: '2023-03-10T11:00:00.000Z',
    updateTime: '2024-12-18T16:45:00.000Z',
  },
  {
    id: '4',
    name: '四川大学华西医院',
    department: '心内科',
    address: '四川省成都市武侯区国学巷37号',
    phone: '028-85422286',
    patientCount: 623,
    staffCount: 28,
    monthlyNewPatients: 38,
    status: 'active',
    createTime: '2023-04-05T13:30:00.000Z',
    updateTime: '2024-12-17T09:10:00.000Z',
  },
];

// 获取医疗机构列表
function getInstitutions(req: Request, res: Response) {
  const { current = 1, pageSize = 10, name } = req.query;
  
  let filteredInstitutions = mockInstitutions;
  
  // 按名称筛选
  if (name) {
    filteredInstitutions = mockInstitutions.filter(institution =>
      institution.name.includes(name as string) ||
      institution.department.includes(name as string)
    );
  }
  
  const start = (Number(current) - 1) * Number(pageSize);
  const end = start + Number(pageSize);
  const data = filteredInstitutions.slice(start, end);
  
  return res.json({
    data,
    total: filteredInstitutions.length,
    success: true,
    pageSize: Number(pageSize),
    current: Number(current),
  });
}

// 获取单个医疗机构详情
function getInstitutionDetail(req: Request, res: Response) {
  const { id } = req.params;
  const institution = mockInstitutions.find(item => item.id === id);
  
  if (!institution) {
    return res.status(404).json({
      success: false,
      errorMessage: '医疗机构不存在',
    });
  }
  
  return res.json({
    data: institution,
    success: true,
  });
}

// 更新医疗机构信息
function updateInstitution(req: Request, res: Response) {
  const { id } = req.params;
  const updateData = req.body;
  
  const index = mockInstitutions.findIndex(item => item.id === id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      errorMessage: '医疗机构不存在',
    });
  }
  
  mockInstitutions[index] = {
    ...mockInstitutions[index],
    ...updateData,
    updateTime: new Date().toISOString(),
  };
  
  return res.json({
    data: mockInstitutions[index],
    success: true,
  });
}

export default {
  'GET /api/medical-institutions': getInstitutions,
  'GET /api/medical-institutions/:id': getInstitutionDetail,
  'PUT /api/medical-institutions/:id': updateInstitution,
};
