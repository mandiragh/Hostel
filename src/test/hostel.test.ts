import { describe, expect, it } from 'vitest';
import { dashboardSample, modules } from '@/lib/hostel';
describe('MeroHostel sample dashboard', () => {
  it('includes both blocks for All Blocks', () => { expect(dashboardSample('all')).toMatchObject({ residents:72, beds:88, occupied:72, available:16 }); });
  it('includes only Block A when selected', () => { expect(dashboardSample('Block A')).toMatchObject({ residents:42, beds:48, occupied:42, available:6 }); });
  it('includes only Block B when selected', () => { expect(dashboardSample('Block B')).toMatchObject({ residents:30, beds:40, occupied:30, available:10 }); });
});
