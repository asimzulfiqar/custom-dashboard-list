import {
  formatMetricValue,
  evaluateFreshness,
  groupWellsByOperator,
  sortWellRows,
  shouldShowDemoDashboard,
  resolveDemoDashboardUrl,
} from './utils';
import { CustomDashboardListOptions, DemoDashboardOptions, WellRow } from './types';

describe('formatMetricValue', () => {
  it('formats German grouped numbers properly', () => {
    expect(formatMetricValue(22123, 'de-grouped', 0, 'm³')).toBe('22.123 m³');
    expect(formatMetricValue(21, 'de-grouped', 0, 'm³')).toBe('21 m³');
    expect(formatMetricValue(0, 'de-grouped', 0, 'm³')).toBe('0 m³');
    expect(formatMetricValue(5458.5, 'de-grouped', 1, 'm³')).toBe('5.458,5 m³');
  });

  it('handles null and undefined gracefully with fallback dash', () => {
    expect(formatMetricValue(null, 'de-grouped', 0, 'm³')).toBe('-');
    expect(formatMetricValue(undefined, 'de-grouped', 0, 'm³')).toBe('-');
    expect(formatMetricValue(NaN, 'de-grouped', 0, 'm³')).toBe('-');
  });
});

describe('evaluateFreshness', () => {
  it('marks data received within 24 hours as online', () => {
    const recent = Date.now() - 2 * 60 * 60 * 1000; // 2 hours ago
    const result = evaluateFreshness(recent, 24);
    expect(result.isOnline).toBe(true);
    expect(result.relativeText).toContain('Vor 2 Std.');
  });

  it('marks data older than 24 hours as offline', () => {
    const old = Date.now() - 30 * 60 * 60 * 1000; // 30 hours ago
    const result = evaluateFreshness(old, 24);
    expect(result.isOnline).toBe(false);
    expect(result.relativeText).toContain('Kein Empfang > 24h');
  });

  it('marks null or invalid timestamps as offline', () => {
    expect(evaluateFreshness(null).isOnline).toBe(false);
    expect(evaluateFreshness('invalid').isOnline).toBe(false);
  });
});

describe('groupWellsByOperator', () => {
  it('groups flat rows by operator and aggregates metrics', () => {
    const rows: WellRow[] = [
      {
        id: 'FL-101',
        name: 'Station 01',
        operator: 'Stadtwerke Sektor Nord (GmbH)',
        meterReading: 1000,
        consumption12h: 10,
        consumptionYear: 500,
        isOnline: true,
        targetUrl: '/d/1',
      },
      {
        id: 'FL-102',
        name: 'Station 02',
        operator: 'Stadtwerke Sektor Nord (GmbH)',
        meterReading: 2000,
        consumption12h: 5,
        consumptionYear: 300,
        isOnline: false,
        targetUrl: '/d/2',
      },
      {
        id: 'DS-201',
        name: 'Station 03',
        operator: 'Industriepark Süd Betriebsgesellschaft',
        meterReading: 5000,
        consumption12h: 20,
        consumptionYear: 1200,
        isOnline: true,
        targetUrl: '/d/3',
      },
    ];

    const groups = groupWellsByOperator(rows);
    expect(groups.length).toBe(2);

    const stadtwerke = groups.find((g) => g.operatorName === 'Stadtwerke Sektor Nord (GmbH)')!;
    expect(stadtwerke.wells.length).toBe(2);
    expect(stadtwerke.totalConsumption12h).toBe(15);
    expect(stadtwerke.totalConsumptionYear).toBe(800);
    expect(stadtwerke.onlineCount).toBe(1);
    expect(stadtwerke.offlineCount).toBe(1);

    const industriepark = groups.find((g) => g.operatorName === 'Industriepark Süd Betriebsgesellschaft')!;
    expect(industriepark.wells.length).toBe(1);
    expect(industriepark.totalConsumption12h).toBe(20);
    expect(industriepark.onlineCount).toBe(1);
  });

  it('sorts wells inside each operator group in sequential natural order', () => {
    const makeRow = (id: string, name: string): WellRow => ({
      id,
      name,
      operator: 'Strauß GbR',
      isOnline: true,
      targetUrl: `/d/${id}`,
    });

    const groups = groupWellsByOperator([
      makeRow('4', 'LB16'),
      makeRow('2', 'LB02'),
      makeRow('1', 'LB01'),
      makeRow('3', 'LB10'),
    ]);

    expect(groups.length).toBe(1);
    expect(groups[0].wells.map((w) => w.name)).toEqual(['LB01', 'LB02', 'LB10', 'LB16']);
  });
});

