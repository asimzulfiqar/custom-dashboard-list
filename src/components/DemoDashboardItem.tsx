import React from 'react';
import { css } from '@emotion/css';
import { GrafanaTheme2 } from '@grafana/data';
import { useStyles2, Icon } from '@grafana/ui';
import { CustomDashboardListOptions } from '../types';
import { resolveDemoDashboardUrl, shouldShowDemoDashboard } from '../utils';

interface DemoDashboardItemProps {
  options: CustomDashboardListOptions;
  isAuthority: boolean;
  isNarrow?: boolean;
}

/**
 * Renders the configurable Demo Dashboard entry at the end of the well/operator list.
 */
export const DemoDashboardItem: React.FC<DemoDashboardItemProps> = ({
  options,
  isAuthority,
  isNarrow = false,
}) => {
  const styles = useStyles2(getStyles);
  const demo = options.demoDashboard;

  if (!shouldShowDemoDashboard(demo, isAuthority)) {
    return null;
  }

  const resolvedUrl = resolveDemoDashboardUrl(demo?.url || '', options);
  if (!resolvedUrl) {
    return null;
  }

  const title = demo?.title?.trim() || 'Demo-Dashboard';
  const linkLabel = demo?.linkLabel?.trim() || '';
  const openInNewTab = Boolean(demo?.openInNewTab);
  const actionIcon = openInNewTab ? 'external-link-alt' : 'arrow-right';

  if (isNarrow) {
    return (
      <a
        href={resolvedUrl}
        target={openInNewTab ? '_blank' : '_self'}
        rel={openInNewTab ? 'noopener noreferrer' : undefined}
        className={styles.cardMobile}
        title={title}
      >
        <div className={styles.mobileTopRow}>
          <div className={styles.mobileTitleGroup}>
            <Icon name="dashboard" size="md" className={styles.titleIcon} />
            <span className={styles.titleMobile}>{title}</span>
          </div>
          <span className={styles.demoBadge}>Demo</span>
        </div>
        <div className={styles.mobileBottomRow}>
          <span className={styles.actionText}>{linkLabel || 'Öffnen'}</span>
          <Icon name={actionIcon} size="sm" />
        </div>
      </a>
    );
  }

  return (
    <a
      href={resolvedUrl}
      target={openInNewTab ? '_blank' : '_self'}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      className={styles.card}
      title={title}
    >
      <div className={styles.leftGroup}>
        <Icon name="dashboard" size="md" className={styles.titleIcon} />
        <span className={styles.title}>{title}</span>
        <span className={styles.demoBadge}>Demo</span>
      </div>
      <div className={styles.rightGroup}>
        {linkLabel && <span className={styles.actionText}>{linkLabel}</span>}
        <Icon name={actionIcon} size="sm" />
      </div>
    </a>
  );
};

const getStyles = (theme: GrafanaTheme2) => ({
  card: css`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing(2)};
    padding: ${theme.spacing(1.2)} ${theme.spacing(1.5)};
    background: ${theme.colors.background.secondary};
    border: 1px solid ${theme.colors.border.weak};
    border-left: 3px solid ${theme.colors.primary.border};
    border-radius: ${theme.shape.radius.default};
    text-decoration: none;
    color: ${theme.colors.text.primary};
    cursor: pointer;
    transition: background 0.15s ease-in-out, border-color 0.15s ease-in-out;
    &:hover {
      background: ${theme.colors.action.hover};
      border-color: ${theme.colors.border.medium};
      border-left-color: ${theme.colors.primary.main};
      text-decoration: none;
    }
  `,
  cardMobile: css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing(0.75)};
    padding: ${theme.spacing(1)} ${theme.spacing(1.25)};
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    background: ${theme.colors.background.secondary};
    border: 1px solid ${theme.colors.border.weak};
    border-left: 3px solid ${theme.colors.primary.border};
    border-radius: ${theme.shape.radius.default};
    text-decoration: none;
    color: ${theme.colors.text.primary};
    cursor: pointer;
    transition: background 0.15s ease-in-out, border-color 0.15s ease-in-out;
    &:hover {
      background: ${theme.colors.action.hover};
      border-color: ${theme.colors.border.medium};
      border-left-color: ${theme.colors.primary.main};
      text-decoration: none;
    }
  `,
  leftGroup: css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing(1)};
    min-width: 0;
    flex: 1;
  `,
  rightGroup: css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${theme.colors.primary.text};
    font-size: ${theme.typography.body.fontSize};
    font-weight: ${theme.typography.fontWeightMedium};
    flex-shrink: 0;
    white-space: nowrap;
  `,
  titleIcon: css`
    color: ${theme.colors.primary.text};
    flex-shrink: 0;
  `,
  title: css`
    font-size: clamp(15px, 1.05vw, 18px);
    font-weight: ${theme.typography.fontWeightBold};
    color: ${theme.colors.text.primary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  demoBadge: css`
    font-size: clamp(11px, 0.75vw, 13px);
    background: ${theme.colors.background.canvas};
    border: 1px solid ${theme.colors.border.weak};
    padding: 2px 7px;
    border-radius: ${theme.shape.radius.pill};
    color: ${theme.colors.text.secondary};
    white-space: nowrap;
    flex-shrink: 0;
  `,
  mobileTopRow: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing(1)};
    width: 100%;
    box-sizing: border-box;
  `,
  mobileTitleGroup: css`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    flex: 1;
    overflow: hidden;
  `,
  titleMobile: css`
    font-size: 15px;
    font-weight: ${theme.typography.fontWeightBold};
    color: ${theme.colors.text.primary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  mobileBottomRow: css`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    color: ${theme.colors.primary.text};
    font-size: ${theme.typography.bodySmall.fontSize};
    font-weight: ${theme.typography.fontWeightMedium};
    width: 100%;
    box-sizing: border-box;
  `,
  actionText: css`
    line-height: 1.3;
  `,
});
