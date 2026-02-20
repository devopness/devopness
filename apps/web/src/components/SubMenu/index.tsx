'use client'

import { types } from 'util'
import React, { Fragment, useMemo } from 'react'
import NextLink from 'next/link'
import { useRouter } from 'next/navigation'
import type { ButtonProps, DropdownOption } from '@devopness/ui-react'
import { Button, Dropdown, Link, Popover, Tooltip } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import type { NavigateFn } from '@tanstack/react-router'
import type { HelpCenter } from 'src/components/HelpCenter'
import NavigationLink from 'src/components/NavigationLink'
import { Analytics } from 'src/helpers/Analytics'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { getColor } from 'src/helpers/theme'
import type { ValidPathSegment } from 'src/utils/joinPaths'
import { joinPaths } from 'src/utils/joinPaths'
import { removeOwnerSlugFromPath } from 'src/utils/removeOwnerSlugFromPath'
import { isDefined } from 'src/utils/type-guards'

import { DesktopButtons } from './DesktopButton'
import { MobileButton } from './MobileButton'
import type { NavigateOptionProps } from './Navigate'
import Navigate from './Navigate'
import {
  Container,
  ContainerIcon,
  DropdownSubmenuActions,
  NavigateWrapper,
  WrapperDiv,
} from './styled'

const SUBMENU_ICON_SIZE = 18

enum SubMenuButtonType {
  AppRouterLink = 'appRouterLink',
  NavigationLink = 'link',
  Dialog = 'dialog',
  Dropdown = 'dropdown',
}

type HelpCenter = {
  footer?: React.ReactNode
  onClose?: () => void | Promise<void>
}

type SubMenuButtonProps = Omit<ButtonProps, 'onClick'> & {
  /**
   * Supported action types
   * */
  typeAction: SubMenuButtonType
  /**
   * Button description
   */
  label?: string | JSX.Element
  /**
   * Action type: dropdown
   * Navigation options available from the drop-down menu
   */
  list?: DropdownOption[]
  /**
   * Display control
   */
  notAppear?: boolean
  hideDropdownIcon?: boolean
  tooltip?: { value: string }
  url?: string
} & Pick<
    React.ComponentPropsWithoutRef<typeof NavigationLink>,
    'isExternalUrl' | 'target'
  >

type SubmenuButtonError = {
  message: string
}

type SubmenuButton = {
  enable?: boolean
  errors?: SubmenuButtonError
}

type ActionButtonsProps = {
  deploy?: SubmenuButton
  actions?: SubmenuButton & {
    /** Renders actions dropdown instead of button */
    operations?: (Pick<DropdownOption, 'label'> & { name: string })[]
  }
  add?: SubmenuButton & {
    resourceTypeHumanReadable: string
  }
}

type CrudButtonsProps = {
  settings?: Pick<SubmenuButton, 'errors'> & {
    archive?: boolean
    unarchive?: boolean
  }
  edit?: SubmenuButton
  remove?: SubmenuButton
  revoke?: SubmenuButton
}

type SubmenuButtonPaths =
  | 'edit'
  | 'remove'
  | 'revoke'
  | 'deploy'
  | 'actions'
  | 'archive'
  | 'unarchive'
  | 'add'

type SubmenuButtonsProps = {
  navigateUrl: (
    pathname: SubmenuButtonPaths | Omit<string, SubmenuButtonPaths>
  ) => string
} & ActionButtonsProps &
  CrudButtonsProps

type SubMenuProps = {
  /**
   * Navigation crumbs
   */
  navigateCrumbs?: NavigateOptionProps[]
  /**
   * Navigation buttons
   *
   * @deprecated avoid duplicating button declaration
   *
   * move button declaration to component instead
   *
   * Use this for subresource buttons,
   * not included in actions or crud
   * groups
   */
  navigateButtons?: SubMenuButtonProps[]
  /**
   * URL to load help docs
   */
  helpLink: string
  helpCenter?: HelpCenter
  /**
   * Extended compatibility with Next.js App Router
   */
  usingLegacyWebapp: boolean
  /**
   * TanStack Router navigate function
   */
  navigate: NavigateFn
} & SubmenuButtonsProps