describe('sortWellRows', () => {
  const makeWell = (id: string, name: string): WellRow => ({
    id,
    name,
    operator: 'Strauß GbR',
    isOnline: true,
    targetUrl: `/d/${id}`,
  });

  it('sorts zero-padded well names sequentially (LB01 .. LB16)', () => {
    const input = [
      makeWell('6', 'LB16'),
      makeWell('2', 'LB02'),
      makeWell('5', 'LB10'),
      makeWell('1', 'LB01'),
      makeWell('4', 'LB09'),
      makeWell('3', 'LB03'),
    ];

    const sorted = sortWellRows(input);
    expect(sorted.map((w) => w.name)).toEqual(['LB01', 'LB02', 'LB03', 'LB09', 'LB10', 'LB16']);
  });

  it('sorts unpadded well names naturally (LB1, LB2, LB3, LB10, LB16)', () => {
    const input = [
      makeWell('4', 'LB10'),
      makeWell('2', 'LB2'),
      makeWell('1', 'LB1'),
      makeWell('5', 'LB16'),
      makeWell('3', 'LB3'),
    ];

    const sorted = sortWellRows(input);
    expect(sorted.map((w) => w.name)).toEqual(['LB1', 'LB2', 'LB3', 'LB10', 'LB16']);
  });

  it('handles prefixed names with leading/trailing whitespace', () => {
    const input = [
      makeWell('3', ' Brunnen LB10'),
      makeWell('2', 'Brunnen LB2 '),
      makeWell('1', 'Brunnen LB1'),
    ];

    const sorted = sortWellRows(input);
    expect(sorted.map((w) => w.name)).toEqual(['Brunnen LB1', 'Brunnen LB2 ', ' Brunnen LB10']);
  });

  it('tie-breaks identical names naturally by id', () => {
    const input = [
      makeWell('ID-10', 'Messstelle'),
      makeWell('ID-2', 'Messstelle'),
      makeWell('ID-1', 'Messstelle'),
    ];

    const sorted = sortWellRows(input);
    expect(sorted.map((w) => w.id)).toEqual(['ID-1', 'ID-2', 'ID-10']);
  });

  it('does not mutate the original input array', () => {
    const input = [makeWell('2', 'LB02'), makeWell('1', 'LB01')];
    const snapshot = [...input];

    const sorted = sortWellRows(input);
    expect(input).toEqual(snapshot);
    expect(sorted.map((w) => w.name)).toEqual(['LB01', 'LB02']);
  });
});

