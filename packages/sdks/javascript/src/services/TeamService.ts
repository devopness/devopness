import { TeamsApiService } from "../api/generated/apis/teams-api";
import { TeamsInvitationsApiService } from "../api/generated/apis/teams-invitations-api";
import { TeamsMembersApiService } from "../api/generated/apis/teams-members-api";
import { ClientState } from "./ApiBaseService";

export class TeamService extends TeamsApiService {
  public invitations: TeamsInvitationsApiService;
  public members: TeamsMembersApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.invitations = new TeamsInvitationsApiService();
      this.members = new TeamsMembersApiService();
    } else {
      super(clientState);
      this.invitations = new TeamsInvitationsApiService(clientState);
      this.members = new TeamsMembersApiService(clientState);
    }
  }
}
