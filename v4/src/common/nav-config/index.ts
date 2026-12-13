import { NavVO } from '@/common/nav'

import { funcGroup } from '../func-api'

export const navConfigList: NavVO[] = [
  {
    i18nKey: 'app.aside.menu.guide',
    icon: 'vxe-icon-rich-text',
    isExpand: true,
    children: [
      {
        i18nKey: 'app.aside.menu.insrall',
        icon: 'vxe-icon-rich-text',
        isExpand: true,
        children: [
          { i18nKey: 'app.aside.menu.useNPM', routerLink: { name: 'StartUtilInstall' } },
          { i18nKey: 'app.aside.menu.useCDN', routerLink: { name: 'StartUtilCDN' } }
        ]
      },
      { i18nKey: 'app.aside.menu.globalConfig', routerLink: { name: 'StartConfig' } }
    ]
  }
]

funcGroup.forEach(group => {
  navConfigList.push({
    title: group.label,
    isExpand: group.expand,
    icon: 'vxe-icon-tools',
    children: group.children.map(item => {
      return {
        title: item.name,
        icon: 'vxe-icon-doc-search',
        routerLink: { name: 'DocsApi', params: { name: item.name } },
        describe: item.title,
        isSelfAPI: true
      }
    })
  })
})
