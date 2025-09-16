import { forwardRef } from 'react'

import type { DropdownOption } from '@devopness/ui-react'
import { AccordionExpand, FlexContainer } from '@devopness/ui-react'

import { GenericSubmenuButton, SubMenuIndividualButton, ThreeDots } from '.'
import type {
  ActionButtonsProps,
  CrudButtonsProps,
  SubMenuButtonProps,
  SubmenuButtonsProps,
  SubMenuProps,
} from '.'
import PopoverPopupState from '../MaterialUI/PopoverPopupState'
import NavigationLink from '../NavigationLink'
import {
  ButtonsWrapperMobile,
  PopoverContainerMobile,
  HelpButtonWrapper,
} from './styled'
import { ButtonType } from 'src/components/Button'
import Tooltip from 'src/components/Tooltip'
import { IconLoader } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'

type ButtonMobileProps = {
  navigateButtons: SubMenuProps['navigateButtons']
  handleClick: () => void
} & SubmenuButtonsProps

export const MobileButton = forwardRef<HTMLDivElement, ButtonMobileProps>(
  ({ navigateButtons, handleClick, ...buttonGroupProps }, ref) => {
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

      if (actions.deploy?.enable) {
        buttons.push(
          <GenericSubmenuButton
            key="deploy"
            label="Deploy"
            url={navigateUrl('deploy')}
            {...actions.deploy}
            buttonType={ButtonType.Primary}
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
              buttonType={ButtonType.OutlinedSecondary}
            />
          )
        } else {
          buttons.push(
            <AccordionExpand
              key="actions_accordion"
              label="Actions"
              isDisabled={isDefined(actions.actions.errors)}
              tooltip={actions.actions.errors?.message}
              items={[
                ...(actions.actions.operations ?? []).map(
                  ({ name, ...op }) => ({
                    url: navigateUrl(name),
                    ...op,
                  })
                ),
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
            buttonType={ButtonType.Primary}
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
            buttonType={ButtonType.Borderless}
            color={getColor('blue.800')}
            iconSize={18}
            style={{
              justifyContent: 'start',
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
            buttonType={ButtonType.Borderless}
            color={getColor('red.500')}
            iconSize={18}
            style={{
              justifyContent: 'start',
            }}
          />
        )
      }

      if (crud.revoke?.enable) {
        buttons.push(
          <GenericSubmenuButton
            key="revoke"
            label="Revoke"
            url={navigateUrl('revoke')}
            {...crud.revoke}
            noPadding
            icon="delete"
            buttonType={ButtonType.Borderless}
            color={getColor('red.500')}
            iconSize={18}
            style={{
              justifyContent: 'start',
            }}
          />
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
                ref={ref}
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
                      onClick={handleClick}
                      buttonType={ButtonType.Borderless}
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
)