function GenericSubmenuButton({
  label,
  url,
  enable,
  errors,
  ...buttonProps
}: {
  label: string
  url: string
} & SubmenuButton &
  ButtonProps) {
  const isMobile = useMediaQuery('(max-width:600px)')
  if (!enable) return <></>

  return (
    <Tooltip
      title={errors?.message ?? ''}
      style={{
        width: isMobile ? '100%' : 'auto',
        display: isMobile ? 'flex' : '',
      }}
    >
      <WrapperDiv
        cursor={isDefined(errors) ? 'not-allowed' : 'auto'}
        style={{
          width: '100%',
        }}
      >
        <ConditionalWrapper
          condition={!isDefined(errors)}
          wrapper={(children) => (
            <NavigationLink
              to={url}
              style={{
                display: 'flex',
                marginRight: 'auto',
                width: '100%',
              }}
              hideUnderline
              hideUnderlineOnHover
            >
              {children}
            </NavigationLink>
          )}
        >
          <Button
            noMargin
            typeSize="medium"
            style={{
              width: '100%',
              display: 'flex',
            }}
            noPointerEvents={isDefined(errors)}
            disabled={isDefined(errors)}
            {...buttonProps}
          >
            {label}
          </Button>
        </ConditionalWrapper>
      </WrapperDiv>
    </Tooltip>
  )
}

/**
 * TODO: Remove this function if it remains after DVN-1789
 * @see {@link https://devopness.atlassian.net/browse/DVN-1789}
 *
 * @deprecated use boolean pattern instead
 */
function SubMenuButtons({ data }: { data: SubMenuButtonProps[] | undefined }) {
  const createButton = (props: SubMenuButtonProps, index: number) => {
    const {
      url: redirectUrl,
      label,
      typeAction,
      list,
      notAppear,
      hideDropdownIcon,
      isExternalUrl,
      target = '_self',
      ...restProps
    } = props
    const tooltipValue = restProps?.tooltip?.value ?? restProps?.title
    if (notAppear) {
      return <Fragment />
    }

    switch (typeAction) {
      case 'appRouterLink':
        return (
          <ConditionalWrapper
            condition={!!tooltipValue}
            wrapper={(children) => (
              <Tooltip
                title={tooltipValue!}
                style={{
                  marginLeft: '15px',
                }}
              >
                {children}
              </Tooltip>
            )}
          >
            <WrapperDiv
              cursor={restProps.disabled ? 'not-allowed' : 'auto'}
              $padding={tooltipValue ? 'auto' : '0 0 0 15px'}
            >
              <ConditionalWrapper
                condition={!restProps.disabled}
                wrapper={(children) => (
                  <NextLink
                    href={redirectUrl as string}
                    style={{
                      display: 'block',
                      marginRight: 'auto',
                      textDecoration: 'none',
                    }}
                    target={target}
                  >
                    {children}
                  </NextLink>
                )}
              >
                <Button
                  id={`button_submenu_${index}`}
                  key={`button_submenu_${index}`}
                  noMargin
                  typeSize="medium"
                  noPointerEvents={!!tooltipValue}
                  {...restProps}
                >
                  {label}
                </Button>
              </ConditionalWrapper>
            </WrapperDiv>
          </ConditionalWrapper>
        )
      case 'dropdown':
        return (
          <WrapperDiv
            cursor={restProps.disabled ? 'not-allowed' : 'auto'}
            $padding="0 0 0 15px"
          >
            <Dropdown
              tooltip={tooltipValue}
              id={`dropdown_submenu${index}`}
              key={`dropdown_submenu${index}`}
              anchorType="button"
              label={label}
              options={list}
              hideLabel={!label}
              hideDropdownIcon={hideDropdownIcon}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              buttonProps={{
                revertOrientation: true,
                ...restProps,
              }}
            />
          </WrapperDiv>
        )
      default:
        return (
          <ConditionalWrapper
            condition={!!tooltipValue}
            wrapper={(children) => (
              <Tooltip
                title={tooltipValue!}
                style={{
                  marginLeft: '15px',
                }}
              >
                {children}
              </Tooltip>
            )}
          >
            <WrapperDiv
              cursor={restProps.disabled ? 'not-allowed' : 'auto'}
              $padding={tooltipValue ? 'auto' : '0 0 0 15px'}
            >
              <ConditionalWrapper
                condition={!restProps.disabled}
                wrapper={(children) => (
                  <NavigationLink
                    to={redirectUrl}
                    style={{
                      display: 'block',
                      marginRight: 'auto',
                    }}
                    hideUnderline
                    isExternalUrl={isExternalUrl}
                    hideExternalUrlIcon
                    target={target}
                    hideUnderlineOnHover
                  >
                    {children}
                  </NavigationLink>
                )}
              >
                <Button
                  id={`button_submenu_${index}`}
                  key={`button_submenu_${index}`}
                  noMargin
                  typeSize="medium"
                  noPointerEvents={!!tooltipValue}
                  {...restProps}
                >
                  {label}
                </Button>
              </ConditionalWrapper>
            </WrapperDiv>
          </ConditionalWrapper>
        )
    }
  }

  const generatedButtons = useMemo(
    () => data?.map((button, index) => createButton(button, index)),
    [
      data,
    ]
  )

  if (!isDefined(generatedButtons)) return <Fragment />

  return <>{...generatedButtons}</>
}

