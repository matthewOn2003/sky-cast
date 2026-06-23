// Open-Meteo 地理编码接口返回的原始城市数据单项结构
export interface RawGeocodingResult {
  id: number; // 城市在全球地理数据库中的唯一标识 ID
  name: string; // 城市本地语言或标准英文名称
  latitude: number; // 城市的中心地理纬度
  longitude: number; // 城市的中心地理经度
  elevation: number; // 城市平均海拔高度（米）
  feature_code: string; // 地理特征分类代码
  country_code: string; // 国家及地区 ISO 双字代码
  admin1_id?: number; // 所属一级行政区（如省、州）的唯一标识 ID
  admin2_id?: number; // 所属二级行政区（如地级市、郡）的唯一标识 ID
  timezone: string; // 城市所属的标准时区标识字符串
  population?: number; // 城市登记或预估的人口总数
  country_id: number; // 所属国家的唯一标识 ID
  country: string; // 所属国家或地区的完整名称
  admin1?: string; // 一级行政区完整名称（如省份、州名）
  admin2?: string; // 二级行政区完整名称
}

// Open-Meteo 地理编码接口完整响应结构
export interface RawGeocodingResponse {
  results?: RawGeocodingResult[]; // 命中查询条目的结果列表数组，未匹配时可能不返回
  generationtime_ms: number; // 接口服务端执行及生成数据所耗费的时间（毫秒）
}

// 系统内部流转的城市基本地理信息业务数据结构
export interface CityInfo {
  name: string; // 经业务层筛选或国际化转换后的城市名称
  country: string; // 城市所属的国家名称
  latitude: number; // 地理坐标纬度
  longitude: number; // 地理坐标经度
  timezone: string; // 城市标准时区字符串
}