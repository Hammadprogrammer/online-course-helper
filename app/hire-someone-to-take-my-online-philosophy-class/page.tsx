import React from 'react'
import type { Metadata } from 'next'
import PageTemplate from '@/container/pages/page_template/page_template'
import { getPage } from '@/container/pages/pages_data'

const data = getPage('hire-someone-to-take-my-online-philosophy-class')

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: {
    canonical: '/hire-someone-to-take-my-online-philosophy-class/',
  },
}

const page = () => <PageTemplate data={data} />

export default page
