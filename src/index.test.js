import { PaymentDatasource } from "@ares/payment-datasource";
import BinanceDatasource from "./index.js";

describe("BinanceDatasource", () => {
  it("should initialize as a PaymentDatasource", () => {
    const mockAres = {};
    const config = {
      name: "binance",
      environments: {
        dev: {
          default: {}
        }
      }
    };
    
    const ds = new BinanceDatasource(mockAres, config);
    expect(ds).toBeInstanceOf(PaymentDatasource);
    expect(ds.environments.dev.default.driver.name).toBe("RESTConnection");
  });
});
