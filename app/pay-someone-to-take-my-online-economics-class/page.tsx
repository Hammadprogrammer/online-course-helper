import React from 'react'
import type { Metadata } from 'next'
import PageTemplate from '@/container/pages/page_template/page_template'
import { getPage } from '@/container/pages/pages_data'

const data = getPage('pay-someone-to-take-my-online-economics-class')

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: {
    canonical: '/pay-someone-to-take-my-online-economics-class/',
  },
}

const page = () => <PageTemplate data={data} />

export default page
