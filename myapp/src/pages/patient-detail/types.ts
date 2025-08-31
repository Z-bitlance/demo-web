// 统一的Patient类型定义
export interface ManagementPlanItem {
  id: string;
  title: string;
  content: string;
  status: string;
}

export interface AbnormalRecord {
  id: string;
  type: string;
  description: string;
  level: string;
  time: string;
  status: string;
}

export interface MedicalRecord {
  id: string;
  type: string;
  date: string;
  content: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  department: string;
  status: string;
  riskLevel: string;
  diagnosis: string;
  admissionDate: string;
  dischargeDate: string;
  lastVisit: string;
  nextVisit: string;
  abnormalCount: number;
  complianceRate: number;
  healthData: {
    bloodPressure: { systolic: number; diastolic: number; status: string };
    heartRate: { value: number; status: string };
    bloodSugar: { value: number; status: string };
    weight: { value: number; status: string };
    sleepHours: { value: number; status: string };
  };
  abnormalRecords: AbnormalRecord[];
  managementPlan: {
    status: string;
    lastUpdated: string;
    items: ManagementPlanItem[];
  };
  medicalRecords: MedicalRecord[];
}
