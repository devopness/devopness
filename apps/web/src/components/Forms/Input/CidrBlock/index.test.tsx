import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { faker } from '@faker-js/faker'
import { parse } from 'cidr-tools'
// @ts-ignore - This package is not typed
import { stringifyIp } from 'ip-bigint'
import { render, screen } from 'tests-utils/custom-render'

import {
  CIDR_BLOCK_TEST_ID,
  InputCidrBlock,
  buildCidrIncorrectRangeMsg,
  buildCidrSuffixInvalidMsg,
  incorrectCidrFormatMsg,
  requiredMsg,
} from '.'
import { ERROR_MESSAGE_TEST_ID } from 'src/components/ErrorMessage'

type CidrBlockProps = Partial<React.ComponentProps<typeof InputCidrBlock>>
function Setup(props: CidrBlockProps) {
  const useFormMethods = useForm({
    mode: 'onBlur',
  })
  return (
    <FormProvider {...useFormMethods}>
      <InputCidrBlock
        {...props}
        name="cidrBlock"
        type="text"
      />
    </FormProvider>
  )
}

describe('<CidrBlock />', () => {
  const sut = (props: CidrBlockProps = {}) => {
    const renderMethods = render(<Setup {...props} />)
    return {
      ...renderMethods,
      // Function created to avoid code duplication
      userType: async (...args: Parameters<typeof renderMethods.user.type>) => {
        await renderMethods.user.type(...args)
        // This is needed to trigger the onBlur event
        await renderMethods.user.click(document.body)
      },
    }
  }
  const getCidrBlockInput = async () =>
    await screen.findByTestId(CIDR_BLOCK_TEST_ID)

  it('should render the component', () => {
    const { container } = sut()
    expect(container).toBeInTheDocument()
  })

  describe('required validation', () => {
    it('should show required error', async () => {
      const { userType } = sut({ required: true })

      await userType(await getCidrBlockInput(), '{backspace}')
      const errorMessage = await screen.findByText(requiredMsg)

      expect(errorMessage).toBeInTheDocument()
    })

    it('should not show required', async () => {
      const { userType } = sut({ required: false })

      await userType(await getCidrBlockInput(), '{backspace}')
      const errorMessage = screen.queryByTestId(ERROR_MESSAGE_TEST_ID)

      expect(errorMessage).not.toBeInTheDocument()
    })
  })

  describe('CIDR format validation', () => {
    const shouldShowIncorrectCidrFormatMsgVariations = [
      faker.string.alpha({ length: 10 }),
      faker.internet.ipv6(),
      faker.internet.ipv4(),
      faker.internet.ipv4() + '/-30',
      faker.internet.ipv4() + '/3.5',
    ]
    it.each(shouldShowIncorrectCidrFormatMsgVariations)(
      'should show incorrect CIDR format error (value: %p)',
      async (cidrBlock) => {
        const { userType } = sut()

        await userType(await getCidrBlockInput(), cidrBlock)
        const errorMessage = await screen.findByText(incorrectCidrFormatMsg)

        expect(errorMessage).toBeInTheDocument()
      }
    )

    const shouldNotShowIncorrectCidrFormatMsgVariations = [
      '1.1.0.0/15',
    ]
    it.each(shouldNotShowIncorrectCidrFormatMsgVariations)(
      'should not show incorrect CIDR format error (value: %p)',
      async (cidrBlock) => {
        const { userType } = sut()

        await userType(await getCidrBlockInput(), cidrBlock)
        const errorMessage = screen.queryByText(incorrectCidrFormatMsg)

        expect(errorMessage).not.toBeInTheDocument()
      }
    )
  })

  describe('CIDR suffix validation', () => {
    const shouldShowCidrSuffixInvalidMsgVariations = [
      {
        minRangeCidrSuffix: 9,
        maxRangeCidrSuffix: 29,
        cidrBlock: '1.1.0.0/30',
      },
      {
        minRangeCidrSuffix: 9,
        maxRangeCidrSuffix: 29,
        cidrBlock: '1.1.0.0/8',
      },
    ]
    it.each(shouldShowCidrSuffixInvalidMsgVariations)(
      'should show "suffix out of range" error (min: $minRangeCidrSuffix, max: $maxRangeCidrSuffix, value: $cidrBlock)',
      async ({ maxRangeCidrSuffix, cidrBlock, minRangeCidrSuffix }) => {
        const { userType } = sut({
          minCidrSuffix: minRangeCidrSuffix,
          maxCidrSuffix: maxRangeCidrSuffix,
        })

        await userType(await getCidrBlockInput(), cidrBlock)
        const errorMessage = await screen.findByText(
          buildCidrSuffixInvalidMsg(minRangeCidrSuffix, maxRangeCidrSuffix)
        )

        expect(errorMessage).toBeInTheDocument()
      }
    )

    const shouldNotShowCidrSuffixInvalidMsgVariations = [
      {
        minRangeCidrSuffix: 9,
        maxRangeCidrSuffix: 29,
        cidrBlock: '1.1.0.0/29',
      },
      {
        minRangeCidrSuffix: 9,
        maxRangeCidrSuffix: 29,
        cidrBlock: '1.1.0.0/9',
      },
      {
        minRangeCidrSuffix: 9,
        maxRangeCidrSuffix: 29,
        cidrBlock: '1.1.0.0/10',
      },
    ]
    it.each(shouldNotShowCidrSuffixInvalidMsgVariations)(
      'should not show "suffix out of range" error (min: $minRangeCidrSuffix, max: $maxRangeCidrSuffix, value: $cidrBlock',
      async ({ cidrBlock, maxRangeCidrSuffix, minRangeCidrSuffix }) => {
        const { userType } = sut({
          minCidrSuffix: minRangeCidrSuffix,
          maxCidrSuffix: maxRangeCidrSuffix,
        })

        await userType(await getCidrBlockInput(), cidrBlock)
        const errorMessage = screen.queryByTestId(ERROR_MESSAGE_TEST_ID)

        expect(errorMessage).not.toBeInTheDocument()
      }
    )
  })

  describe('Parent network contains CIDR block validation', () => {
    const shouldShowParentNetworkInvalidMsgVariations = [
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.1.0.0/15',
        parentNetwork: '1.1.0.0/16',
      },
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.2.0.0/16',
        parentNetwork: '1.1.0.0/16',
      },
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.2.0.0/17',
        parentNetwork: '1.1.0.0/16',
      },
    ]
    it.each(shouldShowParentNetworkInvalidMsgVariations)(
      'should show "CIDR out of range" error (parentNetwork: $parentNetwork, value: $cidrBlock)',
      async ({
        cidrBlock,
        parentNetwork,
        maxRangeCidrSuffix,
        minRangeCidrSuffix,
      }) => {
        const parsedParentNetwork = parse(parentNetwork)

        const { userType } = sut({
          parentNetwork,
          minCidrSuffix: minRangeCidrSuffix,
          maxCidrSuffix: maxRangeCidrSuffix,
        })

        // @ts-ignore - This package is not typed
        const minimumIpRange = stringifyIp({
          number: parsedParentNetwork.start,
          version: 4,
        })
        // @ts-ignore - This package is not typed
        const maximumIpRange = stringifyIp({
          number: parsedParentNetwork.end,
          version: 4,
        })

        await userType(await getCidrBlockInput(), cidrBlock)
        const errorMessage = await screen.findByText(
          buildCidrIncorrectRangeMsg(minimumIpRange, maximumIpRange)
        )

        expect(errorMessage).toBeInTheDocument()
      }
    )

    const shouldNotShowCidrIncorrectRangeMsgVariations = [
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.1.0.0/16',
        parentNetwork: '1.1.0.0/16',
      },
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.1.0.0/17',
        parentNetwork: '1.1.0.0/16',
      },
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.1.110.234/16',
        parentNetwork: '1.1.0.0/16',
      },
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '1.1.110.234/17',
        parentNetwork: '1.1.0.0/16',
      },
      {
        minRangeCidrSuffix: undefined,
        maxRangeCidrSuffix: undefined,
        cidrBlock: '10.128.0.0/28',
        parentNetwork: '10.128.0.0/27',
      },
    ]
    it.each(shouldNotShowCidrIncorrectRangeMsgVariations)(
      'should not show "CIDR out of range" error (parentNetwork: $parentNetwork, value: $cidrBlock)',
      async ({
        minRangeCidrSuffix,
        maxRangeCidrSuffix,
        cidrBlock,
        parentNetwork,
      }) => {
        const { userType } = sut({
          parentNetwork,
          minCidrSuffix: minRangeCidrSuffix,
          maxCidrSuffix: maxRangeCidrSuffix,
        })

        await userType(await getCidrBlockInput(), cidrBlock)
        const errorMessage = screen.queryByTestId(ERROR_MESSAGE_TEST_ID)

        expect(errorMessage).not.toBeInTheDocument()
      }
    )
  })
})