function ActionButtons({
  navigateUrl,
  styles,
  navigate,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateUrl'> &
  ActionButtonsProps & {
    styles?: React.CSSProperties
    navigate?: NavigateFn
  }) {
  const { resourceTypeHumanReadable, ...addProps } = navigateButtons.add ?? {}

  const normalizedPath = removeOwnerSlugFromPath(location.pathname)

  return (
    <div
      style={{
        display: 'flex',
        gap: '5px',
        ...(styles || {}),
      }}
    >
      <GenericSubmenuButton
        label="deploy"
        url={navigateUrl('deploy')}
        {...navigateButtons.deploy}
        buttonType="Default"
      />
      <GenericSubmenuButton
        label="actions"
        url={navigateUrl('actions')}
        errors={navigateButtons.actions?.errors}
        enable={
          !!navigateButtons.actions?.enable &&
          !isDefined(navigateButtons.actions?.operations)
        }
        buttonType="outlinedSecondary"
      />
      {isDefined(navigateButtons.actions) &&
        navigateButtons.actions.enable &&
        isDefined(navigateButtons.actions.operations) && (
          <WrapperDiv
            cursor={
              isDefined(navigateButtons.actions.errors) ? 'not-allowed' : 'auto'
            }
          >
            <DropdownSubmenuActions
              id="dropdown_submenu_actions"
              label="actions"
              anchorType="button"
              tooltip={
                isDefined(navigateButtons.actions.errors)
                  ? navigateButtons.actions.errors.message
                  : ''
              }
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              buttonProps={{
                revertOrientation: true,
                buttonType: 'outlinedSecondary',
                disabled:
                  isDefined(navigateButtons.actions.errors) ||
                  Object.keys(navigateButtons.actions).length === 0,
                style: {
                  width: '100%',
                },
              }}
              options={
                [
                  ...navigateButtons.actions.operations.map(
                    ({ name, label, ...operation }) => ({
                      url: navigateUrl(name),
                      label: label,
                      linkProps: {
                        hideExternalUrlIcon: true,
                        target: '_self' as const,
                      },
                      ...operation,
                    })
                  ),
                  {
                    label: 'View previous actions',
                    brokenSequence: true,
                    url: navigateUrl('actions'),
                    linkProps: {
                      hideExternalUrlIcon: true,
                      target: '_self' as const,
                    },
                  },
                ] satisfies DropdownOption[]
              }
            />
          </WrapperDiv>
        )}
      <GenericSubmenuButton
        label={`add ${resourceTypeHumanReadable ?? ''}`}
        /**
         * Fixes navigation from the slugged project summary route (`/@ownerSlug/projects`).
         *
         * When accessing the summary under a slugged path, internal navigation links
         * (e.g., to `/projects/add` or `/projects/:projectId`)
         * were incorrectly preserving the slug prefix, resulting in invalid routes
         * like `/@ownerSlug/projects/add`, which don’t have a matching route.
         *
         * This adjustment ensures that navigation from the slugged summary route
         * always redirects to the correct base path under `/projects`, which is
         * where the project details and nested routes are defined.
         */
        url={joinPaths([
          normalizedPath as ValidPathSegment,
          'add',
        ])}
        {...addProps}
        buttonType="Default"
      />
    </div>
  )
}

function CrudButtons({
  navigateUrl,
  styles,
  navigate,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateUrl'> &
  CrudButtonsProps & { styles?: React.CSSProperties; navigate: NavigateFn }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        ...(styles || {}),
      }}
    >
      {isDefined(navigateButtons.settings) && (
        <WrapperDiv
          cursor={
            isDefined(navigateButtons.settings.errors) ? 'not-allowed' : 'auto'
          }
        >
          <Dropdown
            id="dropdown_submenu_settings"
            label="settings"
            anchorType="button"
            tooltip={
              isDefined(navigateButtons.settings)
                ? navigateButtons.settings.errors?.message
                : ''
            }
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            buttonProps={{
              revertOrientation: true,
              noPadding: true,
              buttonType: 'borderless',
              icon: 'config',
              color: getColor('blue.800'),
              disabled:
                isDefined(navigateButtons.settings.errors) ||
                Object.keys(navigateButtons.settings).length === 0,
              iconSize: SUBMENU_ICON_SIZE,
            }}
            options={(
              [
                {
                  key: 'archive',
                  label: 'Archive',
                  brokenSequence: true,
                  color: 'red.500',
                  linkProps: {
                    hideExternalUrlIcon: true,
                    target: '_self' as const,
                  },
                  onClick: () =>
                    navigate({ to: navigateUrl('archive') as any }),
                },
                {
                  key: 'unarchive',
                  label: 'Unarchive',
                  brokenSequence: true,
                  color: 'red.500',
                  linkProps: {
                    hideExternalUrlIcon: true,
                    target: '_self' as const,
                  },
                  onClick: () =>
                    navigate({ to: navigateUrl('unarchive') as any }),
                },
              ] satisfies Array<
                DropdownOption & {
                  /**
                   * settings key to determine whether to show, or not, this button
                   */
                  key: keyof NonNullable<SubMenuProps['settings']>
                }
              >
            )
              // By default, all buttons will be hidden, use settings.{button_key} to enable them
              .filter(
                (button) =>
                  isDefined(navigateButtons.settings) &&
                  navigateButtons.settings[button.key]
              )
              .map(({ key, ...dropdownOptions }) => dropdownOptions)}
          />
        </WrapperDiv>
      )}
      <GenericSubmenuButton
        label="edit"
        url={navigateUrl('edit')}
        {...navigateButtons.edit}
        noPadding
        icon="edit"
        iconColor={getColor('blue.800')}
        buttonType="borderless"
        color={getColor('blue.800')}
        iconSize={SUBMENU_ICON_SIZE}
      />
      <GenericSubmenuButton
        label="remove"
        url={navigateUrl('remove')}
        {...navigateButtons.remove}
        noPadding
        icon="delete"
        buttonType="borderless"
        color={getColor('red.500')}
        iconSize={SUBMENU_ICON_SIZE}
      />
      {navigateButtons.revoke?.enable && (
        <Tooltip title={navigateButtons.revoke?.errors?.message ?? ''}>
          <WrapperDiv
            cursor={
              isDefined(navigateButtons.revoke?.errors) ? 'not-allowed' : 'auto'
            }
          >
            <Button
              noPadding
              icon="delete"
              buttonType="borderless"
              color={getColor('red.500')}
              iconSize={SUBMENU_ICON_SIZE}
              onClick={() => navigate({ to: navigateUrl('revoke') as any })}
              disabled={isDefined(navigateButtons.revoke?.errors)}
              noPointerEvents={isDefined(navigateButtons.revoke?.errors)}
              typeSize="medium"
            >
              revoke
            </Button>
          </WrapperDiv>
        </Tooltip>
      )}
    </div>
  )
}

