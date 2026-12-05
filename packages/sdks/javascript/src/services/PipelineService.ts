import { PipelinesActionsApiService } from "../api/generated/apis/pipelines-actions-api";
import { PipelinesHooksApiService } from "../api/generated/apis/pipelines-hooks-api";
import { PipelinesStepsApiService } from "../api/generated/apis/pipelines-steps-api";
import { PipelinesApiService } from "../api/generated/apis/pipelines-api";
import { ClientState } from "./ApiBaseService";

export class PipelineService extends PipelinesApiService {
  public actions: PipelinesActionsApiService;
  public hooks: PipelinesHooksApiService;
  public steps: PipelinesStepsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.actions = new PipelinesActionsApiService();
      this.hooks = new PipelinesHooksApiService();
      this.steps = new PipelinesStepsApiService();
    } else {
      super(clientState);
      this.actions = new PipelinesActionsApiService(clientState);
      this.hooks = new PipelinesHooksApiService(clientState);
      this.steps = new PipelinesStepsApiService(clientState);
    }
  }
}
