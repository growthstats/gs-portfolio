'use client'

import React from 'react'
import Heading from '@/ui/Heading'
import CTA from '@/ui/CTA'
import Text from '@/ui/Text'
import PortableText from '@/ui/PortableText'
import type { ModuleProps } from '@/sanity/queries/page.groq'

export default function ContactSimple({ title, excerpt, ctas }: ModuleProps<'contact.simple'>) {
  return (
    <div className="relative py-8">
      <span className="absolute top-0 left-1/2 block h-[2px] w-[90%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gray-500 to-transparent" />

      <div className="container mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
        {title && (
          <Heading as="h2" variant="h2" className="mb-1 inline-block text-gray-900">
            {title}
          </Heading>
        )}

        {excerpt && (
          <Text
            as="div"
            variant="body"
            className="mx-auto mt-1 mb-2 max-w-xl text-ink/80 [&_p]:mb-2"
          >
            <PortableText value={excerpt ?? []} />
          </Text>
        )}

        {!!ctas?.length && (
          <div className="my-3 flex flex-wrap items-center justify-center gap-4">
            {ctas.map((cta) => (
              <CTA
                className="shadow-(--shadow-badge) max-sm:w-full"
                link={cta?.link}
                style={cta?.style ?? 'default'}
                key={cta?._key}
              />
            ))}
          </div>
        )}
      </div>

      <span className="absolute bottom-0 left-1/2 block h-[2px] w-[90%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gray-500 to-transparent" />
    </div>
  )
}
