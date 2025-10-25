'use server';
/**
 * @fileOverview Generates a real-time order timeline with estimated preparation and delivery times.
 *
 * - generateOrderTimeline - A function that generates the order timeline.
 * - GenerateOrderTimelineInput - The input type for the generateOrderTimeline function.
 * - GenerateOrderTimelineOutput - The return type for the generateOrderTimeline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOrderTimelineInputSchema = z.object({
  orderId: z.string().describe('The ID of the order.'),
  items: z.array(z.string()).describe('The items included in the order.'),
  orderTime: z.string().describe('The time the order was placed (ISO format).'),
  restaurantName: z.string().describe('The name of the restaurant.'),
});
export type GenerateOrderTimelineInput = z.infer<typeof GenerateOrderTimelineInputSchema>;

const GenerateOrderTimelineOutputSchema = z.object({
  timeline: z.string().describe('A timeline of the order status with estimated times.'),
});
export type GenerateOrderTimelineOutput = z.infer<typeof GenerateOrderTimelineOutputSchema>;

export async function generateOrderTimeline(input: GenerateOrderTimelineInput): Promise<GenerateOrderTimelineOutput> {
  return generateOrderTimelineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOrderTimelinePrompt',
  input: {schema: GenerateOrderTimelineInputSchema},
  output: {schema: GenerateOrderTimelineOutputSchema},
  prompt: `You are an AI assistant that generates a real-time order timeline for customers.

  Given the following order details, create a timeline with estimated preparation and delivery times. Consider machine learning insights to estimate preparation time based on the items ordered and the restaurant's typical speed.

  Order ID: {{{orderId}}}
  Items: {{#each items}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Order Time: {{{orderTime}}}
  Restaurant: {{{restaurantName}}}

  Format the timeline as a series of events with estimated times. Be conversational and friendly.
  Example:
  """
  1. Order placed - {{orderTime}}
  2. Estimated preparation time - 15 minutes
  3. Estimated delivery time - 30 minutes
  4. Order delivered - 7:45 PM
  """
  `,
});

const generateOrderTimelineFlow = ai.defineFlow(
  {
    name: 'generateOrderTimelineFlow',
    inputSchema: GenerateOrderTimelineInputSchema,
    outputSchema: GenerateOrderTimelineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
