export class HttpResponse<T = any> {
  success: boolean = false;
  message?: string = "";
  data?: T;
  error?: any;
  statusCode?: number = 500;

  private constructor(init: Partial<HttpResponse<T>>) {
    Object.assign(this, init);
  }

  static success<T>(
    data: T,
    message = "OK",
    statusCode = 200
  ): HttpResponse<T> {
    return new HttpResponse<T>({ success: true, message, data, statusCode });
  }

  static error<T = any>(
    error: any,
    message = "Something went wrong",
    statusCode = 500
  ): HttpResponse<T> {
    return new HttpResponse<T>({ success: false, message, error, statusCode });
  }
}
