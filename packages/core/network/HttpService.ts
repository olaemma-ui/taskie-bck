import { IHttpClient } from "./IHttpClient";

export abstract class HttpService {
  protected http: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.http = httpClient;
  }
}
