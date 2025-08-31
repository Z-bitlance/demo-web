export interface MedicalInstitution {
  id: string;
  name: string;
  department: string;
  address: string;
  phone: string;
  patientCount: number;
  staffCount: number;
  monthlyNewPatients: number;
  status: 'active' | 'inactive';
  createTime: string;
  updateTime: string;
}

export interface InstitutionStats {
  patientCount: number;
  staffCount: number;
  monthlyNewPatients: number;
  totalBeds: number;
  occupancyRate: number;
}

export interface InstitutionSelectorProps {
  institutions: MedicalInstitution[];
  selectedInstitution: MedicalInstitution;
  onSelect: (institution: MedicalInstitution) => void;
  loading?: boolean;
}

export interface MedicalInstitutionPageProps {
  className?: string;
}