describe('shouldShowDemoDashboard', () => {
  const baseDemo: DemoDashboardOptions = {
    showDemoDashboard: true,
    visibility: 'authority',
    title: 'Demo-Dashboard',
    linkLabel: 'Zum Demo-Dashboard',
    url: '/d/demo-dashboard',
    openInNewTab: false,
  };

  it('returns false when options are undefined or showDemoDashboard is false', () => {
    expect(shouldShowDemoDashboard(undefined, true)).toBe(false);
    expect(shouldShowDemoDashboard(undefined, false)).toBe(false);
    expect(shouldShowDemoDashboard({ ...baseDemo, showDemoDashboard: false }, true)).toBe(false);
    expect(shouldShowDemoDashboard({ ...baseDemo, showDemoDashboard: false }, false)).toBe(false);
  });

  it('respects authority-only visibility', () => {
    expect(shouldShowDemoDashboard({ ...baseDemo, visibility: 'authority' }, true)).toBe(true);
    expect(shouldShowDemoDashboard({ ...baseDemo, visibility: 'authority' }, false)).toBe(false);
  });

  it('respects operator-only visibility', () => {
    expect(shouldShowDemoDashboard({ ...baseDemo, visibility: 'operator' }, true)).toBe(false);
    expect(shouldShowDemoDashboard({ ...baseDemo, visibility: 'operator' }, false)).toBe(true);
  });

  it('shows for all views when visibility is all', () => {
    expect(shouldShowDemoDashboard({ ...baseDemo, visibility: 'all' }, true)).toBe(true);
    expect(shouldShowDemoDashboard({ ...baseDemo, visibility: 'all' }, false)).toBe(true);
  });
});

describe('resolveDemoDashboardUrl', () => {
  const baseOptions = {
    wellLinks: {
      wellUrlPattern: '/d/${dashboardUid}',
      targetDashboardUid: '',
      defaultTimeFrom: 'now-5d',
      defaultTimeTo: 'now',
      openInNewTab: false,
    },
  } as CustomDashboardListOptions;

  const originalBootData = (window as any).grafanaBootData;

  afterEach(() => {
    (window as any).grafanaBootData = originalBootData;
  });

  it('returns empty string for empty or whitespace input', () => {
    expect(resolveDemoDashboardUrl('', baseOptions)).toBe('');
    expect(resolveDemoDashboardUrl('   ', baseOptions)).toBe('');
  });

  it('returns external http/https URLs unchanged', () => {
    expect(resolveDemoDashboardUrl('https://example.com/demo', baseOptions)).toBe('https://example.com/demo');
    expect(resolveDemoDashboardUrl('http://localhost:3000/d/demo', baseOptions)).toBe('http://localhost:3000/d/demo');
  });

  it('preserves relative paths and prepends subUrl without double-prefixing', () => {
    expect(resolveDemoDashboardUrl('/d/demo-dashboard', baseOptions)).toBe('/d/demo-dashboard');

    (window as any).grafanaBootData = { settings: { appSubUrl: '/grafana' } };
    expect(resolveDemoDashboardUrl('/d/demo-dashboard', baseOptions)).toBe('/grafana/d/demo-dashboard');
    expect(resolveDemoDashboardUrl('/grafana/d/demo-dashboard', baseOptions)).toBe('/grafana/d/demo-dashboard');
  });

  it('normalizes d/ paths missing a leading slash', () => {
    expect(resolveDemoDashboardUrl('d/demo-dashboard', baseOptions)).toBe('/d/demo-dashboard');
  });

  it('resolves bare dashboard UIDs with default time range or query params', () => {
    expect(resolveDemoDashboardUrl('demo-dashboard', baseOptions)).toBe(
      '/d/demo-dashboard?from=now-5d&to=now'
    );

    const customTimeOptions = {
      ...baseOptions,
      wellLinks: {
        ...baseOptions.wellLinks,
        defaultTimeFrom: 'now-7d',
        defaultTimeTo: 'now',
      },
    } as CustomDashboardListOptions;
    expect(resolveDemoDashboardUrl('demo-dashboard', customTimeOptions)).toBe(
      '/d/demo-dashboard?from=now-7d&to=now'
    );

    expect(resolveDemoDashboardUrl('demo-dashboard?var-x=1', baseOptions)).toBe(
      '/d/demo-dashboard?var-x=1'
    );
  });

  it('interpolates template variables via replaceVariables', () => {
    const replaceVars = (s: string) => s.replace('${demoUid}', 'demo-123');
    expect(resolveDemoDashboardUrl('/d/${demoUid}', baseOptions, replaceVars)).toBe('/d/demo-123');
  });
});
