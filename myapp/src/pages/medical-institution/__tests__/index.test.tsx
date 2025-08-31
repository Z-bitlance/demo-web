import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import MedicalInstitution from '../index';

// Mock antd components
jest.mock('antd', () => ({
  ...jest.requireActual('antd'),
  message: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Test wrapper component
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

describe('MedicalInstitution Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // RED Phase - These tests should fail initially
  it('should render medical institution page title', () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    expect(screen.getByText('医疗机构管理')).toBeInTheDocument();
  });

  it('should display institution selector in header', () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    expect(screen.getByTestId('institution-selector')).toBeInTheDocument();
  });

  it('should show default selected institution', () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    expect(screen.getByText('北京协和医院心内科')).toBeInTheDocument();
  });

  it('should display institution list when selector is clicked', async () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    const selector = screen.getByTestId('institution-selector');
    fireEvent.click(selector);
    
    await waitFor(() => {
      expect(screen.getByText('上海中山医院心内科')).toBeInTheDocument();
      expect(screen.getByText('广州中山大学附属第一医院')).toBeInTheDocument();
    });
  });

  it('should switch institution when option is selected', async () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    const selector = screen.getByTestId('institution-selector');
    fireEvent.click(selector);
    
    await waitFor(() => {
      const option = screen.getByText('上海中山医院心内科');
      fireEvent.click(option);
    });
    
    expect(screen.getByText('上海中山医院心内科')).toBeInTheDocument();
  });

  it('should display institution statistics', () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    expect(screen.getByTestId('institution-stats')).toBeInTheDocument();
    expect(screen.getByText('在管患者数')).toBeInTheDocument();
    expect(screen.getByText('医护人员数')).toBeInTheDocument();
    expect(screen.getByText('本月新增患者')).toBeInTheDocument();
  });

  it('should show institution details section', () => {
    render(
      <TestWrapper>
        <MedicalInstitution />
      </TestWrapper>
    );
    
    expect(screen.getByTestId('institution-details')).toBeInTheDocument();
    expect(screen.getByText('机构信息')).toBeInTheDocument();
    expect(screen.getByText('科室设置')).toBeInTheDocument();
  });
});
