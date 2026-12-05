import { NetworksApiService } from "../api/generated/apis/networks-api";
import { NetworksSubnetsApiService } from "../api/generated/apis/networks-subnets-api";
import { ClientState } from "./ApiBaseService";

export class NetworkService extends NetworksApiService {
  public subnets: NetworksSubnetsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.subnets = new NetworksSubnetsApiService();
    } else {
      super(clientState);
      this.subnets = new NetworksSubnetsApiService(clientState);
    }
  }
}
