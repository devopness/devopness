import { ActionService } from "./services/ActionService";
import { ApiBaseService } from "./services/ApiBaseService";
import { ClientState, Configuration, ConfigurationOptions } from "./services/ApiBaseService";
import { ApiTokenService } from "./services/ApiTokenService";
import { ApplicationService } from "./services/ApplicationService";
import { CredentialService } from "./services/CredentialService";
import { CronJobService } from "./services/CronJobService";
import { DaemonService } from "./services/DaemonService";
import { EnvironmentService } from "./services/EnvironmentService";
import { HookRequestService } from "./services/HookRequestService";
import { HookService } from "./services/HookService";
import { LogService } from "./services/LogService";
import { NetworkRuleService } from "./services/NetworkRuleService";
import { NetworkService } from "./services/NetworkService";
import { OrganizationService } from "./services/OrganizationService";
import { PipelineService } from "./services/PipelineService";
import { ProjectService } from "./services/ProjectService";
import { ResourceEventService } from "./services/ResourceEventService";
import { ResourceLinkService } from "./services/ResourceLinkService";
import { RoleService } from "./services/RoleService";
import { SearchService } from "./services/SearchService";
import { ServerService } from "./services/ServerService";
import { ServiceService } from "./services/ServiceService";
import { SocialAccountService } from "./services/SocialAccountService";
import { SshKeyService } from "./services/SshKeyService";
import { SslCertificateService } from "./services/SslCertificateService";
import { StaticService } from "./services/StaticService";
import { SubnetService } from "./services/SubnetService";
import { TeamInvitationService } from "./services/TeamInvitationService";
import { TeamService } from "./services/TeamService";
import { UserService } from "./services/UserService";
import { VariableService } from "./services/VariableService";
import { VirtualHostService } from "./services/VirtualHostService";

export class DevopnessApiClient {
  actions: ActionService;
  apiTokens: ApiTokenService;
  applications: ApplicationService;
  credentials: CredentialService;
  cronjobs: CronJobService;
  daemons: DaemonService;
  environments: EnvironmentService;
  hookRequests: HookRequestService;
  hooks: HookService;
  logs: LogService;
  networkRules: NetworkRuleService;
  networks: NetworkService;
  organizations: OrganizationService;
  pipelines: PipelineService;
  projects: ProjectService;
  resourceEvents: ResourceEventService;
  resourceLinks: ResourceLinkService;
  roles: RoleService;
  search: SearchService;
  servers: ServerService;
  services: ServiceService;
  socialAccounts: SocialAccountService;
  sshKeys: SshKeyService;
  sslCertificates: SslCertificateService;
  static: StaticService;
  subnets: SubnetService;
  teamInvitations: TeamInvitationService;
  teams: TeamService;
  users: UserService;
  variables: VariableService;
  virtualHosts: VirtualHostService;

  private readonly clientState: ClientState;

  constructor(options?: ConfigurationOptions) {
    // keep the legacy static surface observable-equivalent to the pre-isolation
    // SDK: the newest client re-seeds the shared static configuration and its
    // apiToken, so direct-constructed services and the static accessors keep
    // the base 05ccab09 semantics. Client-owned services never read these.
    // one Configuration per client, instantiated exactly once: the static
    // legacy slot re-seed and the client's own ClientState share the same
    // instance. Client-owned services never read the static slot.
    const configuration = new Configuration(options || {});
    ApiBaseService.configuration = configuration;
    ApiBaseService.apiToken = configuration.apiToken;

    // one state per client instance: every service below shares it, so an
    // independently configured client can never see another client's tokens
    this.clientState = new ClientState(configuration);

    // we initialize the services explicitly, instead of auto initialize them on property declaration in the beginning of the class,
    // cause some (or all) of them depend on the per-client `clientState` be set. Furthermore, we ensure all assertions
    // for non provided required parameters are quickly returned to the end user before spending time loading extra resources
    this.actions = new ActionService(this.clientState);
    this.apiTokens = new ApiTokenService(this.clientState);
    this.applications = new ApplicationService(this.clientState);
    this.credentials = new CredentialService(this.clientState);
    this.cronjobs = new CronJobService(this.clientState);
    this.daemons = new DaemonService(this.clientState);
    this.environments = new EnvironmentService(this.clientState);
    this.hookRequests = new HookRequestService(this.clientState);
    this.hooks = new HookService(this.clientState);
    this.logs = new LogService(this.clientState);
    this.networkRules = new NetworkRuleService(this.clientState);
    this.networks = new NetworkService(this.clientState);
    this.organizations = new OrganizationService(this.clientState);
    this.pipelines = new PipelineService(this.clientState);
    this.projects = new ProjectService(this.clientState);
    this.resourceEvents = new ResourceEventService(this.clientState);
    this.resourceLinks = new ResourceLinkService(this.clientState);
    this.roles = new RoleService(this.clientState);
    this.search = new SearchService(this.clientState);
    this.servers = new ServerService(this.clientState);
    this.services = new ServiceService(this.clientState);
    this.socialAccounts = new SocialAccountService(this.clientState);
    this.sshKeys = new SshKeyService(this.clientState);
    this.sslCertificates = new SslCertificateService(this.clientState);
    this.static = new StaticService(this.clientState);
    this.subnets = new SubnetService(this.clientState);
    this.teamInvitations = new TeamInvitationService(this.clientState);
    this.teams = new TeamService(this.clientState);
    this.users = new UserService(this.clientState);
    this.variables = new VariableService(this.clientState);
    this.virtualHosts = new VirtualHostService(this.clientState);
    this.onTokenExpired = () => {
      // do nothing.
    };
  }

  public get apiToken(): string | undefined {
    return this.clientState.apiToken;
  }

  public set apiToken(value: string | undefined) {
    this.clientState.apiToken = value;
  }

  public get accessToken(): string {
    return this.clientState.accessToken;
  }

  public set accessToken(accessToken: string) {
    const MIN_TOKEN_LENGTH = 100;

    /**
     * As a complete access token validation rule might be too much to be implemented here, we
     * at least check for min length and return a substring of it to help users identify the
     * issue when first initializing this SDK from their apps
     */
    if (accessToken && accessToken.length < MIN_TOKEN_LENGTH) {
      throw new Error(
        `"${accessToken.substring(0, 10)} ..." doesn't seem to be a valid access token issued by Devopness API.`,
      );
    }

    this.clientState.accessToken = accessToken;
  }

  /**
   *
   * @summary Sets the callback function to be executed when the access token expires.
   * @param {function(string)} callback - The callback function to be executed.
   * This function should accept a single string parameter representing the expired access token.
   */
  public set onTokenExpired(callback: (accessToken: string) => void) {
    this.clientState.onTokenExpired = callback;
  }
}
