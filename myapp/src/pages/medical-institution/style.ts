import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  container: css`
    background: ${token.colorBgLayout};
    min-height: 100vh;
  `,
  
  headerExtra: css`
    display: flex;
    align-items: center;
    gap: ${token.marginMD}px;
  `,
  
  institutionSelector: css`
    min-width: 280px;
    
    .ant-select-selector {
      border-radius: ${token.borderRadiusLG}px;
      box-shadow: ${token.boxShadowTertiary};
    }
  `,
  
  statsCard: css`
    .ant-card-body {
      padding: ${token.paddingLG}px;
    }
    
    .ant-statistic-title {
      font-size: ${token.fontSizeSM}px;
      color: ${token.colorTextSecondary};
      margin-bottom: ${token.marginXS}px;
    }
    
    .ant-statistic-content {
      font-size: ${token.fontSizeHeading3}px;
      font-weight: ${token.fontWeightStrong};
    }
  `,
  
  detailsCard: css`
    .ant-card-head {
      border-bottom: 1px solid ${token.colorBorderSecondary};
    }
    
    .ant-descriptions-item-label {
      font-weight: ${token.fontWeightStrong};
      color: ${token.colorTextHeading};
    }
  `,
  
  quickActions: css`
    .ant-space-item {
      padding: ${token.paddingSM}px ${token.paddingMD}px;
      background: ${token.colorFillTertiary};
      border-radius: ${token.borderRadius}px;
      cursor: pointer;
      transition: all ${token.motionDurationMid};
      
      &:hover {
        background: ${token.colorFillSecondary};
        transform: translateY(-2px);
        box-shadow: ${token.boxShadowSecondary};
      }
    }
  `,
  
  errorState: css`
    text-align: center;
    padding: ${token.paddingXL}px;
    color: ${token.colorTextSecondary};
  `,
  
  loadingState: css`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 200px;
  `,
}));
