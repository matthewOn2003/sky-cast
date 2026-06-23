// 后端路由处理层 (Route Handlers) 返回的统一泛型包装结构
export interface ApiResponse<T> {
  data: T | null; // 正常响应时的核心业务数据载荷，发生系统异常时统一返回 null
  error: string | null; // 异常发生时的具体错误描述文本，正常响应时统一返回 null
  status: number; // 标准 HTTP 状态码，例如 200, 400, 500
}

// 系统支持的标准化系统错误代码联合类型
export type AppErrorCode =
  | 'NETWORK_ERROR'
  | 'NOT_FOUND'
  | 'RATE_LIMIT'
  | 'PARSE_ERROR'
  | 'WEATHER_FETCH_ERROR'
  | 'AQI_FETCH_ERROR'
  | 'UNKNOWN';

// 全局统一的异常或错误业务结构
export interface AppError {
  message: string; // 面向前端或用户的具体错误提示信息文本
  code: AppErrorCode; // 便于前端捕获并执行分支处理的系统级错误编码
}