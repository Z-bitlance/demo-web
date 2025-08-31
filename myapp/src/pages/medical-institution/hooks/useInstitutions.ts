import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { queryInstitutions } from '../service';
import type { MedicalInstitution } from '../data.d';

interface UseInstitutionsResult {
  institutions: MedicalInstitution[];
  selectedInstitution: MedicalInstitution | undefined;
  loading: boolean;
  error: string | null;
  selectInstitution: (institution: MedicalInstitution) => void;
  refreshInstitutions: () => Promise<void>;
}

export const useInstitutions = (): UseInstitutionsResult => {
  const [institutions, setInstitutions] = useState<MedicalInstitution[]>([]);
  const [selectedInstitution, setSelectedInstitution] = useState<MedicalInstitution>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInstitutions = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await queryInstitutions();
      if (response.success && response.data) {
        setInstitutions(response.data);
        // 默认选择第一个机构
        if (response.data.length > 0 && !selectedInstitution) {
          setSelectedInstitution(response.data[0]);
        }
      } else {
        throw new Error('获取机构列表失败');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '获取医疗机构列表失败';
      setError(errorMessage);
      message.error(errorMessage);
      console.error('Failed to fetch institutions:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedInstitution]);

  const selectInstitution = useCallback((institution: MedicalInstitution) => {
    setSelectedInstitution(institution);
    message.success(`已切换到 ${institution.name}${institution.department}`);
  }, []);

  const refreshInstitutions = useCallback(async () => {
    await fetchInstitutions();
  }, [fetchInstitutions]);

  useEffect(() => {
    fetchInstitutions();
  }, [fetchInstitutions]);

  return {
    institutions,
    selectedInstitution,
    loading,
    error,
    selectInstitution,
    refreshInstitutions,
  };
};
