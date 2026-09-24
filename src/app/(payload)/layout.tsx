import '@/lib/suppress-dev-errors'

import React from 'react'
import config from '@payload-config'
import { Montserrat, Roboto } from 'next/font/google'
import { handleServerFunctions } from '@payloadcms/next/layouts'
import { RootLayout } from '@payloadcms/next/layouts'
import { importMap } from './admin/importMap.js'

import '@payloadcms/next/css'
import './admin-theme.css'

type Args = {
  children: React.ReactNode
}

// Charte GIC 2026 : titres en Montserrat, texte courant/UI en Roboto (voir admin-theme.css,
// qui mappe ces variables sur --font-body et les titres de page de Payload).
const montserratHeading = Montserrat({
  variable: '--font-admin-heading',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
})

const robotoBody = Roboto({
  variable: '--font-admin-body',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const Layout = ({ children }: Args) => {
  const serverFunction = async function (args: any) {
    'use server'
    return handleServerFunctions({
      ...args,
      config,
      importMap,
    })
  }

  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      <div className={`${montserratHeading.variable} ${robotoBody.variable}`}>{children}</div>
    </RootLayout>
  )
}

export default Layout
