import React from 'react'
import type { Metadata } from 'next'
import HomeHero from '@/container/home/home_hero/home_hero'
import HomeContent from '@/container/home/home_content/home_content'
import HomeTestimonials from '@/container/home/home_testimonials/home_testimonials'
import HomeFaq from '@/container/home/home_faq/home_faq'
import HomeCta from '@/container/home/home_cta/home_cta'

export const metadata: Metadata = {
  title: "Pay Someone to Take My Class for Me With Complete Privacy",
  description: "Struggling with your Sophia class? Get expert guidance from experienced tutors at Class Taker Service to understand course topics and improve your grades with ease",
  alternates: {
    canonical: "/",
  },
}



const page = () => {
  return (
    <>
      <HomeHero />
      <HomeContent />
      <HomeTestimonials />
      <HomeFaq />
      <HomeCta />
    </>
  )
}

export default page
