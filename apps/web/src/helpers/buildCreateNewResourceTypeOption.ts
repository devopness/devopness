import { camelCase } from 'lodash'

import type { OptionProps } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'
import type { CamelCase } from 'src/utils/type-guards'

/**
 * Forms.Select Option configuration that does not depend on resourceType
 *
 * @see {src/components/Forms/Select/index.tsx:Select}
 */
const DEFAULT_CREATE_NEW_OPTION_PARAMS = {
  icon: 'add',
  isCreateLink: true,
} as const satisfies Omit<OptionProps, 'label' | 'value'>

/**
 * Format to be used when giving the option to create a new resource on Forms.Select
 *
 * This function only formats the arguments according to Forms.Select props
 *
 * @returns Forms.Select.options compatible object
 *
 * @see {src/components/Forms/Select/index.tsx:Select}
 */
function buildAddNewResourceTypeOption<
  TResourceType extends ResourceType | DevopnessResourceType,
>({
  resourceType,
  customLabel,
}: {
  resourceType: TResourceType
  customLabel?: string
}) {
  const resourceTypeHumanReadable =
    label[camelCase(resourceType) as CamelCase<typeof resourceType>]

  return {
    ...DEFAULT_CREATE_NEW_OPTION_PARAMS,
    value: `add-${resourceType}`,
    label: `Create a new ${customLabel || resourceTypeHumanReadable}`,
  } as const satisfies OptionProps
}

export { buildAddNewResourceTypeOption }
