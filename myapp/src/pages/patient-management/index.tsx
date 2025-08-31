import React, { useState } from 'react';
import { message } from 'antd';
import { history } from '@umijs/max';
import PatientMessageList from './components/PatientMessageList';
import ChatDetailArea from './components/ChatDetailArea';
import { 
  patientMessages, 
  chatMessages, 
  patientDetails,
  ChatMessage 
} from './data';

const PatientManagement: React.FC = () => {
  const [selectedPatientId, setSelectedPatientId] = useState<string>();
  const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>([]);

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setCurrentMessages(chatMessages[patientId] || []);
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
      {/* 中间患者消息列表 */}
      <PatientMessageList
        messages={patientMessages}
        selectedPatientId={selectedPatientId}
        onSelectPatient={handleSelectPatient}
      />
      
      {/* 右侧对话详情区 */}
      <ChatDetailArea
        selectedPatientId={selectedPatientId}
        patientDetail={selectedPatientId ? patientDetails[selectedPatientId] : undefined}
        messages={currentMessages}
        onSendMessage={handleSendMessage}
        onShowPatientDetail={handleShowPatientDetail}
      />
    </div>
  );
};

export default PatientManagement;
