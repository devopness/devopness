import { HooksApiService } from "../api/generated/apis/hooks-api";
import { HooksRequestsApiService } from "../api/generated/apis/hooks-requests-api";
import { ClientState } from "./ApiBaseService";

export class HookService extends HooksApiService {
  requests: HooksRequestsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.requests = new HooksRequestsApiService();
    } else {
      super(clientState);
      this.requests = new HooksRequestsApiService(clientState);
    }
  }
}
