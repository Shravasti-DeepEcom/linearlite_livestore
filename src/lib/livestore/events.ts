import { Priority } from '@/types/priority'
import { Status } from '@/types/status'
import { Events, Schema } from '@livestore/livestore'

export const createTicketWithConcern = Events.synced({
  name: 'v1.CreateTicketWithConcern',
  schema: Schema.Struct({
    ticketid: Schema.Number,
    concern: Schema.String,
    priority: Priority,
    status: Status,
    created_at: Schema.DateFromNumber,
    updated_at: Schema.DateFromNumber,
    ticket_issue_category: Schema.String,
    creator: Schema.String,
    response: Schema.Struct({
      creator: Schema.String,
      created_at: Schema.DateFromNumber,
      text: Schema.String,
    }),
    date: Schema.DateFromNumber,
    marketplace: Schema.String,
    kanbanorder: Schema.String,
  }),
})

export const updateTicket = Events.synced({
  name: 'v1.UpdateTicket',
  schema: Schema.Struct({
    ticketid: Schema.Number,
    concern: Schema.String,
    priority: Priority,
    status: Status,
    response: Schema.Struct({
      creator: Schema.String,
      created_at: Schema.DateFromNumber,
      text: Schema.String,
    }),
    ticket_issue_category: Schema.String,
    updated_at: Schema.DateFromNumber,
    marketplace: Schema.String,
  }),
})

export const updateTicketStatus = Events.synced({
  name: 'v1.UpdateTicketStatus',
  schema: Schema.Struct({ ticketid: Schema.Number, status: Status, updated_at: Schema.DateFromNumber }),
})

export const moveTicket = Events.synced({
  name: 'v1.MoveTicket',
  schema: Schema.Struct({
    ticketid: Schema.Number,
    kanbanorder: Schema.String,
    status: Status,
    updated_at: Schema.DateFromNumber,
  }),
})

export const updateTicketPriority = Events.synced({
  name: 'v1.UpdateTicketPriority',
  schema: Schema.Struct({ ticketid: Schema.Number, priority: Priority, updated_at: Schema.DateFromNumber }),
})
export const updateTicketKanbanOrder = Events.synced({
  name: 'v1.updateTicketKanbanOrder',
  schema: Schema.Struct({
    ticketid: Schema.Number,
    status: Status,
    kanbanorder: Schema.String,
    updated_at: Schema.DateFromNumber,
  }),
})
/* export const updateDescription = Events.synced({
  name: 'v1.UpdateDescription',
  schema: Schema.Struct({ id: Schema.Number, body: Schema.String }),
}) */
