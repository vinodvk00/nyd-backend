import { Controller, Get, Query } from '@nestjs/common';
import { AnalyticsService, TimePeriod, GroupBy, TrendMetric } from './analytics.service';

@Controller('tracks/stats')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  /**
   * GET /tracks/stats/summary?period=today|week|month|all
   * Get summary statistics for a given period
   */
  @Get('summary')
  async getSummary(@Query('period') period?: string) {
    const validPeriod = this.validatePeriod(period);
    return await this.analyticsService.getSummaryStats(validPeriod);
  }

  /**
   * GET /tracks/stats/by-project?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
   * Get time breakdown by project
   */
  @Get('by-project')
  async getByProject(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return await this.analyticsService.getProjectBreakdown(startDate, endDate);
  }

  /**
   * GET /tracks/stats/by-date?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&groupBy=day|week|month
   * Get activity grouped by date
   */
  @Get('by-date')
  async getByDate(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('groupBy') groupBy?: string,
  ) {
    const validGroupBy = this.validateGroupBy(groupBy);
    return await this.analyticsService.getActivityByDate(startDate, endDate, validGroupBy);
  }

  /**
   * GET /tracks/stats/hourly-pattern?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
   * Get hourly activity pattern
   */
  @Get('hourly-pattern')
  async getHourlyPattern(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return await this.analyticsService.getHourlyPattern(startDate, endDate);
  }

  /**
   * GET /tracks/stats/trends?metric=hours|sessions&period=week|month
   * Get trends compared to previous period
   */
  @Get('trends')
  async getTrends(
    @Query('metric') metric?: string,
    @Query('period') period?: string,
  ) {
    const validMetric = this.validateMetric(metric);
    const validPeriod = this.validatePeriod(period);
    return await this.analyticsService.getTrends(validMetric, validPeriod);
  }

  /**
   * GET /tracks/stats/top-projects?limit=5&period=week|month|all
   * Get top projects by time spent
   */
  @Get('top-projects')
  async getTopProjects(
    @Query('limit') limit?: string,
    @Query('period') period?: string,
  ) {
    const validLimit = limit ? parseInt(limit, 10) : 5;
    const validPeriod = this.validatePeriod(period);
    return await this.analyticsService.getTopProjects(validLimit, validPeriod);
  }

  // Validation helpers
  private validatePeriod(period?: string): TimePeriod {
    if (!period) return TimePeriod.MONTH;

    const validPeriods = Object.values(TimePeriod);
    if (validPeriods.includes(period as TimePeriod)) {
      return period as TimePeriod;
    }
    return TimePeriod.MONTH;
  }

  private validateGroupBy(groupBy?: string): GroupBy {
    if (!groupBy) return GroupBy.DAY;

    const validGroupBy = Object.values(GroupBy);
    if (validGroupBy.includes(groupBy as GroupBy)) {
      return groupBy as GroupBy;
    }
    return GroupBy.DAY;
  }

  private validateMetric(metric?: string): TrendMetric {
    if (!metric) return TrendMetric.HOURS;

    const validMetrics = Object.values(TrendMetric);
    if (validMetrics.includes(metric as TrendMetric)) {
      return metric as TrendMetric;
    }
    return TrendMetric.HOURS;
  }
}
