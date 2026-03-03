#!/usr/bin/env bun
/* eslint-disable no-console */
/**
 * Route Structure Validator
 *
 * Validates that TanStack Router resource routes follow the standardized naming convention.
 *
 * Usage:
 *   bun run validate:routes [path-pattern]
 *
 * Examples:
 *   bun run validate:routes daemons                    # Environment-level resource
 *   bun run validate:routes roles                      # Project-level resource
 *   bun run validate:routes all                        # All resources in default location
 *   bun run validate:routes project                    # All project-level resources
 *   bun run validate:routes environment                # All environment-level resources
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'fs'
import { basename, join } from 'path'

interface ValidationResult {
  resourceType: string
  path: string
  level: 'project' | 'environment'
  valid: boolean
  errors: string[]
  warnings: string[]
}

interface ResourceConfig {
  resourceType: string // e.g., "daemons"
  resourceTypePascalSingular: string // e.g., "Daemon"
  resourceIdParam: string // e.g., "$daemonId"
}

const PROJECT_ROUTES_PATH =
  'src/app/(client-router)/_routes/projects/$projectId'
const ENVIRONMENT_ROUTES_PATH =
  'src/app/(client-router)/_routes/projects/$projectId/environments/$environmentId'

/**
 * Resources that don't support edit operations
 * These are typically immutable resources (e.g., SSL certificates, services, subnets)
 */
const RESOURCES_WITHOUT_EDIT = [
  'ssl-certificates',
  'services',
  'subnets',
]

/**
 * Resources with separate edit forms (not reusing the add form)
 * These resources have significantly different workflows for add vs edit
 * and use a dedicated EditXxxForm component instead of shared XxxForm
 */
const RESOURCES_WITH_SEPARATE_EDIT_FORM = [
  'servers', // Has complex multi-step provisioning for add, simpler settings for edit
]

/**
 * Special cases for compound words that need non-standard capitalization
 */
const COMPOUND_WORD_OVERRIDES: Record<string, string> = {
  cronjobs: 'CronJob',
  cronjob: 'CronJob',
}

/**
 * Converts kebab-case to PascalCase and singularizes
 * Examples: "daemons" -> "Daemon", "ssh-keys" -> "SshKey", "virtual-hosts" -> "VirtualHost", "cronjobs" -> "CronJob"
 */
function toPascalCaseSingular(kebabCase: string): string {
  // Check for special compound word overrides first
  if (COMPOUND_WORD_OVERRIDES[kebabCase]) {
    return COMPOUND_WORD_OVERRIDES[kebabCase]
  }

  // Remove trailing 's' for plural (basic singularization)
  const singular = kebabCase.endsWith('s') ? kebabCase.slice(0, -1) : kebabCase

  // Check again after singularization
  if (COMPOUND_WORD_OVERRIDES[singular]) {
    return COMPOUND_WORD_OVERRIDES[singular]
  }

  return singular
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
}

/**
 * Special cases for resource ID params that need non-standard camelCase
 */
const RESOURCE_ID_OVERRIDES: Record<string, string> = {
  cronjobs: '$cronJobId',
  cronjob: '$cronJobId',
}

/**
 * Derives resource ID param from resource type
 * Examples: "daemons" -> "$daemonId", "ssh-keys" -> "$sshKeyId", "cronjobs" -> "$cronJobId"
 */
