import { Row } from '@/components/layout/list/row'
import { tables } from '@/lib/livestore/schema'
import { useStore } from '@livestore/react'
import { queryDb } from '@livestore/livestore'
import React, { memo, type CSSProperties } from 'react'
import { areEqual } from 'react-window'

export const VirtualRow = memo(
  ({ data, index, style }: { data: readonly number[]; index: number; style: CSSProperties }) => {
    const { store } = useStore()
    const issue = store.useQuery(
      queryDb(tables.ticket.where({ ticketid: data[index]! }).first(), { deps: [data[index]] }),
    )
    return <Row key={`issue-${issue.ticketid}`} issue={issue} style={style} />
  },
  areEqual,
)
