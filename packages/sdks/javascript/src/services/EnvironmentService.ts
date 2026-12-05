import { EnvironmentsActionsApiService } from "../api/generated/apis/environments-actions-api";
import { EnvironmentsApiService } from "../api/generated/apis/environments-api";
import { ClientState } from "./ApiBaseService";

export class EnvironmentService extends EnvironmentsApiService {
  public actions: EnvironmentsActionsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.actions = new EnvironmentsActionsApiService();
    } else {
      super(clientState);
      this.actions = new EnvironmentsActionsApiService(clientState);
    }
  }
}
