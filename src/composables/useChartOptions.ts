import type { EChartsOption } from 'echarts'

const COLORS = {
  primary: '#1B3A5C',
  success: '#2E7D32',
  warning: '#E67E22',
  danger: '#C0392B',
  info: '#409EFF',
  teal: '#26A69A',
}

export function useChartOptions() {
  const baseOption: EChartsOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  }

  function createLineChart(
    xData: string[],
    series: { name: string; data: number[]; color?: string }[]
  ): EChartsOption {
    return {
      ...baseOption,
      xAxis: { type: 'category', data: xData, boundaryGap: false },
      yAxis: { type: 'value' },
      series: series.map((s, i) => ({
        name: s.name,
        data: s.data,
        type: 'line',
        smooth: true,
        color: s.color || Object.values(COLORS)[i % 6],
        areaStyle: { opacity: 0.1 },
      })),
    }
  }

  function createBarChart(
    xData: string[],
    series: { name: string; data: number[]; color?: string }[]
  ): EChartsOption {
    return {
      ...baseOption,
      xAxis: { type: 'category', data: xData },
      yAxis: { type: 'value' },
      series: series.map((s, i) => ({
        name: s.name,
        data: s.data,
        type: 'bar',
        color: s.color || Object.values(COLORS)[i % 6],
        barMaxWidth: 40,
      })),
    }
  }

  function createPieChart(
    data: { name: string; value: number; color?: string }[],
    title?: string
  ): EChartsOption {
    return {
      tooltip: { trigger: 'item' },
      title: title ? { text: title, left: 'center', textStyle: { fontSize: 14 } } : undefined,
      series: [
        {
          type: 'pie',
          radius: ['45%', '70%'],
          center: ['50%', '55%'],
          data: data.map((d, i) => ({
            ...d,
            itemStyle: { color: d.color || Object.values(COLORS)[i % 6] },
          })),
          label: { show: true, formatter: '{b}\n{d}%' },
          emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0 } },
        },
      ],
    }
  }

  function createGaugeChart(value: number, min = 0, max = 100, name = '健康评分'): EChartsOption {
    return {
      series: [
        {
          type: 'gauge',
          min,
          max,
          center: ['50%', '55%'],
          radius: '80%',
          startAngle: 210,
          endAngle: -30,
          axisLine: {
            show: true,
            lineStyle: {
              width: 16,
              color: [
                [0.35, COLORS.danger],
                [0.65, COLORS.warning],
                [0.85, COLORS.success],
                [1, COLORS.primary],
              ],
            },
          },
          pointer: { length: '60%', width: 6 },
          detail: { valueAnimation: true, fontSize: 24, offsetCenter: [0, '60%'] },
          data: [{ value, name }],
        },
      ],
    }
  }

  function createRadarChart(
    indicators: { name: string; max: number }[],
    data: { name: string; value: number[] }[]
  ): EChartsOption {
    return {
      tooltip: {},
      radar: {
        indicator: indicators,
        radius: '65%',
      },
      series: [
        {
          type: 'radar',
          data: data.map((d, i) => ({
            ...d,
            areaStyle: { opacity: 0.15 },
            lineStyle: { color: Object.values(COLORS)[i % 6] },
            itemStyle: { color: Object.values(COLORS)[i % 6] },
          })),
        },
      ],
    }
  }

  return { createLineChart, createBarChart, createPieChart, createGaugeChart, createRadarChart }
}
