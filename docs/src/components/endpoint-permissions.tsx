"use client";

import type { ReactNode } from "react";

import { Heading } from "fumadocs-ui/components/heading";

import type { EndpointPermissionEntry } from "@/lib/openapi-metadata";
import { getPermissionHint } from "@/utils/permissions";

interface EndpointPermissionsProps {
  entries: EndpointPermissionEntry[] | null;
  hasAuthHeader: boolean;
}

/**
 * Dynamic placeholders emitted by the API contract when a permission's
 * resource type or operation is only known from the target resource at request
 * time.
 */
enum PermissionPlaceholder {
  /** The target resource's type, such as `application` or `server`. */
  ResourceType = "{resource_type}",
  /** The action being performed, resolved from the Pipeline model. */
  Operation = "{operation}",
}

/** Semantic badge tone; each value maps to a `.devopness-tone-*` class in api-reference.css. */
enum PermissionTone {
  Read = "read",
  Create = "create",
  Change = "change",
  Destructive = "destructive",
  Action = "action",
  Other = "other",
}

const toneRules: Array<{
  tone: Exclude<PermissionTone, PermissionTone.Other>;
  keywords: string[];
  prefixes: string[];
}> = [
  {
    tone: PermissionTone.Read,
    keywords: ["read", "get_status"],
    prefixes: ["read_", "check_"],
  },
  {
    tone: PermissionTone.Create,
    keywords: ["create", "add"],
    prefixes: [],
  },
  {
    tone: PermissionTone.Destructive,
    keywords: ["delete", "remove", "revoke"],
    prefixes: [],
  },
  {
    tone: PermissionTone.Action,
    keywords: ["deploy", "restart", "start", "stop", "reload", "provision", "custom"],
    prefixes: [],
  },
  {
    tone: PermissionTone.Change,
    keywords: ["update", "archive", "unarchive", "link", "unlink", "rotate_key"],
    prefixes: ["pipeline_"],
  },
];

/**
 * Map a permission's operation to a semantic badge tone.
 * Unknown or dynamic operations fall back to the neutral `other` tone.
 */
function getPermissionTone(permission: string): PermissionTone {
  const action = permission.split(":")[1] ?? "";

  for (const rule of toneRules) {
    if (
      rule.keywords.includes(action) ||
      rule.prefixes.some((prefix) => action.startsWith(prefix))
    ) {
      return rule.tone;
    }
  }

  return PermissionTone.Other;
}

/** Render a contract placeholder as inline code so it stands out in the hint. */
function placeholder(name: PermissionPlaceholder) {
  return <code className="devopness-permission-placeholder">{name}</code>;
}

/**
 * Explain how dynamic placeholders resolve at request time, since they have
 * no static catalog entry.
 */
function getDynamicPermissionHint(permission: string): ReactNode | undefined {
  // Only dynamic permissions contain placeholders; static ones use the catalog hint.
  if (!permission.includes(PermissionPlaceholder.ResourceType)) return undefined;

  // Pipeline actions resolve both placeholders from the target resource at request time.
  if (permission.includes(PermissionPlaceholder.Operation)) {
    return (
      <>
        The {placeholder(PermissionPlaceholder.ResourceType)} and{" "}
        {placeholder(PermissionPlaceholder.Operation)} placeholders are resolved from the target
        resource at request time. Replace them with the resource type and the action being performed
        to get the concrete permission.
      </>
    );
  }

  // Variables and resource-permission checks resolve only the resource type.
  return (
    <>
      The {placeholder(PermissionPlaceholder.ResourceType)} placeholder is resolved from the target
      resource at request time. Replace it with the resource type (for example, application or
      server) to get the concrete permission.
    </>
  );
}

/**
 * Renders the required permissions section for an API endpoint using the same
 * heading and card structure as parameter sections.
 */
export function EndpointPermissions({ entries, hasAuthHeader }: EndpointPermissionsProps) {
  // Public endpoints have no authentication and no RBAC requirement, so an
  // empty section would only add noise. Authenticated endpoints with no RBAC
  // permissions still need to say so explicitly.
  if (entries === null || (entries.length === 0 && !hasAuthHeader)) return null;

  /** Row shown when an authenticated endpoint requires no RBAC permission. */
  function EmptyPermissionsRow() {
    return (
      <div className="devopness-permissions-row text-sm text-fd-muted-foreground">
        No RBAC permissions are required for this endpoint.
      </div>
    );
  }

  /** Row showing one permission with its tone, dynamic badge and hint. */
  function PermissionRow({ permission }: { permission: string }) {
    const hint = getPermissionHint(permission) ?? getDynamicPermissionHint(permission);
    const tone = getPermissionTone(permission);
    const isDynamic = permission.includes(PermissionPlaceholder.ResourceType);

    return (
      <div className="devopness-permissions-row">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <code className={`devopness-permission-name devopness-tone-${tone}`}>{permission}</code>
          {isDynamic && <span className="devopness-badge">dynamic</span>}
        </div>

        {hint && (
          <div className="mt-1 text-sm text-fd-muted-foreground">
            <p className="prose-no-margin">{hint}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="devopness-permissions-section flex min-w-0 flex-col gap-y-4">
      <div className="devopness-section-heading flex flex-wrap items-center gap-2 mt-10 mb-3 first:mt-0">
        <Heading as="h2" id="required-permissions" className="my-0!">
          Required permissions
        </Heading>
      </div>
      <div className="not-prose devopness-permissions">
        <div className="devopness-permissions-card rounded-xl border bg-fd-card">
          {entries.length === 0 ? (
            <EmptyPermissionsRow />
          ) : (
            entries.map((entry) => (
              <PermissionRow
                key={`${entry.method} ${entry.path} ${entry.permission}`}
                permission={entry.permission}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
