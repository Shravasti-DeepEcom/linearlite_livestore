import { Avatar } from '@/components/common/avatar'
import { PriorityMenu } from '@/components/common/priority-menu'
import { StatusMenu } from '@/components/common/status-menu'
import { events } from '@/lib/livestore/schema'
import { Ticket } from '@/lib/livestore/schema'
import { Priority } from '@/types/priority'
import { Status } from '@/types/status'
import { formatDate } from '@/utils/format-date'
import { getIssueTag } from '@/utils/get-issue-tag'
import { useStore } from '@livestore/react'
import type { CSSProperties } from 'react'
import React, { memo } from 'react'
import { useNavigate } from 'react-router-dom'

export const Row = memo(({ issue, style }: { issue: Ticket; style: CSSProperties }) => {
  const navigate = useNavigate()
  const { store } = useStore()

  const handleChangeStatus = (status: Status) =>
    store.commit(events.updateTicketStatus({ ticketid: issue.ticketid, status, updated_at: new Date() }))

  const handleChangePriority = (priority: Priority) =>
    store.commit(events.updateTicketPriority({ ticketid: issue.ticketid, priority, updated_at: new Date() }))

  return (
    <div
      key={issue.ticketid}
      id={issue.ticketid.toString()}
      className="flex items-center gap-4 justify-between pr-4 pl-2 lg:pl-4 w-full text-sm border-b last:border-b-0 border-neutral-200 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800/50 dark:border-neutral-700"
      onClick={() => navigate(`/issue/${issue.ticketid}`)}
      style={style}
    >
      <div className="flex items-center gap-px">
        <PriorityMenu priority={issue.priority} onPriorityChange={handleChangePriority} />
        <div className="text-neutral-500 dark:text-neutral-400 px-1 text-xs hidden lg:block min-w-14">
          {getIssueTag(issue.ticketid)}
        </div>
        <StatusMenu status={issue.status} onStatusChange={handleChangeStatus} />
        <div className="font-medium ml-2 shrink line-clamp-1">{issue.ticketid}</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:block text-neutral-500 dark:text-neutral-400 text-xs">
          {formatDate(new Date(issue.ticketid))}
        </div>
        <Avatar name={issue.creator} />
      </div>
    </div>
  )
})
