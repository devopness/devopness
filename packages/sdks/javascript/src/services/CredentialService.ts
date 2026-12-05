import { CredentialsApiService } from "../api/generated/apis/credentials-api";
import { CredentialsRepositoriesApiService } from "../api/generated/apis/credentials-repositories-api";
import { ClientState } from "./ApiBaseService";

export class CredentialService extends CredentialsApiService {
  public repositories: CredentialsRepositoriesApiService;

  constructor(clientState?: ClientState) {
    if (clientState == undefined) {
      // legacy no-argument construction: base 05ccab09 semantics (the
      // ApiBaseService legacy path seeds shared state from the static
      // configuration); nested services construct through the same path
      super();
      this.repositories = new CredentialsRepositoriesApiService();
    } else {
      super(clientState);
      this.repositories = new CredentialsRepositoriesApiService(clientState);
    }
  }
}
