import { ServicesApiService } from "../api/generated/apis/services-api";
import { ServicesVariablesApiService } from "../api/generated/apis/services-variables-api";
import { ClientState } from "./ApiBaseService";

export class ServiceService extends ServicesApiService {
  public variables: ServicesVariablesApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.variables = new ServicesVariablesApiService();
    } else {
      super(clientState);
      this.variables = new ServicesVariablesApiService(clientState);
    }
  }
}
