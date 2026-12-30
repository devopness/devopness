// response from https://api-docs.devopness.com/#tag/Static-Data-Permissions/operation/listStaticPermissions
import staticPermissions from "../_data/static_permissions.json";

/**
 * Formats Devopness API permission to human readable
 * @param unformattedPermission Devopness API permission
 * @return human readable formatted Devopness API permission
 */
export const formatPermissionHumanReadable = (unformattedPermission: string) => {
  const trimmedPermission = unformattedPermission.trim();
  const [resource_type, permission] = trimmedPermission.split(":");

  const titleCaseWords = (value: string, separator: string) =>
    value
      .split(separator)
      .filter((word) => word.length > 0)
      .map((word) => word[0].toUpperCase() + word.substring(1))
      .join(" ");

  // Computed lazily so malformed permissions (missing or empty segments)
  // return a best-effort fallback instead of crashing before the format
  // check below runs.
  const getDefaultValue = () => ({
    resource_type: resource_type ? titleCaseWords(resource_type, "-") : "",
    permission: permission ? titleCaseWords(permission, "_") : "",
  });

  const validPermissionFormat = /^([a-z-]+:[a-z_]+)$/;
  // NOTE: a valid permission should follow the rules below:
  // - only lowercase letters
  // - should include a resource-type (left) and permission_type (right) separated by ':'
  // - resource-type should be separated by '-'
  // - permission_type should be separated by '_'

  const isPermissionFormatValid = trimmedPermission.match(validPermissionFormat);
  if (!isPermissionFormatValid) return getDefaultValue();

  const defaultValue = getDefaultValue();

  const staticResource = staticPermissions.find(
    ({ resource_type: static_resource_type }) => static_resource_type == resource_type,
  );

  const foundStaticResource = staticResource;
  if (!foundStaticResource) return defaultValue;

  defaultValue.resource_type = staticResource.human_readable;
  const staticPermission = staticResource.permissions.find(
    ({ name: static_permission_name }) => static_permission_name == permission,
  );

  const foundStaticPermission = staticPermission;
  if (!foundStaticPermission) return defaultValue;

  defaultValue.permission = staticPermission.human_readable;
  return defaultValue;
};

/**
 * Look up the catalog hint for a `resource:operation` permission.
 * Dynamic placeholders such as `{resource_type}:read` have no catalog entry.
 */
export function getPermissionHint(unformattedPermission: string): string | undefined {
  const [resourceType, permission] = unformattedPermission.trim().split(":");

  return staticPermissions
    .find(({ resource_type }) => resource_type === resourceType)
    ?.permissions.find(({ name }) => name === permission)?.hint;
}
