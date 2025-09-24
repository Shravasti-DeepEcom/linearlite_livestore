import * as eventsDefs from '@/lib/livestore/events'
import { comment, type Comment } from '@/lib/livestore/schema/comment'
import { description, type Description } from '@/lib/livestore/schema/description'
import { filterState, type FilterState } from '@/lib/livestore/schema/filter-state'
import { frontendState, type FrontendState } from '@/lib/livestore/schema/frontend-state'
import { ticket, type Ticket } from '@/lib/livestore/schema/issue'
import { makeSchema, State } from '@livestore/livestore'
import { scrollState, type ScrollState } from './scroll-state'

export {
  ticket,
  filterState,
  frontendState,
  scrollState,
  type Comment,
  type Description,
  type FilterState,
  type FrontendState,
  type Ticket,
  type ScrollState,
}

export const events = {
  ...eventsDefs,
  frontendStateSet: frontendState.set,
  filterStateSet: filterState.set,
  scrollStateSet: scrollState.set,
}

export const tables = { ticket, filterState, frontendState, scrollState }

const materializers = State.SQLite.materializers(events, {
  'v1.CreateTicketWithConcern': ({
    ticketid,
    concern,
    priority,
    status,
    created_at,
    updated_at,
    ticket_issue_category,
    creator,
    response,
    date,
    marketplace,
    kanbanorder,
  }) => {
    console.log(
      'insert event: ',
      ticketid,
      concern,
      priority,
      status,
      created_at,
      creator,
      kanbanorder,
      ticket_issue_category,
      response,
      marketplace,
    )
    return [
      tables.ticket.insert({
        ticketid,
        ticket_issue_category,
        priority,
        status,
        created_at,
        updated_at,
        creator,
        concern,
        response,
        date,
        marketplace,
        kanbanorder,
      }),
    ]
  },
  'v1.UpdateTicket': (data) =>
    tables.ticket
      .update({
        ticketid: data.ticketid,
        concern: data.concern,
        priority: data.priority,
        status: data.status,
        response: data.response,
        ticket_issue_category: data.ticket_issue_category,
        updated_at: data.updated_at,
        marketplace: data.marketplace,
      })
      .where({
        ticketid: data.ticketid,
      }),
  'v1.UpdateTicketStatus': ({ ticketid, status, updated_at }) =>
    tables.ticket.update({ status, updated_at }).where({ ticketid }),
  'v1.UpdateTicketPriority': ({ ticketid, priority, updated_at }) =>
    tables.ticket.update({ priority, updated_at }).where({ ticketid }),
  'v1.MoveTicket': ({ ticketid, kanbanorder, status, updated_at }) =>
    tables.ticket.update({ kanbanorder, status, updated_at }).where({ ticketid }),
  'v1.updateTicketKanbanOrder': ({ ticketid, status, kanbanorder, updated_at }) =>
    tables.ticket.update({ status, kanbanorder, updated_at }).where({ ticketid }),
})

const state = State.SQLite.makeState({ tables, materializers })

export const schema = makeSchema({ events, state })
