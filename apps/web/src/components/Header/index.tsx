import { Container, HeaderTitle, ContentBadge, ContainerTitle } from './styled'
import Avatar from '../../router/wrappers/RouterNavigate/Avatar'
import { Button } from '@devopness/ui-react'
import { CrumbProps } from '../BreadCrumbs'
import iconLoader from 'src/helpers/iconLoader'
import useLocation from 'src/hooks/useLocation'

type HeaderProps = {
  currentCrumb?: CrumbProps
  colorTheme: string
}

export default function Header({ currentCrumb, colorTheme }: HeaderProps) {
  const { navigate } = useLocation()
  const validatedColor = colorTheme === '#dfe6ff' ? 'black' : colorTheme

  // Fallback values
  const label = currentCrumb?.label || 'Devopness'
  const iconName = currentCrumb?.icon?.name || undefined
  const badgeBgColor = currentCrumb?.icon?.bgColor || '#ccc'
  const hasIcon = Boolean(iconName)

  return (
    <Container>
      <Button
        buttonType="borderless"
        iconSize={32}
        icon="arrowLeft"
        noMargin
        noIconMargin
        noPadding
        onClick={() => navigate('../')}
        color={validatedColor}
      />
      <ContainerTitle>
        {hasIcon && (
          <ContentBadge
            id="content-icon"
            className="content-icon"
            badgeBgColor={badgeBgColor}
          >
            {iconLoader(iconName, 14)}
          </ContentBadge>
        )}
        <HeaderTitle style={{ color: validatedColor }}>{label}</HeaderTitle>
      </ContainerTitle>
      <Avatar />
    </Container>
  )
}
