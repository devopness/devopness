import { UsersApiService } from "../api/generated/apis/users-api";
import { UsersTeamInvitationsApiService } from "../api/generated/apis/users-team-invitations-api";
import { UsersPasswordsApiService } from "../api/generated/apis/users-passwords-api";
import { UsersEnvironmentsApiService } from "../api/generated/apis/users-environments-api";
import { UsersProjectsApiService } from "../api/generated/apis/users-projects-api";
import { ClientState } from "./ApiBaseService";

export class UserService extends UsersApiService {
  public environments: UsersEnvironmentsApiService;
  public passwords: UsersPasswordsApiService;
  public projects: UsersProjectsApiService;
  public teamInvitations: UsersTeamInvitationsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.environments = new UsersEnvironmentsApiService();
      this.passwords = new UsersPasswordsApiService();
      this.projects = new UsersProjectsApiService();
      this.teamInvitations = new UsersTeamInvitationsApiService();
    } else {
      super(clientState);
      this.environments = new UsersEnvironmentsApiService(clientState);
      this.passwords = new UsersPasswordsApiService(clientState);
      this.projects = new UsersProjectsApiService(clientState);
      this.teamInvitations = new UsersTeamInvitationsApiService(clientState);
    }
  }
}
