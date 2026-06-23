// 原始 API 响应中当前空气质量的结构
export interface RawOpenMeteoAqiCurrent {
  time: string; // 采样时间点 ISO 字符串
  pm10: number; // 可吸入颗粒物 PM10 浓度 (μg/m³)
  pm2_5: number; // 细颗粒物 PM2.5 浓度 (μg/m³)
  carbon_monoxide: number; // 一氧化碳 CO 浓度 (μg/m³)
  us_aqi: number; // 依照美国标准计算出的空气质量指数 (AQI)
}

// 原始 Open-Meteo 空气质量接口完整响应结构
export interface RawOpenMeteoAqiResponse {
  latitude: number; // 目标区域纬度
  longitude: number; // 目标区域经度
  timezone: string; // 解析得到的本地时区标识
  current: RawOpenMeteoAqiCurrent; // 实时空气质量数据块
}

// 空气质量技术等级联合类型定义
export type AqiLevel = 'good' | 'moderate' | 'unhealthy-sensitive' | 'unhealthy' | 'very-unhealthy' | 'hazardous';

// 转换后的空气质量业务数据结构
export interface AqiData {
  usAqi: number; // 空气质量指数数值值
  level: AqiLevel; // 空气质量健康评级等级
  color: string; // 用于前端渲染的 Tailwind CSS 颜色类名，例如 "text-green-500"
  pm25: number; // 细颗粒物 PM2.5 浓度 (μg/m³)
  pm10: number; // 可吸入颗粒物 PM10 浓度 (μg/m³)
  co: number; // 一氧化碳 CO 浓度 (μg/m³)
  updatedAt: string; // 数据刷新转换的标准 ISO 时间字符串
}