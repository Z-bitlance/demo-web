import React from 'react';
import { Card, Timeline } from 'antd';

interface MedicalRecord {
  id: string;
  type: string;
  date: string;
  content: string;
}

interface Patient {
  medicalRecords: MedicalRecord[];
}

interface MedicalTabProps {
  patient: Patient;
}

const MedicalTab: React.FC<MedicalTabProps> = ({ patient }) => {
  return (
    <Card>
      <Timeline
        items={patient.medicalRecords.map(record => ({
          children: (
            <div>
              <div style={{ fontWeight: 'bold' }}>
                {record.type}
              </div>
              <div style={{ color: '#666' }}>{record.content}</div>
              <div style={{ fontSize: '12px', color: '#999' }}>
                {record.date}
              </div>
            </div>
          ),
        }))}
      />
    </Card>
  );
};

export default MedicalTab;
