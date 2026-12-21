import React, { Fragment, useMemo } from 'react'
import type {
  ButtonProps,
  DropdownOption,
  IconProps,
} from '@devopness/ui-react'
import {
  Button,
  Dropdown,
  IconComponent as Icon,
  IconButton,
  Tooltip,
  NavigationLink as Link,
} from '@devopness/ui-react'
import Popover from '@mui/material/Popover'
import { Link as RouterLink } from '@tanstack/react-router'
import { useMediaQuery } from '@mui/material'
import { useLocation, type NavigateFn } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { Analytics } from 'src/helpers/Analytics'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { getColor } from 'src/helpers/theme'
import type { ValidPathSegment } from 'src/utils/joinPaths'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/typeGuards'

import { DesktopButtons } from './DesktopButton'
import { MobileButton } from './MobileButton'
import type { NavigateOptionProps } from './Navigate'
import Navigate from './Navigate'
import {
  Container,
  ContainerIcon,
  DropdownSubmenuActions,
  HelpHeader,
  HelpHeaderContent,
  HelpItem,
  HelpItemContent,
  HelpItemDescription,
  HelpItemExternalIcon,
  HelpItemIcon,
  HelpItemLink,
  HelpItemTitle,
  HelpPanel,
  HelpPopoverPaper,
  HelpSection,
  HelpSectionList,
  HelpSectionTitle,
  HelpSubtitle,
  HelpTitle,
  NavigateWrapper,
  WrapperDiv,
} from './styled'

const SUBMENU_ICON_SIZE = 18

enum SubMenuButtonType {
  NavigationLink = 'link',
  Dialog = 'dialog',
  Dropdown = 'dropdown',
}

type SubMenuButtonProps = Omit<ButtonProps, 'onClick'> & {
  /**
   * Supported action types
   * */
  typeAction: SubMenuButtonType
  /**
   * Button description
   */
  label?: string | React.ReactElement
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
  /**
   * When false, hides the home shortcut (e.g. desktop sidebar already provides it).
   * @default true
   */
  showHomeButton?: boolean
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
            typeSize="medium"
            noPointerEvents={isDefined(errors)}
            disabled={isDefined(errors)}
            {...buttonProps}
            style={{
              width: '100%',
              display: 'flex',
              ...buttonProps.style,
            }}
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
      return null
    }

    switch (typeAction) {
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
                    style={
                      !isExternalUrl
                        ? {
                            display: 'block',
                            marginRight: 'auto',
                          }
                        : {}
                    }
                    hideUnderline
                    isExternalUrl={isExternalUrl}
                    hideExternalUrlIcon={!isExternalUrl}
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

  // Render as a keyed child list — `{...array}` inside JSX does not pass React keys
  // and triggered "unique key" warnings on profile routes (e.g. billing submenu).
  const generatedButtons = useMemo(
    () =>
      data?.map((button, index) => (
        <Fragment key={`submenu-button-${index}`}>
          {createButton(button, index)}
        </Fragment>
      )),
    [data]
  )

  if (!isDefined(generatedButtons)) return null

  return <>{generatedButtons}</>
}