function toResourceIdParam(resourceType: string): string {
  // Check for special resource ID overrides first
  if (RESOURCE_ID_OVERRIDES[resourceType]) {
    return RESOURCE_ID_OVERRIDES[resourceType]
  }

  const singular = resourceType.endsWith('s')
    ? resourceType.slice(0, -1)
    : resourceType

  // Check again after singularization
  if (RESOURCE_ID_OVERRIDES[singular]) {
    return RESOURCE_ID_OVERRIDES[singular]
  }

  const camelCase = singular
    .split('-')
    .map((word, i) =>
      i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('')
  return `$${camelCase}Id`
}

/**
 * Checks if a file contains a specific import statement
 */
function fileContainsImport(filePath: string, importPath: string): boolean {
  if (!existsSync(filePath)) return false
  const content = readFileSync(filePath, 'utf-8')
  // Check for both single and double quotes
  return (
    content.includes(`from '${importPath}'`) ||
    content.includes(`from "${importPath}"`)
  )
}

/**
 * Validates a single resource type route structure
 */
function validateResourceRoute(
  resourceTypePath: string,
  level: 'project' | 'environment'
): ValidationResult {
  const resourceType = basename(resourceTypePath)
  const config: ResourceConfig = {
    resourceType,
    resourceTypePascalSingular: toPascalCaseSingular(resourceType),
    resourceIdParam: toResourceIdParam(resourceType),
  }

  const result: ValidationResult = {
    resourceType,
    path: resourceTypePath,
    level,
    valid: true,
    errors: [],
    warnings: [],
  }

  // Check if resource directory exists
  if (!existsSync(resourceTypePath)) {
    result.valid = false
    result.errors.push(`Resource directory does not exist: ${resourceTypePath}`)
    return result
  }

  // Skip special directories that aren't resources
  const skipDirectories = [
    '-components',
    'actions',
    'archive',
    'unarchive',
    'edit',
  ]
  if (skipDirectories.includes(resourceType)) {
    result.warnings.push(
      `Skipping special directory: ${resourceType} (not a resource type)`
    )
    return result
  }

  // Check if this resource supports edit operations
  const supportsEdit = !RESOURCES_WITHOUT_EDIT.includes(resourceType)

  // Required structure checks
  const checks = [
    {
      path: join(resourceTypePath, 'index.tsx'),
      description: 'List route (index.tsx)',
      required: true,
    },
    {
      path: join(resourceTypePath, '-components'),
      description: 'Shared components directory (-components/)',
      required: true,
    },
    {
      path: join(
        resourceTypePath,
        '-components',
        `${config.resourceTypePascalSingular}Form`
      ),
      description: `Form component directory (-components/${config.resourceTypePascalSingular}Form/)`,
      required: true,
    },
    {
      path: join(
        resourceTypePath,
        '-components',
        `${config.resourceTypePascalSingular}Form`,
        'index.tsx'
      ),
      description: `Form component file (-components/${config.resourceTypePascalSingular}Form/index.tsx)`,
      required: true,
    },
    {
      path: join(
        resourceTypePath,
        '-components',
        `${config.resourceTypePascalSingular}Details`
      ),
      description: `Details component directory (-components/${config.resourceTypePascalSingular}Details/)`,
      required: true,
    },
    {
      path: join(
        resourceTypePath,
        '-components',
        `${config.resourceTypePascalSingular}Details`,
        'index.tsx'
      ),
      description: `Details component file (-components/${config.resourceTypePascalSingular}Details/index.tsx)`,
      required: true,
    },
    {
      path: join(resourceTypePath, 'add'),
      description: 'Add route directory (add/)',
      required: true,
    },
    {
      path: join(resourceTypePath, 'add', 'index.tsx'),
      description: 'Add route entry point (add/index.tsx)',
      required: true,
    },
    {
      path: join(resourceTypePath, config.resourceIdParam),
      description: `Details route directory (${config.resourceIdParam}/)`,
      required: true,
    },
    {
      path: join(resourceTypePath, config.resourceIdParam, 'index.tsx'),
      description: `Details route entry point (${config.resourceIdParam}/index.tsx)`,
      required: true,
    },
    {
      path: join(resourceTypePath, config.resourceIdParam, 'edit'),
      description: `Edit route directory (${config.resourceIdParam}/edit/)`,
      required: supportsEdit,
    },
    {
      path: join(resourceTypePath, config.resourceIdParam, 'edit', 'index.tsx'),
      description: `Edit route entry point (${config.resourceIdParam}/edit/index.tsx)`,
      required: supportsEdit,
    },
    {
      path: join(resourceTypePath, 'actions'),
      description: 'Actions route directory (actions/)',
      required: true,
    },
    {
      path: join(resourceTypePath, 'actions', 'index.tsx'),
      description: 'Actions route entry point (actions/index.tsx)',
      required: true,
    },
    {
      path: join(resourceTypePath, config.resourceIdParam, 'actions'),
      description: `Resource-specific actions directory (${config.resourceIdParam}/actions/)`,
      required: true,
    },
    {
      path: join(
        resourceTypePath,
        config.resourceIdParam,
        'actions',
        'index.tsx'
      ),
      description: `Resource-specific actions entry point (${config.resourceIdParam}/actions/index.tsx)`,
      required: true,
    },
  ]

  // Add checks for resources with separate edit forms
  if (RESOURCES_WITH_SEPARATE_EDIT_FORM.includes(resourceType)) {
    checks.push(
      {
        path: join(
          resourceTypePath,
          '-components',
          `Edit${config.resourceTypePascalSingular}Form`
        ),
        description: `Edit form component directory (-components/Edit${config.resourceTypePascalSingular}Form/)`,
        required: true,
      },
      {
        path: join(
          resourceTypePath,
          '-components',
          `Edit${config.resourceTypePascalSingular}Form`,
          'index.tsx'
        ),
        description: `Edit form component file (-components/Edit${config.resourceTypePascalSingular}Form/index.tsx)`,
        required: true,
      }
    )
  }

  // Run structure checks
  for (const check of checks) {
    if (!existsSync(check.path)) {
      if (check.required) {
        result.valid = false
        result.errors.push(`Missing: ${check.description}`)
      } else {
        result.warnings.push(`Optional missing: ${check.description}`)
      }
    }
  }

  // Anti-pattern checks (things that should NOT exist)
  const antiPatterns = [
    {
      path: join(resourceTypePath, 'add', '-components'),
      description:
        'Form in add/-components/ (should be in -components/ instead)',
    },
    {
      path: join(
        resourceTypePath,
        config.resourceIdParam,
        'edit',
        '-components'
      ),
      description:
        'Components in edit/-components/ (should import from shared -components/)',
    },
    {
      path: join(resourceTypePath, config.resourceIdParam, '-components'),
      description:
        'Components in $resourceId/-components/ (Details should be in shared -components/)',
    },
  ]

  for (const antiPattern of antiPatterns) {
    if (existsSync(antiPattern.path)) {
      result.valid = false
      result.errors.push(`❌ Anti-pattern detected: ${antiPattern.description}`)
    }
  }

  // Import validation checks
  const addRoutePath = join(resourceTypePath, 'add', 'index.tsx')
  const editRoutePath = join(
    resourceTypePath,
    config.resourceIdParam,
    'edit',
    'index.tsx'
  )
  const detailsRoutePath = join(
    resourceTypePath,
    config.resourceIdParam,
    'index.tsx'
  )

  if (existsSync(addRoutePath)) {
    const expectedImport = `../-components/${config.resourceTypePascalSingular}Form`
    if (!fileContainsImport(addRoutePath, expectedImport)) {
      result.valid = false
      result.errors.push(
        `Add route (add/index.tsx) must import from '${expectedImport}'`
      )
    }
  }

  if (existsSync(editRoutePath)) {
    // Skip import validation for resources with separate edit forms
    if (!RESOURCES_WITH_SEPARATE_EDIT_FORM.includes(resourceType)) {
      const expectedImport = `../../-components/${config.resourceTypePascalSingular}Form`
      if (!fileContainsImport(editRoutePath, expectedImport)) {
        result.valid = false
        result.errors.push(
          `Edit route (${config.resourceIdParam}/edit/index.tsx) must import from '${expectedImport}'`
        )
      }
    } else {
      // For resources with separate edit forms, check for EditXxxForm
      const expectedImport = `../../-components/Edit${config.resourceTypePascalSingular}Form`
      if (!fileContainsImport(editRoutePath, expectedImport)) {
        result.warnings.push(
          `Edit route uses separate edit form. Expected import: '${expectedImport}'`
        )
      }
    }
  }

  if (existsSync(detailsRoutePath)) {
    const expectedImport = `../-components/${config.resourceTypePascalSingular}Details`
    if (!fileContainsImport(detailsRoutePath, expectedImport)) {
      result.valid = false
      result.errors.push(
        `Details route (${config.resourceIdParam}/index.tsx) must import from '${expectedImport}'`
      )
    }
  }

  // Check for export names in Form and Details components
  const formComponentPath = join(
    resourceTypePath,
    '-components',
    `${config.resourceTypePascalSingular}Form`,
    'index.tsx'
  )
  if (existsSync(formComponentPath)) {
    const content = readFileSync(formComponentPath, 'utf-8')
    const expectedExport = `export { ${config.resourceTypePascalSingular}Form }`
    if (!content.includes(expectedExport)) {
      result.warnings.push(`Form component should export as: ${expectedExport}`)
    }
  }

  const detailsComponentPath = join(
    resourceTypePath,
    '-components',
    `${config.resourceTypePascalSingular}Details`,
    'index.tsx'
  )
  if (existsSync(detailsComponentPath)) {
    const content = readFileSync(detailsComponentPath, 'utf-8')
    const expectedExport = `export { ${config.resourceTypePascalSingular}Details }`
    if (!content.includes(expectedExport)) {
      result.warnings.push(
        `Details component should export as: ${expectedExport}`
      )
    }
  }

  return result
}

/**
 * Gets all resource type directories in a given path
 */
function getAllResourcesInPath(basePath: string): string[] {
  if (!existsSync(basePath)) {
    return []
  }

  return readdirSync(basePath)
    .filter((name) => {
      const fullPath = join(basePath, name)
      return statSync(fullPath).isDirectory() && !name.startsWith('.')
    })
    .map((name) => join(basePath, name))
}

/**
 * Prints validation results
 */
function printResults(results: ValidationResult[]): void {
  console.log('\n' + '='.repeat(80))
  console.log('ROUTE STRUCTURE VALIDATION RESULTS')
  console.log('='.repeat(80) + '\n')

  let totalValid = 0
  let totalInvalid = 0
  let totalSkipped = 0

  for (const result of results) {
    // Skip special directories
    if (
      result.warnings.length === 1 &&
      result.warnings[0].includes('not a resource type')
    ) {
      totalSkipped++
      continue
    }

    if (result.valid) {
      totalValid++
      console.log(`✅ ${result.resourceType} (${result.level}-level)`)
      if (result.warnings.length > 0) {
        console.log(`   Warnings:`)
        result.warnings.forEach((w) => console.log(`   ⚠️  ${w}`))
      }
    } else {
      totalInvalid++
      console.log(`❌ ${result.resourceType} (${result.level}-level)`)
      result.errors.forEach((e) => console.log(`   ❌ ${e}`))
      if (result.warnings.length > 0) {
        result.warnings.forEach((w) => console.log(`   ⚠️  ${w}`))
      }
    }
    console.log()
  }

  console.log('='.repeat(80))
  console.log(
    `Summary: ${totalValid} valid, ${totalInvalid} invalid, ${totalSkipped} skipped (${results.length} total)`
  )
  console.log('='.repeat(80) + '\n')

  if (totalInvalid > 0) {
    process.exit(1)
  }
}

/**
 * Main function
 */
function main() {
  const args = process.argv.slice(2)
  const pathPattern = args[0] || 'all'

  let resourcesToValidate: Array<{
    path: string
    level: 'project' | 'environment'
  }> = []

  if (pathPattern === 'all') {
    // Validate all resources in both locations
    const projectResources = getAllResourcesInPath(PROJECT_ROUTES_PATH).map(
      (path) => ({ path, level: 'project' as const })
    )
    const environmentResources = getAllResourcesInPath(
      ENVIRONMENT_ROUTES_PATH
    ).map((path) => ({ path, level: 'environment' as const }))
    resourcesToValidate = [
      ...projectResources,
      ...environmentResources,
    ]

    if (resourcesToValidate.length === 0) {
      console.error('No resources found to validate')
      process.exit(1)
    }
    console.log(
      `Validating all ${resourcesToValidate.length} resources in both project and environment levels...\n`
    )
  } else if (pathPattern === 'project') {
    // Validate only project-level resources
    resourcesToValidate = getAllResourcesInPath(PROJECT_ROUTES_PATH).map(
      (path) => ({ path, level: 'project' as const })
    )
    console.log(
      `Validating ${resourcesToValidate.length} project-level resources...\n`
    )
  } else if (pathPattern === 'environment') {
    // Validate only environment-level resources
    resourcesToValidate = getAllResourcesInPath(ENVIRONMENT_ROUTES_PATH).map(
      (path) => ({ path, level: 'environment' as const })
    )
    console.log(
      `Validating ${resourcesToValidate.length} environment-level resources...\n`
    )
  } else {
    // Try to find the resource in either location
    const projectResourcePath = join(PROJECT_ROUTES_PATH, pathPattern)
    const environmentResourcePath = join(ENVIRONMENT_ROUTES_PATH, pathPattern)

    if (existsSync(environmentResourcePath)) {
      resourcesToValidate = [
        { path: environmentResourcePath, level: 'environment' },
      ]
      console.log(`Validating environment-level resource: ${pathPattern}\n`)
    } else if (existsSync(projectResourcePath)) {
      resourcesToValidate = [
        { path: projectResourcePath, level: 'project' },
      ]
      console.log(`Validating project-level resource: ${pathPattern}\n`)
    } else {
      console.error(
        `Resource not found: ${pathPattern}\nTried:\n  - ${projectResourcePath}\n  - ${environmentResourcePath}`
      )
      process.exit(1)
    }
  }

  const results = resourcesToValidate.map(({ path, level }) =>
    validateResourceRoute(path, level)
  )
  printResults(results)
}

// Run if executed directly
if (import.meta.main) {
  main()
}
