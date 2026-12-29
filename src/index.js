import { PaymentDatasource } from "@ares/payment-datasource";

export default class BinanceDatasource extends PaymentDatasource {
  /**
   * @description doclets.index.binanceDatasourceConstructor
   */
  constructor(aReS, dbConfig = {}) {
    super(aReS, dbConfig);
  }
}
