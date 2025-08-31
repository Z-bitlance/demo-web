import React, { useState } from 'react';
import { message } from 'antd';
import { history } from '@umijs/max';
import PatientMessageList from './components/PatientMessageList';
import PatientContentTabs from './components/PatientContentTabs';
import ChatDetailArea from './components/ChatDetailArea';
import {
  patientMessages,
  chatMessages,
  patientDetails,
  ChatMessage,
  patientMedicalData
} from './data';

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    high: 'red',
    medium: 'orange',
    low: 'green',
    normal: 'blue',
  };
  return colors[status] || 'default';
};

const getStatusText = (status: string) => {
  const texts: Record<string, string> = {
    high: '异常',
    medium: '偏高',
    low: '偏低',
    normal: '正常',
  };
  return texts[status] || '未知';
};

const PatientManagement: React.FC = () => {
  const [selectedPatientId, setSelectedPatientId] = useState<string>();
  const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>([]);
  const [selectedPatientData, setSelectedPatientData] = useState<any>();

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setCurrentMessages(chatMessages[patientId] || []);
    setSelectedPatientData(patientMedicalData[patientId]);
  };

  const handleSendMessage = (content: string) => {
    if (!selectedPatientId) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'doctor',
      content,
      timestamp: new Date().toLocaleString('zh-CN'),
      sender: '李医生',
    };

    const updatedMessages = [...currentMessages, newMessage];
    setCurrentMessages(updatedMessages);
    
    // 更新全局消息数据
    chatMessages[selectedPatientId] = updatedMessages;
    
    message.success('消息发送成功');
  };

  const handleShowPatientDetail = () => {
    if (selectedPatientId) {
      history.push(`/patient-management/${selectedPatientId}`);
    }
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* 左侧患者消息列表 */}
      <PatientMessageList
        messages={patientMessages}
        selectedPatientId={selectedPatientId}
        onSelectPatient={handleSelectPatient}
      />

      {/* 中间对话详情区 */}
      <ChatDetailArea
        selectedPatientId={selectedPatientId}
        patientDetail={selectedPatientId ? patientDetails[selectedPatientId] : undefined}
        messages={currentMessages}
        onSendMessage={handleSendMessage}
        onShowPatientDetail={handleShowPatientDetail}
      />

      {/* 右侧患者详情标签页 */}
      {selectedPatientData && (

          <PatientContentTabs
            patient={selectedPatientData}
            getStatusColor={getStatusColor}
            getStatusText={getStatusText}
          />

      )}
      
    </div>
  );
};

export default PatientManagement;