function ActionButtons({
  navigateUrl,
  styles,
  ...navigateButtons
}: Pick<SubmenuButtonsProps, 'navigateUrl'> &
  ActionButtonsProps & {
    styles?: React.CSSProperties
  }) {
  const { resourceTypeHumanReadable, ...addProps } = navigateButtons.add ?? {}

  return (
    <div
      style={{
        display: 'flex',
        gap: '5px',
        ...styles,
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
                      label: label,
                      url: navigateUrl(name),
                      linkProps: {
                        as: RouterLink,
                        target: '_self' as const,
                        hideExternalUrlIcon: true,
                      },
                      ...operation,
                    })
                  ),
                  {
                    label: 'View previous actions',
                    brokenSequence: true,
                    url: navigateUrl('actions'),
                    linkProps: {
                      as: RouterLink,
                      target: '_self' as const,
                      hideExternalUrlIcon: true,
                    },
                  },
                ] satisfies DropdownOption[]
              }
            />
          </WrapperDiv>
        )}
      <GenericSubmenuButton
        label={`add ${resourceTypeHumanReadable ?? ''}`}
        url={joinPaths([location.pathname as ValidPathSegment, 'add'])}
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
        ...styles,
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
              style: { padding: '0 8px' },
            }}
            options={(
              [
                {
                  key: 'archive',
                  label: 'Archive',
                  brokenSequence: true,
                  color: 'red.500',
                  url: navigateUrl('archive'),
                  linkProps: {
                    as: RouterLink,
                    target: '_self',
                    hideExternalUrlIcon: true,
                  },
                },
                {
                  key: 'unarchive',
                  label: 'Unarchive',
                  brokenSequence: true,
                  color: 'red.500',
                  url: navigateUrl('unarchive'),
                  linkProps: {
                    as: RouterLink,
                    target: '_self',
                    hideExternalUrlIcon: true,
                  },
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
        icon="edit"
        iconColor={getColor('blue.800')}
        buttonType="borderless"
        color={getColor('blue.800')}
        iconSize={SUBMENU_ICON_SIZE}
        style={{ padding: '0 8px' }}
      />
      <GenericSubmenuButton
        label="remove"
        url={navigateUrl('remove')}
        {...navigateButtons.remove}
        icon="delete"
        buttonType="borderless"
        color={getColor('red.500')}
        iconSize={SUBMENU_ICON_SIZE}
        style={{ padding: '0 8px' }}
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
              iconSize={18}
              style={{
                justifyContent: 'start',
                width: '100%',
                display: 'flex',
                padding: '0 8px',
              }}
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
              hideExternalUrlIcon={!isExternalUrl}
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
  helpLink,
  showHomeButton = true,
  navigate,
  ...buttonGroupsProps
}: SubMenuProps) {
  const location = useLocation()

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

  const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
    .VITE_DEVOPNESS_WEB_APP_HOMEPAGE
  const { pathname } = useLocation()
  const isHomepage = pathname === DEVOPNESS_WEB_APP_HOMEPAGE

  const helpDocUrl = helpLink

  const [isHelpDropdownOpen, setIsHelpDropdownOpen] = React.useState(false)
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null)

  const handleHelpClick = (event: React.MouseEvent<HTMLElement>) => {
    Analytics.trackActionEvent('Help Button Clicked', {
      page_title: document.title,
    })
    setAnchorEl(event.currentTarget as HTMLDivElement)
    setIsHelpDropdownOpen(true)
  }

  type HelpOption = {
    label: string
    url: string
    icon: IconProps['name']
    tooltip: string
  }

  const helpSections: { title: string; items: HelpOption[] }[] = [
    {
      title: 'Resources',
      items: [
        {
          label: 'Documentation',
          url: helpDocUrl,
          icon: 'description',
          tooltip: 'Browse guides and product documentation.',
        },
        {
          label: 'Changelog',
          url: 'https://devopness.com/changelog',
          icon: 'pending',
          tooltip: 'See product improvements and bug fixes.',
        },
      ],
    },
    {
      title: 'Support & community',
      items: [
        {
          label: 'GitHub Discussions',
          url: 'https://github.com/devopness/devopness/discussions',
          icon: 'github',
          tooltip: 'Ask a question or share feedback with the team.',
        },
        {
          label: 'Discord Community',
          url:
            import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_DISCORD ??
            'https://discord.com/invite/5KphsWxHeJ',
          icon: 'discord',
          tooltip:
            'Connect with the Devopness developers and other users around the world.',
        },
      ],
    },
  ]

  const renderHelpItem = (option: HelpOption) => (
    <HelpItemLink key={option.label}>
      <Tooltip
        placement="left"
        title={option.tooltip}
      >
        <NavigationLink
          to={option.url}
          hideUnderline
          hideUnderlineOnHover
          isExternalUrl
          target="_blank"
          rel="noopener noreferrer"
          hideExternalUrlIcon
          style={{
            display: 'block',
            width: '100%',
            color: 'inherit',
          }}
        >
          <HelpItem>
            <HelpItemIcon>
              <Icon
                name={option.icon}
                size={20}
                aria-hidden="true"
              />
            </HelpItemIcon>
            <HelpItemContent>
              <HelpItemTitle>{option.label}</HelpItemTitle>
              <HelpItemDescription>{option.tooltip}</HelpItemDescription>
            </HelpItemContent>
            <HelpItemExternalIcon>
              <Icon
                name="openInNewWindow"
                size={18}
                aria-hidden="true"
              />
            </HelpItemExternalIcon>
          </HelpItem>
        </NavigationLink>
      </Tooltip>
    </HelpItemLink>
  )

  return (
    <Container>
      <Popover
        anchorEl={anchorEl}
        onClose={() => {
          setAnchorEl(null)
          setIsHelpDropdownOpen(false)
        }}
        open={isHelpDropdownOpen}
        disableAutoFocus
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        slotProps={{
          paper: {
            sx: {
              marginTop: '12px',
              backgroundColor: 'transparent',
              boxShadow: 'none',
              overflow: 'visible',
            },
          },
        }}
      >
        <HelpPopoverPaper>
          <HelpPanel>
            <HelpHeader>
              <HelpHeaderContent>
                <HelpTitle>Help &amp; Support</HelpTitle>
                <HelpSubtitle>
                  Find answers, share feedback, or connect with the community.
                </HelpSubtitle>
              </HelpHeaderContent>
              <IconButton
                variant="ghost"
                name="close"
                size={18}
                aria-label="Close help panel"
                onClick={() => {
                  setAnchorEl(null)
                  setIsHelpDropdownOpen(false)
                }}
              />
            </HelpHeader>

            {helpSections.map((section) => (
              <HelpSection key={section.title}>
                <HelpSectionTitle>{section.title}</HelpSectionTitle>
                <HelpSectionList>
                  {section.items.map(renderHelpItem)}
                </HelpSectionList>
              </HelpSection>
            ))}
          </HelpPanel>
        </HelpPopoverPaper>
      </Popover>
      {!isHomepage && showHomeButton && (
        <ContainerIcon>
          <Button
            buttonType="borderless"
            iconSize={33}
            icon="home"
            noIconMargin
            noPadding
            onClick={() => navigate({ to: DEVOPNESS_WEB_APP_HOMEPAGE })}
            color={getColor('purple.800')}
            style={{ padding: '0 8px' }}
          />
        </ContainerIcon>
      )}
      <NavigateCrumbs />
      <DesktopButtons
        isShowActionsDivider={!!showActionsDivider}
        isShowCrudDivider={showCrudDivider}
        handleClick={handleHelpClick}
        {...buttonGroupsProps}
        navigateButtons={deprecatedNavigateButtons}
        navigate={navigate}
      />
      <MobileButton
        key={location.pathname}
        handleClick={handleHelpClick}
        {...buttonGroupsProps}
        navigateButtons={deprecatedNavigateButtons}
        navigate={navigate}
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