function SubMenuIndividualButton({
  typeAction,
  label,
  list,
  url,
  tooltip,
  isExternalUrl,
  hideDropdownIcon,
  ...rest
}: SubMenuButtonProps) {
  const tooltipValue = tooltip?.value ?? rest.title

  if (rest.notAppear) return null

  if (typeAction === 'dropdown') {
    return (
      <WrapperDiv cursor="auto">
        <Dropdown
          tooltip={tooltipValue}
          id={`dropdown_submenu_individual`}
          anchorType="button"
          label={label}
          options={list}
          hideLabel={!label}
          hideDropdownIcon={hideDropdownIcon}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          buttonProps={{
            revertOrientation: true,
            ...rest,
          }}
        />
      </WrapperDiv>
    )
  }

  return (
    <ConditionalWrapper
      condition={!!tooltipValue}
      wrapper={(children) => (
        <Tooltip title={tooltipValue!}>{children}</Tooltip>
      )}
    >
      <WrapperDiv
        cursor="auto"
        style={{
          width: '100%',
        }}
      >
        <ConditionalWrapper
          condition={!rest.disabled}
          wrapper={(children) => (
            <NavigationLink
              to={url}
              isExternalUrl={isExternalUrl}
              hideExternalUrlIcon
              target="_self"
              hideUnderline
              hideUnderlineOnHover
              style={{
                width: '100%',
                marginRight: '0',
              }}
            >
              {children}
            </NavigationLink>
          )}
        >
          <Button
            noMargin
            typeSize="medium"
            noPointerEvents={!!tooltipValue}
            {...rest}
            style={{
              width: '100%',
            }}
          >
            {label}
          </Button>
        </ConditionalWrapper>
      </WrapperDiv>
    </ConditionalWrapper>
  )
}

