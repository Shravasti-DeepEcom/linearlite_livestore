import { Priority } from '@/types/priority'
import { Status } from '@/types/status'
import { State, Schema } from '@livestore/livestore'

export const ticket = State.SQLite.table({
  name: 'ticket',
  columns: {
    ticketid: State.SQLite.integer({ primaryKey: true }),
    concern: State.SQLite.text({ default: '' }),
    creator: State.SQLite.text({ default: '' }),
    priority: State.SQLite.integer({ schema: Priority, default: 0 }),
    status: State.SQLite.integer({ schema: Status, default: 0 }),
    created_at: State.SQLite.text({ schema: Schema.DateFromString }),
    updated_at: State.SQLite.text({ schema: Schema.DateFromString }),
    ticket_issue_category: State.SQLite.text({ schema: Schema.String, default: '' }),
    response: State.SQLite.json({
      schema: Schema.Struct({
        creator: Schema.String,
        created_at: Schema.DateFromNumber,
        text: Schema.String,
      }),
    }),
    marketplace: State.SQLite.text({ schema: Schema.String, default: '' }),
    date: State.SQLite.text({ schema: Schema.DateFromString }),
    kanbanorder: State.SQLite.text({ nullable: false, default: '' }),
  },
  indexes: [
    { name: 'issue_kanbanorder', columns: ['kanbanorder'] },
    { name: 'issue_created', columns: ['created_at'] },
  ],
  deriveEvents: true,
})

export type Ticket = typeof ticket.Type
