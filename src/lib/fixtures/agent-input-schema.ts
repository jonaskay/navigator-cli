import {z} from 'zod'

const AgentInputSchema = z.object({
  name: z.string(),
  steps: z.array(z.object({message: z.string()})),
})

export type AgentInput = z.infer<typeof AgentInputSchema>

export default AgentInputSchema
