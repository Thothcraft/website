/** Only publish recordings/screenshots captured from the actual running client.
 *  See public/feature-captures/README.md for the capture approval checklist.
 */
export type FeatureCapture = { kind: 'image' | 'video'; src: string; alt: string }
export const featureCaptures: Partial<Record<'assistant' | 'timeline' | 'tasks', FeatureCapture>> = {}
