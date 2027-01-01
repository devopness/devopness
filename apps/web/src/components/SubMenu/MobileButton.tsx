import React from 'react'
import type { DropdownOption } from '@devopness/ui-react'
import {
  AccordionExpand,
  Button,
  FlexContainer,
  PopoverPopupState,
  Tooltip,
} from '@devopness/ui-react'
import type { NavigateFn } from '@tanstack/react-router'
import { IconLoader } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/typeGuards'

import type {
  ActionButtonsProps,
  CrudButtonsProps,
  SubMenuButtonProps,
  SubmenuButtonsProps,
  SubMenuProps,
} from '.'
import { GenericSubmenuButton, SubMenuIndividualButton, ThreeDots } from '.'
import NavigationLink from '../NavigationLink'
import {
  ButtonsWrapperMobile,
  HelpButtonWrapper,
  PopoverContainerMobile,
  WrapperDiv,
} from './styled'

type ButtonMobileProps = {
  navigateButtons: SubMenuProps['navigateButtons']
  handleClick: (event: React.MouseEvent<HTMLElement>) => void
  navigate: NavigateFn
} & SubmenuButtonsProps

export const MobileButton = ({
  navigateButtons,
  handleClick,
  navigate,
  ...buttonGroupProps
}: ButtonMobileProps) => {
  const { navigateUrl } = buttonGroupProps
  const getIndividualNavigateButtons = (data?: SubMenuButtonProps[]) => {
    if (!data || !Array.isArray(data)) return []

    return data.map((btn, index) => (
      <SubMenuIndividualButton
        key={`navigate_btn_${index}`}
        {...btn}
      />
    ))
  }

  const getIndividualActionButtons = (
    navigateUrl: SubmenuButtonsProps['navigateUrl'],
    actions: ActionButtonsProps
  ) => {
    const buttons = []

    if (isDefined(actions.primaryAction)) {
      buttons.push(
        <GenericSubmenuButton
          key="primary_action"
          label={actions.primaryAction.label}
          url={navigateUrl(actions.primaryAction.name)}
          errors={actions.primaryAction.errors}
          enable
          buttonType="Default"
        />
      )
    }

    if (actions.actions?.enable) {
      if (!isDefined(actions.actions.operations)) {
        buttons.push(
          <GenericSubmenuButton
            key="actions"
            label="Actions"
            url={navigateUrl('actions')}
            {...actions.actions}
            buttonType="Default"
          />
        )
      } else {
        buttons.push(
          <AccordionExpand
            key="actions_accordion"
            label="More actions"
            isDisabled={isDefined(actions.actions.errors)}
            tooltip={actions.actions.errors?.message}
            items={[
              ...(actions.actions.operations ?? []).map(({ name, ...op }) => ({
                url: navigateUrl(name),
                ...op,
              })),
              {
                label: 'View previous actions',
                brokenSequence: true,
                url: navigateUrl('actions'),
              },
            ]}
            navigationComponent={NavigationLink}
          />
        )
      }
    }

    if (actions.add?.enable) {
      buttons.push(
        <GenericSubmenuButton
          key="add"
          label={`Add ${actions.add.resourceTypeHumanReadable}`}
          url={navigateUrl('add')}
          {...actions.add}
          buttonType="Default"
        />
      )
    }

    return buttons
  }

  const getIndividualCrudButtons = (
    navigateUrl: SubmenuButtonsProps['navigateUrl'],
    crud: CrudButtonsProps
  ) => {
    const buttons = []

    if (
      isDefined(crud.settings) &&
      (crud.settings.archive || crud.settings.unarchive)
    ) {
      const items = []

      if (crud.settings.archive) {
        items.push({
          label: 'Archive',
          url: navigateUrl('archive'),
          badge: {
            icon: true,
            name: 'delete',
            iconSize: 18,
          },
          color: 'red.500',
        } as DropdownOption)
      }

      if (crud.settings.unarchive) {
        items.push({
          label: 'Archive',
          url: navigateUrl('archive'),
          badge: {
            icon: true,
            name: 'delete',
            iconSize: 18,
          },
          color: 'red.500',
        } as DropdownOption)
      }

      buttons.push(
        <AccordionExpand
          key="settings_accordion"
          label="Settings"
          isDisabled={isDefined(crud.settings.errors)}
          tooltip={crud.settings.errors?.message}
          items={items}
          navigationComponent={NavigationLink}
        />
      )
    }

    if (crud.edit?.enable) {
      buttons.push(
        <GenericSubmenuButton
          key="edit"
          label="Edit"
          url={navigateUrl('edit')}
          {...crud.edit}
          noPadding
          icon="edit"
          buttonType="borderless"
          color={getColor('blue.800')}
          iconSize={18}
          style={{
            justifyContent: 'start',
            padding: '0 8px',
          }}
        />
      )
    }

    if (crud.remove?.enable) {
      buttons.push(
        <GenericSubmenuButton
          key="remove"
          label="Remove"
          url={navigateUrl('remove')}
          {...crud.remove}
          noPadding
          icon="delete"
          buttonType="borderless"
          color={getColor('red.500')}
          iconSize={18}
          style={{
            justifyContent: 'start',
            padding: '0 8px',
          }}
        />
      )
    }

    if (crud.rotate?.enable) {
      buttons.push(
        <GenericSubmenuButton
          key="rotate"
          label="Rotate"
          url={navigateUrl('rotate')}
          {...crud.rotate}
          noPadding
          icon="key"
          buttonType="borderless"
          color={getColor('blue.800')}
          iconSize={18}
          style={{
            justifyContent: 'start',
            padding: '0 8px',
          }}
        />
      )
    }

    if (crud.revoke?.enable) {
      buttons.push(
        <Tooltip
          key="revoke"
          title={crud.revoke?.errors?.message ?? ''}
          style={{
            width: '100%',
            display: 'flex',
          }}
        >
          <WrapperDiv
            cursor={isDefined(crud.revoke?.errors) ? 'not-allowed' : 'auto'}
            style={{
              width: '100%',
            }}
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
              disabled={isDefined(crud.revoke?.errors)}
              noPointerEvents={isDefined(crud.revoke?.errors)}
              typeSize="medium"
            >
              Revoke
            </Button>
          </WrapperDiv>
        </Tooltip>
      )
    }

    return buttons
  }

  return (
    <ButtonsWrapperMobile>
      <PopoverPopupState trigger={<ThreeDots />}>
        <PopoverContainerMobile>
          {[
            ...getIndividualNavigateButtons(navigateButtons),
            ...getIndividualActionButtons(navigateUrl, buttonGroupProps),
            ...getIndividualCrudButtons(navigateUrl, buttonGroupProps),
            <HelpButtonWrapper
              key="help-button"
              id="simple-popover"
              onClick={handleClick}
            >
              <FlexContainer
                justify="center"
                align="center"
                gap="10px"
              >
                <Tooltip title="Help">
                  <IconLoader
                    accessorName="help"
                    size={18}
                    color={getColor('purple.800')}
                    buttonType="borderless"
                  />
                </Tooltip>
                <span
                  style={{
                    fontFamily: 'Roboto',
                    fontSize: '13px',
                  }}
                >
                  HELP
                </span>
              </FlexContainer>
            </HelpButtonWrapper>,
          ]}
        </PopoverContainerMobile>
      </PopoverPopupState>
    </ButtonsWrapperMobile>
  )
}
