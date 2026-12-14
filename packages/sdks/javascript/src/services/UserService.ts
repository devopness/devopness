import { UsersApiService } from "../api/generated/apis/users-api";
import { UsersTeamInvitationsApiService } from "../api/generated/apis/users-team-invitations-api";
import { UsersPasswordsApiService } from "../api/generated/apis/users-passwords-api";
import { ClientState } from "./ApiBaseService";

export class UserService extends UsersApiService {
  // These methods used to be generated as separate services but now share the
  // Users tag. Keep the nested accessors as aliases so existing consumers of
  // `users.environments.*` and `users.projects.*` keep working after regeneration.
  public environments: UsersApiService;
  public passwords: UsersPasswordsApiService;
  public projects: UsersApiService;
  public teamInvitations: UsersTeamInvitationsApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      super();
      this.environments = this;
      this.passwords = new UsersPasswordsApiService();
      this.projects = this;
      this.teamInvitations = new UsersTeamInvitationsApiService();
    } else {
      super(clientState);
      this.environments = this;
      this.passwords = new UsersPasswordsApiService(clientState);
      this.projects = this;
      this.teamInvitations = new UsersTeamInvitationsApiService(clientState);
    }
  }
}