function ThreeDots() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
      }}
    >
      <div
        style={{
          width: '3px',
          height: '3px',
          backgroundColor: 'black',
          borderRadius: '100%',
        }}
      ></div>
      <div
        style={{
          width: '3px',
          height: '3px',
          backgroundColor: 'black',
          borderRadius: '100%',
        }}
      ></div>
      <div
        style={{
          width: '3px',
          height: '3px',
          backgroundColor: 'black',
          borderRadius: '100%',
        }}
      ></div>
    </div>
  )
}

function SubMenu({
  navigateCrumbs,
  navigateButtons: deprecatedNavigateButtons,
  helpCenter,
  helpLink,
  usingLegacyWebapp,
  navigate,
  ...buttonGroupsProps
}: SubMenuProps) {
  const [
    anchorEl,
    setAnchorEl,
  ] = React.useState<HTMLDivElement | null>(null)
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const helpLinkWithoutQueryParams = helpLink.split('?')[0]

  const handleClick = () => {
    Analytics.trackActionEvent('Help Button Clicked', {
      page_title: document.title,
    })
    setAnchorEl(anchorRef.current)
  }

  const open = Boolean(anchorEl)

  const isNavigateButtonsVisible = (deprecatedNavigateButtons?.length ?? 0) > 0
  const isActionsGroupVisible =
    buttonGroupsProps.deploy?.enable || buttonGroupsProps.actions?.enable
  const isCrudGroupVisible =
    buttonGroupsProps.edit?.enable ||
    buttonGroupsProps.remove?.enable ||
    buttonGroupsProps.revoke?.enable ||
    isDefined(buttonGroupsProps.settings)

  const showActionsDivider = isNavigateButtonsVisible && isActionsGroupVisible
  const showCrudDivider =
    (isNavigateButtonsVisible || isActionsGroupVisible) && isCrudGroupVisible

  function NavigateCrumbs() {
    return (
      <NavigateWrapper>
        {navigateCrumbs &&
          navigateCrumbs.map(
            (navigateOption: NavigateOptionProps, index: number) => (
              <Navigate
                key={navigateOption.label}
                isLastNavigate={index + 1 === navigateCrumbs.length}
                navigateOption={navigateOption}
              />
            )
          )}
      </NavigateWrapper>
    )
  }

  return (
    <Container
      style={{
        borderBottom: '1px solid #E3E3E3',
        borderTop: '1px solid #E3E3E3',
      }}
    >
      <Popover
        title="Help Documentation"
        anchorEl={anchorEl}
        onClose={async () => {
          const isAsyncOnClose = types.isAsyncFunction(helpCenter?.onClose)
          if (helpCenter?.onClose && !types.isAsyncFunction)
            helpCenter.onClose()
          else if (helpCenter?.onClose && isAsyncOnClose)
            await helpCenter?.onClose()
          setAnchorEl(null)
        }}
        open={open}
        footer={
          <>
            {helpCenter?.footer}
            <Link to={helpLinkWithoutQueryParams}>Open in a new window</Link>
          </>
        }
      >
        <iframe
          src={helpLink}
          style={{
            paddingLeft: '1rem',
          }}
        />
      </Popover>
      <ContainerIcon>
        <Button
          buttonType="borderless"
          iconSize={33}
          icon="home"
          noMargin
          noIconMargin
          noPadding
          onClick={() => navigate({ to: '/projects' })}
          color={getColor('purple.800')}
        />
      </ContainerIcon>
      <NavigateCrumbs />
      <DesktopButtons
        isShowActionsDivider={!!showActionsDivider}
        isShowCrudDivider={showCrudDivider}
        handleClick={handleClick}
        {...buttonGroupsProps}
        navigateButtons={deprecatedNavigateButtons}
        navigate={navigate}
        ref={anchorRef}
      />
      <MobileButton
        handleClick={handleClick}
        {...buttonGroupsProps}
        navigateButtons={deprecatedNavigateButtons}
        navigate={navigate}
        ref={anchorRef}
      />
    </Container>
  )
}

export default SubMenu

export type {
  ActionButtonsProps,
  CrudButtonsProps,
  SubMenuButtonProps,
  SubmenuButtonsProps,
  SubMenuProps,
}

export {
  ActionButtons,
  CrudButtons,
  GenericSubmenuButton,
  SubMenuButtons,
  SubMenuButtonType,
  SubMenuIndividualButton,
  ThreeDots,
}
