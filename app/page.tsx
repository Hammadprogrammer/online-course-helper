import React from 'react'
import type { Metadata } from 'next'
import PageTemplate from '@/container/pages/page_template/page_template'
import { getPage } from '@/container/pages/pages_data'

const data = getPage('home')

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: {
    canonical: "/",
  },
}

const page = () => (
  <PageTemplate
    data={data}
    hero={{ topText: "Study Less Score More", bullets: ["Smart Study Methods", "Expert Guidance", "Stress-Free Learning", "Proven Success"] }}
  />
)

export default page
