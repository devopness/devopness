import { ProjectsActionsApiService } from "../api/generated/apis/projects-actions-api";
import { ProjectsApiService } from "../api/generated/apis/projects-api";
import { ProjectsArchivedEnvironmentsApiService } from "../api/generated/apis/projects-archived-environments-api";
import { ProjectsEnvironmentsApiService } from "../api/generated/apis/projects-environments-api";
import { ClientState } from "./ApiBaseService";

export class ProjectService extends ProjectsApiService {
  public actions: ProjectsActionsApiService;
  public archivedEnvironments: ProjectsArchivedEnvironmentsApiService;
  public environments: ProjectsEnvironmentsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.actions = new ProjectsActionsApiService();
      this.archivedEnvironments = new ProjectsArchivedEnvironmentsApiService();
      this.environments = new ProjectsEnvironmentsApiService();
    } else {
      super(clientState);
      this.actions = new ProjectsActionsApiService(clientState);
      this.archivedEnvironments = new ProjectsArchivedEnvironmentsApiService(clientState);
      this.environments = new ProjectsEnvironmentsApiService(clientState);
    }
  }
}
