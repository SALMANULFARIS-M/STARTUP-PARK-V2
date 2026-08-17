import { ProgramStage } from '../models/program-stage.model';

/**
 * Titles are approved content (PROJECT_CONTEXT.md / STARTUP_PARK_WEBSITE_BLUEPRINT.md),
 * not contradicted by the latest PDF. No source text exists for
 * per-stage descriptions anywhere in the supplied content — each
 * description below is a generic, non-Startup-Park-specific functional
 * line only, flagged `copyStatus: 'draft-generic'` pending official copy.
 */
export const PROGRAM_STAGES: ProgramStage[] = [
  {
    id: 'ideation-validation',
    number: '01',
    title: 'Ideation & Validation',
    description: 'Shape the core idea and test whether it solves a real problem worth building for.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'market-validation',
    number: '02',
    title: 'Market Validation',
    description: 'Confirm there is a market willing to pay for the solution before committing further resources.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'mvp-launch',
    number: '03',
    title: 'MVP Launch',
    description: 'Build and release the smallest version of the product that can prove the idea in the real world.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'branding-storytelling',
    number: '04',
    title: 'Branding & Storytelling',
    description: 'Give the venture a clear identity and a story that communicates its value to the right audience.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'business-model-monetization',
    number: '05',
    title: 'Business Model & Monetization',
    description: 'Define how the venture creates, delivers and captures value sustainably.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'go-to-market-growth',
    number: '06',
    title: 'Go-To-Market & Growth',
    description: 'Move from first customers to repeatable, scalable growth.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'fundraising-valuation',
    number: '07',
    title: 'Fundraising & Valuation',
    description: 'Prepare the venture for investor conversations, term negotiation and capital raising.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'legal-ip-compliance',
    number: '08',
    title: 'Legal, IP & Compliance',
    description: 'Protect the venture and its ideas while staying compliant as it scales.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'operational-playbooks',
    number: '09',
    title: 'Operational Playbooks',
    description: 'Build the repeatable processes that let a growing team operate without the founder in every decision.',
    copyStatus: 'draft-generic',
  },
  {
    id: 'network-exposure',
    number: '10',
    title: 'Network & Exposure',
    description: 'Connect with the people, partners and platforms that turn momentum into lasting opportunity.',
    copyStatus: 'draft-generic',
  },
];
